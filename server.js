#!/usr/bin/env node
/* 一盏自习室 · 零依赖本地静态服务器
 * 用法：node server.js
 * 可选环境变量：PORT=5180  HOST=127.0.0.1  NO_OPEN=1
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');

const ROOT = __dirname;
const HOST = process.env.HOST || '127.0.0.1';
const BASE_PORT = Number(process.env.PORT) || 5180;
const IS_LAN_MODE = HOST === '0.0.0.0';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.flac': 'audio/flac',
  '.wav': 'audio/wav',
  '.webmanifest': 'application/manifest+json'
};

function serve(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
    res.end('Method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (error) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }
  if (pathname === '/__phone-info') {
    const payload = {
      lanMode: IS_LAN_MODE,
      port,
      addresses: getLanAddresses(),
      currentHost: os.hostname()
    };
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    if (req.method === 'HEAD') res.end();
    else res.end(JSON.stringify(payload));
    return;
  }
  if (pathname === '/') pathname = '/index.html';
  const target = path.resolve(ROOT, '.' + pathname);
  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  fs.stat(target, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const type = MIME[path.extname(target).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stat.size,
      'Cache-Control': /\.(?:ogg|m4a|mp3|flac|wav)$/i.test(target) ? 'public, max-age=3600' : 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(target);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
}

function getLanAddresses() {
  const candidates = [];
  const interfaces = os.networkInterfaces();
  Object.keys(interfaces).forEach((name) => {
    (interfaces[name] || []).forEach((item) => {
      if (item.family === 'IPv4' && !item.internal) candidates.push({ name, address: item.address });
    });
  });
  // 优先展示真实的 WLAN / Wi-Fi / 以太网地址，过滤虚拟机、容器等虚拟网卡
  const virtualPattern = /vEthernet|WSL|Hyper-V|VirtualBox|VMware|Loopback|Tailscale|ZeroTier|TAP-Windows|Pseudo/i;
  const real = candidates.filter((item) => !virtualPattern.test(item.name));
  return real.length ? real : candidates;
}

let port = BASE_PORT;
const server = http.createServer(serve);
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE' && !process.env.PORT && port < BASE_PORT + 8) {
    port += 1;
    server.listen(port, HOST);
    return;
  }
  console.error('启动失败：' + error.message);
  process.exitCode = 1;
});
server.listen(port, HOST, () => {
  const shownHost = IS_LAN_MODE ? 'localhost' : HOST;
  const url = `http://${shownHost}:${port}/`;
  console.log('');
  console.log('  一盏自习室已经亮灯');
  console.log('  在电脑浏览器打开：' + url);
  if (IS_LAN_MODE) {
    const lanAddresses = getLanAddresses();
    console.log('');
    console.log('  ── 手机访问 ──');
    console.log('  让手机连上和这台电脑相同的 Wi-Fi / 手机热点，然后在手机浏览器地址栏输入：');
    if (lanAddresses.length) {
      lanAddresses.forEach((item) => console.log(`    ${item.name}：http://${item.address}:${port}/`));
    } else {
      console.log('    没有检测到局域网地址，请确认这台电脑已连接 Wi-Fi 或热点。');
    }
    console.log('  如果手机打不开：确认在同一网络；电脑弹出的 Windows 防火墙提示里允许 Node.js 访问网络。');
    console.log('  手机和电脑的专注记录各存各的，不会自动同步。');
    console.log('');
    console.log('  提示：手机浏览器不支持“桌面小卡”，其他功能都可以用。');
  }
  console.log('');
  console.log('  这个窗口就是小服务器，用的时候不要关；关掉它就会熄灯。');
  console.log('');
  if (!process.env.NO_OPEN) {
    try {
      if (process.platform === 'win32') exec(`cmd /c start "" "${url}"`);
      else if (process.platform === 'darwin') exec(`open "${url}"`);
      else exec(`xdg-open "${url}"`);
    } catch (error) { /* 打不开浏览器时，用户可以手动复制上面的网址 */ }
  }
});

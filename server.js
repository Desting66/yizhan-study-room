#!/usr/bin/env node
/* 一盏自习室 · 零依赖本地静态服务器
 * 用法：node server.js
 * 可选环境变量：PORT=5180  HOST=127.0.0.1  NO_OPEN=1
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT = __dirname;
const HOST = process.env.HOST || '127.0.0.1';
const BASE_PORT = Number(process.env.PORT) || 5180;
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
      'Cache-Control': 'no-store',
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
  const shownHost = HOST === '0.0.0.0' ? 'localhost' : HOST;
  const url = `http://${shownHost}:${port}/`;
  console.log('');
  console.log('  一盏自习室已经亮灯');
  console.log('  在浏览器打开：' + url);
  console.log('  这个窗口就是小服务器，关掉它就会熄灯。');
  console.log('');
  if (!process.env.NO_OPEN) {
    try {
      if (process.platform === 'win32') exec(`cmd /c start "" "${url}"`);
      else if (process.platform === 'darwin') exec(`open "${url}"`);
      else exec(`xdg-open "${url}"`);
    } catch (error) { /* 打不开浏览器时，用户可以手动复制上面的网址 */ }
  }
});

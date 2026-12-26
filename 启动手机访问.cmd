@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 一盏自习室 · 手机访问
where node >nul 2>nul
if errorlevel 1 (
  echo 没有找到 Node.js，无法开启手机访问。
  echo 请先安装 Node.js，或者把整个文件夹传到手机用浏览器打开 index.html。
  pause
  exit /b 1
)
set "HOST=0.0.0.0"
if not defined PORT set "PORT=5180"
node server.js
if errorlevel 1 pause

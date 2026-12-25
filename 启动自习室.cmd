@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 一盏自习室
where node >nul 2>nul
if errorlevel 1 (
  echo 这台电脑暂时没有找到 Node.js，直接用浏览器打开 index.html 也可以使用。
  start "" "%~dp0index.html"
  exit /b 0
)
node server.js
if errorlevel 1 pause

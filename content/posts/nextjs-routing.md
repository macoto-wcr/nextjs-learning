---
title: Next.js 为什么不用写路由表
date: 2026-11-28
tag: Next.js
summary: 文件夹就是网址，page.tsx 就是页面。约定优于配置，省掉一整张路由表。
---

## 以前要手写

React Router 里每个页面都要注册一条 `<Route path element>`，加一个页面就要改一次路由表。

## 现在是文件夹

app/about/page.tsx 自动就是 /about。启动时 Next 扫一遍 app 目录，生成一张"网址 → 文件"的表，访问时查表。

## 只有 page 这个文件名才算页面

其他文件放在同一个文件夹里也不会变成网址，所以可以放心把组件、样式放在页面旁边。

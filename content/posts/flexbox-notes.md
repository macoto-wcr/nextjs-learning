---
title: Flexbox 我踩过的 3 个坑
date: 2026-11-26
tag: CSS
summary: 主轴交叉轴搞反、flex-1 撑不开、min-width 把子元素挤爆——都是真踩过的。
---

## 1. 主轴和交叉轴

默认 flex-direction 是 row，主轴是横向。写了 flex-col 之后主轴变成纵向，justify-content 和 align-items 的作用就互换了。

## 2. flex-1 有时候撑不开

父元素没有确定高度时，flex-1 不会生效。要先让父元素有高度（比如 min-h-screen 或者 flex-1 传上去）。

## 3. 子元素把父元素挤爆

长文本不换行会把 flex 子项撑宽。解法是给子项加 min-width: 0，或者用 truncate。

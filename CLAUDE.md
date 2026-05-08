# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概览

这是一个纯静态 HTML/CSS/JS 网页项目，无构建工具，无框架依赖。

## 如何预览

直接在浏览器中打开 `index.html`，或在项目目录下运行：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 文件结构

- `index.html` — 页面结构，包含三个区块：项目介绍、点击计数器、待办事项列表
- `style.css` — 全局样式，紫色渐变背景 + 白色卡片布局
- `script.js` — 交互逻辑：按钮点击计数、待办事项增删、页脚年份

## 修改注意

- 样式和脚本通过 `<link>` 和 `<script>` 标签直接引用，无需打包
- 所有 DOM 操作使用原生 JS，不依赖任何库
- 新增交互功能放在 `script.js` 中，新增样式放在 `style.css` 中

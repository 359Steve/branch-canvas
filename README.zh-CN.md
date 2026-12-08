# branch-canvas

[English](./README.md)

一个轻量的 Vue 3 动态树枝背景组件。

## 环境要求

- Vue 3.3 或更高版本

## 安装

```sh
npm install branch-canvas
```

## 使用

### 全局注册

```ts
import { createApp } from 'vue';
import BranchCanvasPlugin from 'branch-canvas';
import App from './App.vue';

createApp(App).use(BranchCanvasPlugin).mount('#app');
```

### 在组件中导入

```vue
<script setup lang="ts">
import { BranchCanvas } from 'branch-canvas';
</script>

<template>
  <BranchCanvas />
</template>
```

组件会渲染固定定位且不响应鼠标交互的画布背景，并在组件挂载后开始绘制。该组件需要在浏览器 DOM 环境中运行。

## 构建

```sh
npm install
npm run build
```

构建产物（ESM、CommonJS 和 TypeScript 类型声明）会输出到 `dist/` 目录。构建完成后即可运行 `npm publish` 发布。

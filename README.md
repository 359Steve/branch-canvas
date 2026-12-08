# branch-canvas

[简体中文](./README.zh-CN.md)

A lightweight animated branch background component for Vue 3.

## Requirements

- Vue 3.3 or later

## Install

```sh
npm install branch-canvas
```

## Usage

Register the component globally:

```ts
import { createApp } from 'vue';
import BranchCanvasPlugin from 'branch-canvas';
import App from './App.vue';

createApp(App).use(BranchCanvasPlugin).mount('#app');
```

Or import it into a component:

```vue
<script setup lang="ts">
import { BranchCanvas } from 'branch-canvas';
</script>

<template>
  <BranchCanvas />
</template>
```

The component renders a fixed, non-interactive canvas background. It requires a browser DOM and starts drawing when mounted.

## Build

```sh
npm install
npm run build
```

The package is ready to publish with `npm publish`. The build outputs ESM, CommonJS, and TypeScript declarations to `dist/`.

---
title: Vue 3 Composition API 实战指南
description: 深入理解 Vue 3 Composition API 的核心概念，学习如何使用 setup 语法糖构建可复用的逻辑
pubDate: 2024-04-12
category: 技术
tags: ['Vue', 'JavaScript', '前端框架']
cover: https://images.unsplash.com/photo-1607799275518-d58665d099db?w=800&q=80
readingTime: 7
featured: false
---

> "Composition API 让 Vue 的逻辑复用变得像 React Hooks 一样优雅。"

Vue 3 的 Composition API 是近年来 Vue 生态最重要的更新。它解决了 Options API 在复杂组件中的诸多问题。

## 为什么需要 Composition API

在 Options API 中，相关逻辑分散在不同的选项中：

```javascript
export default {
  data() {
    return { count: 0 }
  },
  methods: {
    increment() { this.count++ }
  },
  computed: {
    double() { return this.count * 2 }
  }
}
```

## Setup 语法糖

```vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>
```

## 可复用逻辑

```javascript
// useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)
  
  function update(e) {
    x.value = e.pageX
    y.value = e.pageY
  }
  
  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))
  
  return { x, y }
}
```

> "Composition API 让代码组织更加灵活，但也需要更好的代码规范。"

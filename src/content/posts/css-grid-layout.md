---
title: CSS Grid 布局完全指南
description: 从基础到进阶，全面掌握 CSS Grid 布局系统，创建复杂的响应式网页布局
pubDate: 2024-04-05
category: 技术
tags: ['CSS', 'Grid', '布局']
cover: https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80
readingTime: 8
featured: false
---

> "CSS Grid 是 CSS 历史上最强大的布局系统。"

CSS Grid 让我们可以创建复杂的二维布局，而无需依赖浮动或定位。

## 基础概念

Grid 由容器和项目组成：

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

## 网格线命名

为网格线命名可以让代码更易读：

```css
.container {
  grid-template-columns: 
    [sidebar-start] 200px 
    [sidebar-end main-start] 1fr 
    [main-end];
}
```

## 响应式布局

使用 auto-fit 和 minmax 创建响应式网格：

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

> "掌握 Grid 后，你会发现之前用 Flexbox 强行实现的布局变得如此简单。"

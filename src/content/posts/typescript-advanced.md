---
title: TypeScript 高级类型体操
description: 探索 TypeScript 类型系统的强大能力，学习条件类型、映射类型、模板字面量类型等高级特性
pubDate: 2024-03-22
category: 技术
tags: ['TypeScript', '类型系统', 'JavaScript']
cover: https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80
readingTime: 10
featured: false
---

> "TypeScript 的类型系统是图灵完备的，这意味着你可以用它来做几乎任何事情。"

TypeScript 的类型系统远比大多数人想象的要强大。本文将带你领略类型体操的魅力。

## 条件类型

条件类型让我们可以根据条件选择不同的类型：

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<'hello'>; // true
type B = IsString<123>;     // false
```

## 映射类型

映射类型可以基于现有类型创建新类型：

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};
```

## 模板字面量类型

从 TypeScript 4.1 开始，我们可以使用模板字面量类型：

```typescript
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<'click'>; // 'onClick'
```

> "掌握类型体操不仅能让你写出更安全的代码，还能提升你对编程语言理论的理解。"

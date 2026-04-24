# AGENTS.md - 项目智能助手指南

## 项目概述

这是一个基于 **Astro v6** 构建的静态个人博客系统，使用 **Tailwind CSS v4** 进行样式设计，支持深色/浅色主题切换。

### 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Astro | ^6.1.9 | 静态站点生成器 |
| Tailwind CSS | ^4.2.4 | 原子化 CSS 框架 |
| TypeScript | - | 类型安全 |
| Shiki | ^4.0.2 | 代码高亮 |

### 项目结构

```
src/
├── components/          # UI 组件
│   ├── Footer.astro
│   ├── Navbar.astro
│   ├── PostCard.astro
│   └── ThemeToggle.astro
├── config/             # 配置文件
│   └── site.ts         # 站点配置、首页配置、文章列表配置等
├── content/            # 内容集合
│   └── posts/          # Markdown 博客文章
├── layouts/            # 布局组件
│   ├── BaseLayout.astro
│   └── PostLayout.astro
├── pages/              # 页面路由
│   ├── index.astro     # 首页
│   ├── about.astro     # 关于页面
│   └── posts/          # 文章相关页面
├── scripts/            # 客户端脚本
│   └── theme.js        # 主题切换逻辑
├── styles/             # 全局样式
│   └── global.css
└── utils/              # 工具函数
    └── date.ts
```

## 核心约定

### 1. 样式系统

**CSS 变量主题**

项目使用 CSS 变量实现深色/浅色主题切换，定义在 `src/styles/global.css`：

```css
/* 浅色主题（默认） */
:root {
  --bg-primary: #fafafa;
  --bg-surface: #f4f4f5;
  --bg-elevated: #ffffff;
  --text-primary: #18181b;
  --text-secondary: #3f3f46;
  --text-muted: #71717a;
  --border-color: #e4e4e7;
  --cta: #2563eb;
}

/* 深色主题 */
.dark {
  --bg-primary: #18181b;
  --bg-surface: #27272a;
  --bg-elevated: #3f3f46;
  --text-primary: #fafafa;
  --text-secondary: #e4e4e7;
  --text-muted: #a1a1aa;
  --border-color: #3f3f46;
  --cta: #3b82f6;
}
```

**使用方式**：
- ✅ 推荐：`style="color: var(--text-primary);"`
- ❌ 避免：使用固定的 Tailwind 颜色类如 `text-gray-900`

### 2. 配置文件

所有硬编码内容已提取到 `src/config/site.ts`：

```typescript
// 站点基础配置
siteConfig.name          // 站点名称
siteConfig.description   // 站点描述
siteConfig.navLinks      // 导航链接
siteConfig.categories    // 文章分类
siteConfig.socialLinks   // 社交链接

// 首页配置
homeConfig.hero          // Hero 区域配置
homeConfig.featured      // 精选文章配置

// 文章列表配置
postsConfig.hero         // 文章列表页 Hero
postsConfig.filter       // 筛选配置

// 关于页面配置
aboutConfig

// 页脚配置
footerConfig

// 文章卡片配置
postCardConfig

// 分享配置
shareConfig

// 订阅配置
newsletterConfig
```

### 3. 组件开发规范

**Props 定义**：
```typescript
interface Props {
  title: string;
  description?: string;
  pubDate: Date;
  category: string;
  tags?: string[];
  cover?: string;
}
```

**主题适配**：
- 使用 CSS 变量而非固定颜色
- 按钮背景使用 `var(--text-primary)`，文字使用 `var(--bg-primary)`

### 4. 文章格式

**Frontmatter 规范**：
```yaml
---
title: "文章标题"
description: "文章描述"
pubDate: 2024-01-15
category: "技术"  # 可选：技术、设计、生活、思考、阅读
tags: ["React", "前端"]
cover: "https://images.unsplash.com/..."
featured: true   # 是否精选（首页全宽展示）
---
```

### 5. 图片使用

- 使用外部 CDN（Unsplash）图片
- URL 格式：`https://images.unsplash.com/photo-xxx?w=800&q=80`
- 不需要使用 Astro Image 组件（CDN 已优化）

## 常用命令

```bash
# 开发服务器
npm run dev

# 构建（静态输出到 dist/）
npm run build

# 预览构建结果
npm run preview
```

## 开发注意事项

### 1. 主题切换

- 主题状态保存在 `localStorage`（键：`theme`）
- 切换逻辑在 `src/scripts/theme.js`
- 避免在组件中硬编码颜色值

### 2. 客户端脚本

- 使用 `is:inline` 指令确保脚本内联
- 使用 IIFE 避免全局污染
- DOM 操作需等待 `DOMContentLoaded`

### 3. 响应式设计

断点使用 Tailwind 默认：
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### 4. 性能优化

- 已启用 RSS 生成（`@astrojs/rss`）
- 已启用 Sitemap 生成（`@astrojs/sitemap`）
- 代码高亮使用 Shiki
- 外部图片使用懒加载

## 扩展功能

### 已集成功能

- [x] 深色/浅色主题切换
- [x] 响应式设计
- [x] 文章分类筛选
- [x] 分页功能
- [x] 社交分享（Twitter、复制链接）
- [x] 邮件订阅表单
- [x] RSS 订阅
- [x] Sitemap 生成
- [x] 阅读进度条
- [x] 文章目录（TOC）

### 待配置功能

- [ ] 邮件订阅服务（需注册 Buttondown/ConvertKit 并更新 `newsletterConfig.formAction`）
- [ ] 社交链接（需更新 `siteConfig.socialLinks` 为真实 URL）

## 常见问题

### Q: 如何添加新文章？

在 `src/content/posts/` 创建 `.md` 文件，包含正确的 frontmatter。

### Q: 如何修改主题颜色？

编辑 `src/styles/global.css` 中的 CSS 变量。

### Q: 如何添加新页面？

在 `src/pages/` 创建 `.astro` 文件，Astro 会自动生成路由。

### Q: 构建失败怎么办？

1. 检查 Node.js 版本 >= 22.12.0
2. 删除 `node_modules` 和 `dist` 重新安装
3. 检查 Markdown 文件 frontmatter 格式

---

*最后更新：2026-04-24*

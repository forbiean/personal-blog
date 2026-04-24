# 墨言博客 - 个人静态博客系统

一个简洁优雅的个人博客模板，基于 Astro 构建，支持深色/浅色主题切换，无需后端即可部署。

![博客预览](https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80)

## 特性

- ✨ **简洁设计** - 极简主义设计风格，专注内容阅读体验
- 🌓 **主题切换** - 支持深色/浅色模式，自动适配系统偏好
- 📱 **响应式** - 完美适配手机、平板、电脑各种屏幕
- 🚀 **极速加载** - 静态生成，无需数据库，访问速度快
- 📝 **Markdown** - 使用 Markdown 编写文章，简单易学
- 🔍 **SEO 友好** - 自动生成 Sitemap 和 RSS 订阅
- 💌 **邮件订阅** - 内置邮件订阅功能（需配置第三方服务）
- 📤 **社交分享** - 支持 Twitter 分享和链接复制

## 技术栈

- [Astro](https://astro.build/) - 静态站点生成器
- [Tailwind CSS](https://tailwindcss.com/) - 原子化 CSS 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全的 JavaScript

## 快速开始

### 环境要求

- **Node.js** 版本 >= 22.12.0
- 一个代码编辑器（推荐 [VS Code](https://code.visualstudio.com/)）

> 不知道 Node.js 是什么？它是一个让 JavaScript 可以在电脑上运行的工具。下载地址：https://nodejs.org/ （选择 LTS 版本）

### 1. 下载项目

**方式一：使用 Git（推荐）**

```bash
# 克隆项目到本地
git clone https://github.com/yourusername/your-blog.git

# 进入项目目录
cd your-blog
```

**方式二：直接下载 ZIP**

1. 点击页面右上角的绿色 "Code" 按钮
2. 选择 "Download ZIP"
3. 解压到你想存放的文件夹

### 2. 安装依赖

在项目文件夹中打开终端（命令行），运行：

```bash
npm install
```

这会下载项目所需的所有依赖包，可能需要几分钟时间。

### 3. 启动开发服务器

```bash
npm run dev
```

看到类似 `Local: http://localhost:4321/` 的提示后，打开浏览器访问这个地址，就能看到你的博客了！

按 `Ctrl + C` 可以停止开发服务器。

## 个性化配置

所有配置都在 `src/config/site.ts` 文件中，用文本编辑器打开修改即可。

### 基础信息

```typescript
export const siteConfig = {
  name: '墨言',                    // 博客名称
  logo: '墨',                      // Logo 文字
  description: '记录技术、生活...', // 博客描述
  url: 'https://yourdomain.com',   // 你的网站域名
  
  // 作者信息
  author: {
    name: '你的名字',
    role: '你的职位',
    bio: '个人简介...',
  },
}
```

### 导航链接

```typescript
navLinks: [
  { href: '/', label: '首页' },
  { href: '/posts', label: '文章' },
  { href: '/about', label: '关于' },
],
```

### 社交链接

```typescript
socialLinks: {
  github: { 
    label: 'GitHub', 
    url: 'https://github.com/yourname',  // 改成你的真实链接
    username: '@yourname' 
  },
  twitter: { 
    label: 'Twitter', 
    url: 'https://twitter.com/yourname', 
    username: '@yourname' 
  },
  email: { 
    label: 'Email', 
    url: 'mailto:youremail@example.com', 
    username: 'youremail@example.com' 
  },
}
```

### 邮件订阅配置

博客内置了邮件订阅功能，需要注册第三方邮件服务：

**推荐：Buttondown（免费，简单易用）**

1. 访问 https://buttondown.email 注册账号
2. 获取你的用户名
3. 修改配置：

```typescript
export const newsletterConfig = {
  enabled: true,  // 设为 false 可关闭订阅功能
  title: '订阅周刊',
  description: '每周精选文章...',
  formAction: 'https://buttondown.email/api/emails/embed-subscribe/你的用户名',
}
```

### 兜底封面图片

当文章封面图片失效时显示的默认图片：

```typescript
export const fallbackConfig = {
  cover: 'https://images.unsplash.com/photo-xxx?w=800&q=80',
  // 或使用本地图片：'/images/fallback-cover.jpg'
}
```

## 写文章

### 创建文章文件

1. 进入 `src/content/posts/` 文件夹
2. 创建一个新的 `.md` 文件，文件名建议使用英文，如 `my-first-post.md`

### 文章格式

每篇文章需要包含 frontmatter（文章元数据）：

```markdown
---
title: "文章标题"
description: "文章简介，会显示在列表中"
pubDate: 2024-01-15                    # 发布日期
category: "技术"                       # 分类：技术、设计、生活、思考、阅读
tags: ["Vue", "前端"]                  # 标签，可选
cover: "https://images.unsplash.com/..."  # 封面图片URL，可选
featured: false                        # 是否设为精选（首页全宽展示）
---

这里是文章内容，支持 Markdown 语法。

## 二级标题

- 列表项 1
- 列表项 2

**粗体文字** *斜体文字*

```javascript
// 代码块
console.log('Hello World');
```
```

### Markdown 常用语法

| 语法 | 效果 |
|------|------|
| `# 标题` | 一级标题 |
| `## 标题` | 二级标题 |
| `**粗体**` | **粗体** |
| `*斜体*` | *斜体* |
| `[链接文字](URL)` | [链接](https://example.com) |
| `![图片描述](图片URL)` | 插入图片 |
| `` `代码` `` | `行内代码` |
| ```` ``` ```` | 代码块 |
| `- 列表项` | 无序列表 |
| `1. 列表项` | 有序列表 |
| `> 引用` | 引用块 |

### 封面图片建议

- 使用 [Unsplash](https://unsplash.com/) 免费图片
- 图片 URL 格式：`https://images.unsplash.com/photo-xxx?w=800&q=80`
- 宽度 800px 足够，质量 80% 兼顾清晰度与加载速度

## 构建与部署

### 本地构建测试

```bash
npm run build
```

这会生成 `dist/` 文件夹，里面就是可以部署的静态文件。

```bash
npm run preview
```

可以在本地预览构建后的效果。

### 部署到 Vercel（推荐）

[Vercel](https://vercel.com/) 是免费的静态网站托管平台，最适合部署 Astro 项目。

**方式一：通过 GitHub 自动部署（推荐）**

1. 将你的代码推送到 GitHub
2. 访问 https://vercel.com 注册账号（可用 GitHub 账号登录）
3. 点击 "Add New Project"
4. 选择你的 GitHub 仓库
5. 框架预设选择 "Astro"
6. 点击 "Deploy"

之后每次推送到 GitHub，Vercel 会自动重新部署。

**方式二：直接上传**

1. 运行 `npm run build` 生成本地文件
2. 访问 https://vercel.com
3. 拖拽 `dist/` 文件夹到页面上

### 部署到 Netlify

类似 Vercel 的平台：https://www.netlify.com/

### 部署到 GitHub Pages

适合已经在使用 GitHub 的用户：

1. 安装 GitHub Pages 部署工具：
   ```bash
   npm install --save-dev gh-pages
   ```

2. 在 `package.json` 中添加脚本：
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. 运行部署：
   ```bash
   npm run deploy
   ```

### 绑定自定义域名

以 Vercel 为例：

1. 在 Vercel 项目设置中找到 "Domains"
2. 输入你的域名，如 `yourdomain.com`
3. 按照提示在域名服务商处添加 DNS 记录
4. 等待 DNS 生效（通常几分钟到几小时）

## 常见问题

### Q: 修改后页面没有变化？

- 开发服务器会自动刷新，如果没有变化，尝试手动刷新浏览器
- 如果还不行，停止开发服务器（Ctrl+C）后重新运行 `npm run dev`

### Q: 构建失败怎么办？

1. 检查 Node.js 版本是否 >= 22.12.0：
   ```bash
   node --version
   ```

2. 删除依赖重新安装：
   ```bash
   rm -rf node_modules
   npm install
   ```

3. 检查 Markdown 文件的 frontmatter 格式是否正确（注意冒号后要有空格）

### Q: 如何修改主题颜色？

编辑 `src/styles/global.css` 文件中的 CSS 变量：

```css
:root {
  --bg-primary: #fafafa;      /* 主背景色 */
  --text-primary: #18181b;    /* 主文字色 */
  --cta: #2563eb;             /* 强调色（按钮、链接） */
  /* ... */
}
```

### Q: 文章中的图片加载不出来？

- 检查图片 URL 是否正确
- 确保图片 URL 可以直接在浏览器中访问
- 建议使用 HTTPS 链接
- 如果图片失效，会显示配置的兜底封面

### Q: 如何添加新的页面？

1. 在 `src/pages/` 目录下创建 `.astro` 文件
2. 文件名就是页面路径，如 `src/pages/friends.astro` 对应 `/friends`
3. 参考现有页面文件编写代码

### Q: 如何修改字体？

项目使用了系统字体栈，如需自定义：

1. 在 `src/styles/global.css` 中添加字体引入（如 Google Fonts）
2. 修改 CSS 变量中的字体设置

## 项目结构

```
├── public/                 # 静态资源（图片、字体等）
├── src/
│   ├── components/        # UI 组件
│   │   ├── Footer.astro   # 页脚
│   │   ├── Navbar.astro   # 导航栏
│   │   ├── PostCard.astro # 文章卡片
│   │   └── ThemeToggle.astro # 主题切换按钮
│   ├── config/
│   │   └── site.ts        # 站点配置文件 ⭐
│   ├── content/
│   │   └── posts/         # 博客文章 ⭐
│   ├── layouts/
│   │   ├── BaseLayout.astro   # 基础布局
│   │   └── PostLayout.astro   # 文章页布局
│   ├── pages/
│   │   ├── index.astro    # 首页 ⭐
│   │   ├── about.astro    # 关于页面 ⭐
│   │   └── posts/         # 文章列表和详情
│   ├── scripts/
│   │   └── theme.js       # 主题切换逻辑
│   ├── styles/
│   │   └── global.css     # 全局样式
│   └── utils/
│       └── date.ts        # 日期格式化工具
├── astro.config.mjs       # Astro 配置
├── package.json           # 项目依赖
└── README.md              # 本文件
```

> ⭐ 标记的是你最常修改的文件夹

## 自定义进阶

### 添加评论功能

推荐使用 [Giscus](https://giscus.app/)（基于 GitHub Discussions，免费）：

1. 在 GitHub 开启 Discussions 功能
2. 在 Giscus 网站生成配置代码
3. 将代码添加到 `src/layouts/PostLayout.astro` 的合适位置

### 添加网站统计

**百度统计：**

1. 注册百度统计账号
2. 获取统计代码
3. 添加到 `src/layouts/BaseLayout.astro` 的 `<head>` 中

**Google Analytics：**

1. 注册 Google Analytics
2. 获取跟踪 ID
3. 安装 Astro 集成：`npx astro add partytown`
4. 配置 GA 代码

### 自定义域名邮箱

如果你想使用 `hi@yourdomain.com` 这样的邮箱：

1. 注册 [Zoho Mail](https://www.zoho.com/mail/) 免费版
2. 或购买 Google Workspace / 腾讯企业邮
3. 在域名服务商处配置 MX 记录

## 技术支持

- Astro 官方文档：https://docs.astro.build/
- Tailwind CSS 文档：https://tailwindcss.com/docs
- Markdown 语法：https://www.markdownguide.org/

## 许可

MIT License - 你可以自由使用、修改、分发这个模板。

---

**祝你写作愉快！** ✍️

如果有问题，欢迎提交 Issue 或联系作者。

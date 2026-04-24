// 站点基础配置
export const siteConfig = {
  // 站点基本信息
  name: '墨言',
  logo: '墨',
  description: '记录技术、生活与那些转瞬即逝的灵感。在文字中寻找自己，在分享中连接世界。',
  url: 'https://moyan.blog',
  
  // 版权信息
  copyright: {
    year: 2024,
    holder: '墨言',
    suffix: 'All rights reserved.',
    tagline: '用热爱构建，用文字记录',
  },
  
  // 作者信息
  author: {
    name: '墨言',
    role: '前端工程师',
    bio: '我相信文字的力量，相信技术可以改变世界，更相信在这个快节奏的时代，慢下来思考是一种珍贵的能力。',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
  
  // 导航链接
  navLinks: [
    { href: '/', label: '首页' },
    { href: '/posts', label: '文章' },
    { href: '/about', label: '关于' },
  ],
  
  // 分类标签
  categories: ['全部', '技术', '设计', '生活', '思考', '阅读'],
  
  // 滚动标签
  marqueeTags: ['技术', '设计', '生活', '思考', '阅读', '旅行'],
  
  // 社交链接
  socialLinks: {
    github: { label: 'GitHub', url: 'https://github.com/moyan', username: '@moyan' },
    twitter: { label: 'Twitter', url: 'https://twitter.com/moyan_dev', username: '@moyan_dev' },
    email: { label: 'Email', url: 'mailto:hello@moyan.blog', username: 'hello@moyan.blog' },
  },
  
  // 分页配置
  pagination: {
    postsPerPage: 10,
  },
} as const;

// 首页配置
export const homeConfig = {
  hero: {
    badge: '记录思考，分享生活',
    title: {
      line1: '在文字中',
      line2: '寻找',
      line3: '自己',
    },
    description: '写作是一种思考的方式，也是一种存在的证明。在这里，我记录技术、生活与那些转瞬即逝的灵感。',
    primaryButton: {
      label: '浏览文章',
      href: '/posts',
    },
    secondaryButton: {
      label: '了解更多',
      href: '/about',
    },
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80',
    stats: {
      label: '篇文章',
    },
  },
  
  featured: {
    badge: '精选文章',
    title: '最新思考',
    viewAll: {
      label: '查看全部文章',
      href: '/posts',
    },
  },
} as const;

// 文章列表页配置
export const postsConfig = {
  hero: {
    badge: '探索与发现',
    title: {
      line1: '所有',
      line2: '文章',
    },
    description: '每一篇文章都是一次对话，在这里你可以找到关于技术、设计与生活的思考。',
  },
  
  filter: {
    postsCountLabel: '共 {count} 篇文章',
    emptyState: '该分类下暂无文章',
  },
  
  pagination: {
    prevLabel: '上一页',
    nextLabel: '下一页',
  },
} as const;

// 关于页配置
export const aboutConfig = {
  hero: {
    badge: '关于我',
    title: {
      line1: '你好，',
      line2: '我是',
      highlight: '墨言',
    },
  },
  
  sections: {
    aboutBlog: {
      title: '关于这个博客',
      paragraphs: [
        '墨言是我个人博客的名字，取自"墨写千言"之意。这里记录我在技术探索、设计思考和生活中的所见所闻。',
        '我是一名前端工程师，专注于工程化、架构设计和用户体验。工作之余，我喜欢阅读、旅行和摄影。',
      ],
    },
    
    techStack: {
      title: '技术栈',
      items: [
        { category: '前端框架', items: 'React、Vue、Astro' },
        { category: '工程化', items: 'Vite、Webpack、Turborepo' },
        { category: '样式', items: 'Tailwind CSS、CSS Modules' },
        { category: '后端', items: 'Node.js、Python' },
        { category: '部署', items: 'Vercel、Docker' },
      ],
    },
    
    contact: {
      title: '联系我',
      description: '如果你对我的文章有任何想法，或者想讨论技术问题，欢迎通过以下方式联系我：',
      links: [
        { platform: 'GitHub', url: 'https://github.com/moyan', username: '@moyan' },
        { platform: 'Twitter', url: 'https://twitter.com/moyan_dev', username: '@moyan_dev' },
        { platform: 'Email', url: 'mailto:hello@moyan.blog', username: 'hello@moyan.blog' },
      ],
    },
  },
} as const;

// Footer 配置
export const footerConfig = {
  description: '记录技术、生活与那些转瞬即逝的灵感。在文字中寻找自己，在分享中连接世界。',
  
  sections: {
    navigation: {
      title: '导航',
      links: [
        { label: '首页', href: '/' },
        { label: '文章', href: '/posts' },
        { label: '关于', href: '/about' },
      ],
    },
    
    contact: {
      title: '联系',
      links: [
        { label: 'GitHub', href: 'https://github.com/moyan' },
        { label: 'Twitter', href: 'https://twitter.com/moyan_dev' },
        { label: 'Email', href: 'mailto:hello@moyan.blog' },
      ],
    },
  },
} as const;

// 文章卡片配置
export const postCardConfig = {
  readMoreLabel: '阅读更多',
  featuredBadge: '精选',
  author: {
    name: '墨言',
    role: '前端工程师',
  },
  // 精选文章阅读更多链接配置
  featuredReadMore: {
    label: '阅读全文',
    href: '/posts',
  },
} as const;

// 分享配置
export const shareConfig = {
  twitter: {
    label: '分享到 Twitter',
    icon: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  },
  copyLink: {
    label: '复制链接',
    icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>',
    successMessage: '链接已复制到剪贴板',
  },
} as const;

// 兜底封面配置
export const fallbackConfig = {
  // 当文章封面图片失效时使用的兜底图片
  cover: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
  // 可选：使用本地图片（推荐下载到 public/images/fallback-cover.jpg）
  // cover: '/images/fallback-cover.jpg',
} as const;

// 订阅配置
export const newsletterConfig = {
  enabled: true,
  title: '订阅周刊',
  description: '每周精选技术文章、设计灵感与生活思考，直接送达你的邮箱。',
  placeholder: 'your@email.com',
  buttonLabel: '订阅',
  successMessage: '订阅成功！请检查你的邮箱确认订阅。',
  // 使用 Buttondown 服务（推荐）
  // 注册地址：https://buttondown.email
  // 注册后将你的用户名填入下方
  formAction: 'https://buttondown.email/api/emails/embed-subscribe/YOUR_USERNAME',
  // 或者使用其他服务：
  // ConvertKit: 'https://app.convertkit.com/forms/YOUR_FORM_ID/subscriptions'
  // Mailchimp: 'https://YOUR_USERNAME.us1.list-manage.com/subscribe/post?u=XXX&id=XXX'
} as const;

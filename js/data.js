// 模拟资源数据：每条资源包含 id、标题、分类、简介、作者、是否推荐
const resourceData = [
  { id: 1, title: "中国古典文学导读", category: "文学", author: "古籍整理组", description: "梳理先秦至明清的文学发展脉络与代表作品。", featured: true },
  { id: 2, title: "唐诗三百首选讲", category: "文学", author: "诗词研究室", description: "精选唐诗名篇，附注释与赏析。", featured: false },
  { id: 3, title: "现代小说阅读指南", category: "文学", author: "文学编辑部", description: "介绍现代小说的基本阅读方法与经典书目。", featured: false },
  { id: 4, title: "人工智能基础入门", category: "科技", author: "技术科普组", description: "从搜索、推荐到机器学习的基础概念科普。", featured: true },
  { id: 5, title: "前端开发路线图", category: "科技", author: "Web 学习组", description: "HTML、CSS、JavaScript 学习路径与练习建议。", featured: false },
  { id: 6, title: "计算机网络简明教程", category: "科技", author: "网络课程组", description: "用通俗语言解释 HTTP、DNS 与常见网络协议。", featured: false },
  { id: 7, title: "中国通史概览", category: "历史", author: "历史资料库", description: "按时间顺序梳理重要朝代与历史事件。", featured: true },
  { id: 8, title: "世界文明简史", category: "历史", author: "通识教育组", description: "介绍不同地区文明的发展与交流。", featured: false },
  { id: 9, title: "近代史专题资料", category: "历史", author: "专题整理组", description: "汇集近代史关键节点与参考文献。", featured: false },
  { id: 10, title: "西方美术史入门", category: "艺术", author: "艺术鉴赏组", description: "从文艺复兴到现代艺术的主要流派与作品。", featured: false },
  { id: 11, title: "音乐欣赏基础", category: "艺术", author: "音乐教研组", description: "介绍常见乐器、曲式与经典曲目。", featured: false },
  { id: 12, title: "电影镜头语言", category: "艺术", author: "影像研究组", description: "讲解景别、构图与剪辑的基本概念。", featured: false }
];

window.resourceData = resourceData;
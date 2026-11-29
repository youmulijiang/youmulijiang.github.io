export interface Bookmark {
  title: string;
  url: string;
  description?: string;
  folders: string[];
}

const groups: [string, string, [string, string, string][]][] = [
  [
    "前端",
    "基础教程",
    [
      [
        "MDN Web Docs",
        "https://developer.mozilla.org/zh-CN/docs/Learn_web_development",
        "HTML、CSS 和 JavaScript 的学习路径与参考文档",
      ],
      [
        "web.dev Learn",
        "https://web.dev/learn/",
        "现代 Web 开发课程，涵盖响应式设计与无障碍",
      ],
      [
        "freeCodeCamp",
        "https://www.freecodecamp.org/learn/",
        "免费交互式编程课程与项目练习",
      ],
    ],
  ],
  [
    "前端",
    "框架与工具",
    [
      ["Vue", "https://cn.vuejs.org/tutorial/", "Vue 官方中文交互教程"],
      [
        "React",
        "https://zh-hans.react.dev/learn",
        "React 官方中文文档与动手练习",
      ],
      [
        "Astro",
        "https://docs.astro.build/zh-cn/tutorial/0-introduction/",
        "从零构建 Astro 博客的官方教程",
      ],
    ],
  ],
  [
    "后端",
    "语言与框架",
    [
      [
        "Python 教程",
        "https://docs.python.org/zh-cn/3/tutorial/",
        "Python 官方中文教程",
      ],
      ["Go Tour", "https://go.dev/tour/", "在浏览器中学习和运行 Go"],
      ["Spring Guides", "https://spring.io/guides", "Spring 后端开发实战指南"],
    ],
  ],
  [
    "后端",
    "数据库与部署",
    [
      [
        "PostgreSQL 教程",
        "https://www.postgresql.org/docs/current/tutorial.html",
        "关系数据库和 SQL 官方入门",
      ],
      [
        "Docker Get Started",
        "https://docs.docker.com/get-started/",
        "容器、镜像和部署入门",
      ],
    ],
  ],
  [
    "AI",
    "课程与练习",
    [
      [
        "Hugging Face Learn",
        "https://huggingface.co/learn",
        "大语言模型、智能体与深度学习课程",
      ],
      [
        "Kaggle Learn",
        "https://www.kaggle.com/learn",
        "数据分析与机器学习短课及练习",
      ],
      [
        "Google ML Crash Course",
        "https://developers.google.com/machine-learning/crash-course",
        "机器学习核心概念与交互练习",
      ],
    ],
  ],
  [
    "AI",
    "模型与演示",
    [
      [
        "Hugging Face Spaces",
        "https://huggingface.co/spaces",
        "浏览社区发布的 AI 应用演示",
      ],
      [
        "Google Colab",
        "https://colab.research.google.com/",
        "在浏览器运行 Python 笔记本，提供免费额度",
      ],
    ],
  ],
  [
    "影音专区",
    "视频与素材",
    [
      [
        "Pexels Videos",
        "https://www.pexels.com/videos/",
        "免费图库视频与剪辑素材",
      ],
      [
        "Internet Archive 影视馆",
        "https://archive.org/details/movies",
        "可公开浏览的影视与历史影像档案",
      ],
    ],
  ],
  [
    "影音专区",
    "音乐与音效",
    [
      [
        "Free Music Archive",
        "https://freemusicarchive.org/",
        "可试听的独立音乐，下载及复用条件依作品而定",
      ],
      ["Freesound", "https://freesound.org/", "社区音效素材，下载通常需要账号"],
    ],
  ],
];

export const defaultBookmarks: Bookmark[] = groups.flatMap(
  ([category, group, links]) =>
    links.map(([title, url, description]) => ({
      title,
      url,
      description,
      folders: [category, group],
    })),
);

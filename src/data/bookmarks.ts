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
    "前端",
    "UI 组件库",
    [
      [
        "shadcn/ui",
        "https://ui.shadcn.com/docs/components",
        "可复制、可修改的 React UI 组件",
      ],
      [
        "Radix UI",
        "https://www.radix-ui.com/primitives",
        "注重无障碍的 React 基础组件",
      ],
      [
        "Ant Design",
        "https://ant.design/components/overview-cn/",
        "企业级 React 组件与中文文档",
      ],
      [
        "Material UI",
        "https://mui.com/material-ui/all-components/",
        "基于 Material Design 的 React 组件",
      ],
      [
        "Element Plus",
        "https://element-plus.org/zh-CN/component/overview.html",
        "Vue 3 桌面端 UI 组件",
      ],
      [
        "Naive UI",
        "https://www.naiveui.com/zh-CN/os-theme",
        "支持主题定制的 Vue 3 组件库",
      ],
      [
        "daisyUI",
        "https://daisyui.com/components/",
        "基于 Tailwind CSS 的主题与组件",
      ],
      [
        "Uiverse",
        "https://uiverse.io/",
        "社区共享的 CSS、Tailwind 和 React 界面组件",
      ],
    ],
  ],
  [
    "前端",
    "设计与灵感",
    [
      [
        "Figma Community",
        "https://www.figma.com/community",
        "社区设计稿、UI Kit 和设计系统",
      ],
      ["Dribbble", "https://dribbble.com/", "产品界面与视觉设计作品"],
      ["Behance", "https://www.behance.net/", "设计师作品集与项目案例"],
      [
        "Material Design",
        "https://m3.material.io/",
        "Google 的设计规范与组件指南",
      ],
      [
        "Apple HIG",
        "https://developer.apple.com/design/human-interface-guidelines/",
        "Apple 平台界面设计规范",
      ],
      ["Penpot", "https://penpot.app/", "开源界面设计与原型协作工具"],
      ["Lucide", "https://lucide.dev/icons/", "可搜索的开源线性图标库"],
    ],
  ],
  [
    "后端",
    "Java",
    [
      [
        "Dev.java Learn",
        "https://dev.java/learn/",
        "Java 官方学习路径，涵盖语法、集合和并发",
      ],
      [
        "Java Programming MOOC",
        "https://java-programming.mooc.fi/",
        "赫尔辛基大学 Java 公开课与练习",
      ],
      ["Spring Guides", "https://spring.io/guides", "Spring 后端开发实战指南"],
    ],
  ],
  [
    "后端",
    "Rust",
    [
      [
        "The Rust Book",
        "https://doc.rust-lang.org/book/",
        "Rust 官方教程，覆盖所有权、借用和并发",
      ],
      [
        "Rust by Example",
        "https://doc.rust-lang.org/rust-by-example/",
        "通过可运行示例学习 Rust",
      ],
      [
        "Rustlings",
        "https://github.com/rust-lang/rustlings",
        "Rust 官方配套小练习",
      ],
    ],
  ],
  [
    "后端",
    "Python",
    [
      [
        "Python 教程",
        "https://docs.python.org/zh-cn/3/tutorial/",
        "Python 官方中文教程",
      ],
      [
        "CS50P",
        "https://cs50.harvard.edu/python/",
        "哈佛大学 Python 入门公开课",
      ],
      [
        "Automate the Boring Stuff",
        "https://automatetheboringstuff.com/",
        "用 Python 自动化处理日常任务",
      ],
    ],
  ],
  [
    "后端",
    "C 语言",
    [
      [
        "Beej’s Guide to C",
        "https://beej.us/guide/bgc/",
        "从语法、指针到内存管理的开放 C 教程",
      ],
      [
        "CS50x",
        "https://cs50.harvard.edu/x/",
        "从 C 入门的哈佛计算机科学公开课",
      ],
      [
        "cppreference C",
        "https://en.cppreference.com/w/c.html",
        "C 语言与标准库参考",
      ],
    ],
  ],
  [
    "后端",
    "计算机基础（四大件）",
    [
      [
        "Hello 算法",
        "https://github.com/krahets/hello-algo",
        "数据结构与算法，中文图解和多语言示例",
      ],
      [
        "Princeton Algorithms",
        "https://algs4.cs.princeton.edu/home/",
        "算法与数据结构教材、示例及练习",
      ],
      [
        "Nand2Tetris",
        "https://www.nand2tetris.org/",
        "计算机组成，从逻辑门一路构建计算机",
      ],
      [
        "Berkeley CS61C",
        "https://cs61c.org/",
        "计算机组成、汇编与体系结构课程",
      ],
      [
        "OSTEP",
        "https://pages.cs.wisc.edu/~remzi/OSTEP/",
        "操作系统教材，涵盖虚拟化、并发和持久化",
      ],
      [
        "MIT 6.1810",
        "https://pdos.csail.mit.edu/6.1810/",
        "基于 xv6 的操作系统课程和实验",
      ],
      [
        "Stanford CS144",
        "https://web.stanford.edu/class/cs144/",
        "计算机网络课程与 TCP/IP 实验",
      ],
      [
        "Beej’s Guide to Network Programming",
        "https://beej.us/guide/bgnet/",
        "用 C 学习 TCP/IP 和 Socket 编程",
      ],
    ],
  ],
  [
    "后端",
    "其他语言",
    [["Go Tour", "https://go.dev/tour/", "在浏览器中学习和运行 Go"]],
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
    "AI",
    "助手与工作台",
    [
      ["ChatGPT", "https://chatgpt.com/", "OpenAI 的通用 AI 助手"],
      ["Claude", "https://claude.ai/", "Anthropic 的写作、分析与编程助手"],
      ["Gemini", "https://gemini.google.com/", "Google 的多模态 AI 助手"],
      ["DeepSeek", "https://chat.deepseek.com/", "面向推理和编程的对话助手"],
      ["Kimi", "https://www.kimi.com/", "支持中文对话、搜索与长文档处理"],
      ["Perplexity", "https://www.perplexity.ai/", "带来源引用的 AI 搜索"],
      [
        "Google AI Studio",
        "https://aistudio.google.com/",
        "在浏览器中试用 Gemini 模型和提示词",
      ],
      [
        "NotebookLM",
        "https://notebooklm.google.com/",
        "根据指定资料生成摘要和问答",
      ],
    ],
  ],
  [
    "AI",
    "模型目录与本地运行",
    [
      [
        "Hugging Face Models",
        "https://huggingface.co/models",
        "搜索开源模型、权重和模型说明",
      ],
      [
        "OpenRouter",
        "https://openrouter.ai/models",
        "浏览不同提供商的模型和调用选项",
      ],
      ["Ollama", "https://ollama.com/search", "查找可在本地运行的模型"],
      ["LM Studio", "https://lmstudio.ai/", "在桌面上下载和运行本地语言模型"],
    ],
  ],
  [
    "AI",
    "深度学习与论文",
    [
      [
        "fast.ai",
        "https://course.fast.ai/",
        "以代码和项目为主的深度学习公开课",
      ],
      [
        "CS50 AI",
        "https://cs50.harvard.edu/ai/",
        "哈佛大学 Python 人工智能公开课",
      ],
      [
        "Hugging Face Papers",
        "https://huggingface.co/papers",
        "浏览社区讨论的机器学习论文",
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
  [
    "产品",
    "产品发现与竞品",
    [
      [
        "Product Hunt",
        "https://www.producthunt.com/",
        "浏览新发布的科技产品与社区讨论",
      ],
      [
        "AlternativeTo",
        "https://alternativeto.net/",
        "按平台和功能查找软件替代品",
      ],
      ["G2", "https://www.g2.com/", "查看软件分类和用户评价，辅助竞品比较"],
      ["少数派", "https://sspai.com/", "中文数字产品、应用体验与效率工具"],
    ],
  ],
  [
    "产品",
    "产品方法与用户体验",
    [
      [
        "人人都是产品经理",
        "https://www.woshipm.com/",
        "中文产品策划、运营和用户研究文章",
      ],
      [
        "Nielsen Norman Group",
        "https://www.nngroup.com/articles/",
        "可用性、交互设计和用户研究文章",
      ],
      [
        "Atlassian Team Playbook",
        "https://www.atlassian.com/team-playbook",
        "团队协作、需求梳理与决策活动指南",
      ],
      [
        "SVPG",
        "https://www.svpg.com/articles/",
        "产品发现、产品战略与团队管理文章",
      ],
    ],
  ],
  [
    "产品",
    "原型与协作工具",
    [
      ["Figma", "https://www.figma.com/", "界面原型、设计协作与评审"],
      ["墨刀", "https://modao.cc/", "中文产品原型与交互演示工具"],
      ["Miro", "https://miro.com/", "在线白板，用于需求梳理和用户旅程绘制"],
      ["Notion", "https://www.notion.com/", "整理产品文档、需求和项目资料"],
    ],
  ],
  [
    "硬件",
    "装机与规格",
    [
      ["PCPartPicker", "https://pcpartpicker.com/", "装机清单与配件兼容性检查"],
      [
        "TechPowerUp GPU 数据库",
        "https://www.techpowerup.com/gpu-specs/",
        "按型号查询显卡规格和相对性能",
      ],
      [
        "Intel 产品规格",
        "https://ark.intel.com/",
        "查询 Intel 处理器、芯片组及其他产品规格",
      ],
      [
        "AMD 处理器规格",
        "https://www.amd.com/en/products/specifications/processors.html",
        "对比 AMD 处理器的官方规格",
      ],
    ],
  ],
  [
    "硬件",
    "评测与维修",
    [
      [
        "Notebookcheck",
        "https://www.notebookcheck.net/",
        "笔记本、移动设备与硬件性能评测",
      ],
      [
        "Gamers Nexus",
        "https://gamersnexus.net/",
        "桌面硬件性能、散热和功耗测试",
      ],
      [
        "超能网",
        "https://www.expreview.com/",
        "中文电脑硬件资讯、评测与装机内容",
      ],
      [
        "iFixit",
        "https://www.ifixit.com/Guide",
        "按设备型号查找拆解和维修指南",
      ],
    ],
  ],
  [
    "硬件",
    "开发板与电子制作",
    [
      [
        "Raspberry Pi 文档",
        "https://www.raspberrypi.com/documentation/",
        "树莓派和 Pico 的官方使用文档",
      ],
      [
        "Arduino 文档",
        "https://docs.arduino.cc/",
        "Arduino 开发板、库和入门项目文档",
      ],
      [
        "Espressif 文档",
        "https://docs.espressif.com/",
        "ESP32 系列芯片与开发框架的官方资料",
      ],
      [
        "Adafruit Learning System",
        "https://learn.adafruit.com/",
        "传感器、微控制器和电子制作教程",
      ],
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

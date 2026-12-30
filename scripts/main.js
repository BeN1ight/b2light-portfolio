/* ==========================================================================
   B2light — Apple Liquid Glass Interactive Engine & Real b2light.top Registry
   ========================================================================== */

const B2LIGHT_DATA = {
  timeline: [
    {
      range: "2016.09 – 2020.06",
      copy: "<strong>河北工业大学 · 工业设计学士</strong>：专业排名 6/51，获三好学生、英语六级和计算机二级，打下产品系统设计、人机工程学、设计心理学和编程基础。",
      kpi: "工业设计与人机工程基础",
      progress: 0.2
    },
    {
      range: "2020.09 – 2023.01",
      copy: "<strong>华东理工大学 · 工业设计工程硕士</strong>：专业排名 3/68，上海市优秀毕业生、一等奖学金；发表 2 篇 EI 和 2 篇北大核心，申请 13 项专利软著，累计获 250+ 项设计奖项。",
      kpi: "4 篇核心论文，250+ 奖项",
      progress: 0.4
    },
    {
      range: "2021.09 – 2022.11",
      copy: "<strong>蔚来产品经理（实习）</strong>：负责加电 App（含海外版）补能地图、近场 3D 资源路书、补能旅程与路径规划（准确率 95%+、筛选 +32%、找站 +25%），参与能源云五大平台 UX、虚拟人与换电站大屏。",
      kpi: "准确率 95%+，找站 +25%",
      progress: 0.6
    },
    {
      range: "2022.12 – 2025.04",
      copy: "<strong>京东产品经理（23 届 JDS）</strong>：0→1 上线 5 个系统、80+ 核心需求，落地大模型文案/封面生成、AI 考试与评论区 AI 问答（助手使用率 75%），带动自营月增 +22%、月销售额 +56%、转化率 +32%。",
      kpi: "5 个新系统，转化率 +32%",
      progress: 0.78
    },
    {
      range: "2025.04 – 至今",
      copy: "<strong>搜狐 · 产品经理（年度优秀员工）</strong>：统筹版权与差旅 9 个重点项目，全量落地差旅 AI 矩阵（狐务员问答、智能行程规划、NL2BI 看板）；牵头建设搜狐 ERP-Design 设计规范官网与 ERP Design Skill；持续完成 200+ 项优化。",
      kpi: "年度优秀员工",
      progress: 1
    }
  ],

  experiences: {
    sohu: {
      title: "搜狐 · 版权系统与差旅系统（年度优秀员工）",
      period: "2025.04 – 至今",
      url: "projects/sohu-copyright.html",
      urlLabel: "视频版权案例页",
      secondaryUrl: "projects/sohu-travel.html",
      secondaryLabel: "企业差旅案例页",
      items: [
        {
          name: "企业差旅系统 · 差旅 AI Agent 矩阵全量落地",
          desc: "从 0 到 1 建成差旅 AI 助手「狐务员」（静态制度 RAG + 登录态职级动态规则 + 权限隔离单据查询），覆盖 PC 抽屉/全屏与狐小e 并作为子 Agent 接入公司技术平台主 Agent；同步上线员工端 AI 智能行程规划（综合偏好、历史与差标生成最优合规方案并一键提单）及管理端 AI 差旅数据看板 / NL2BI 问答。达成首字响应 ≤ 3s、强规则政策准确率 ≥ 90%、一次解决率 ≥ 70%，目标压降 ES 重复咨询 ≥ 30%。"
        },
        {
          name: "企业差旅系统 · 流程重构与数电票合规",
          desc: "服务集团、媒体、视频三大板块（年均 4,360 单、2,030 万+ 商旅成本），合并国内外入口并按行程自动路由，支持 PR 单后补与无预算非阻塞提交；配合数电票政策上线批量上传与自动验真，完成宝库防丢单及高管/项目租车 2.0 闭环。日常运维减少 80%，ES 月结录票提效 80%+，ES 整体提效 40%。"
        },
        {
          name: "视频版权系统 · 2025.04 接手主导二、三期重构",
          desc: "将全剧库、付费与保底分成剧集纳入采购中心，精简菜单（218 → 89），核心页面 7s → 2s（提速 70%），录入效率提升 30%+（年省约 80 人天）；整合分端权益合规校验，运维减少 15%–50%、年避潜在诉讼损失 50 万元+。"
        },
        {
          name: "视频版权系统 · 调增调减与自制剧解耦",
          desc: "建立剧集级金额与资产动态调整机制，保障采购、合同、付款、资产和版权全链路一致（相关运维减少约 20%）；剥离非核心模块，串联自制剧立项单、合同单与付款单。"
        },
        {
          name: "ERP Design · 企业级设计规范官网与 AI Skill 工程化（牵头）",
          desc: "从差旅、版权等复杂 B 端实战中提炼共性体验语言，建成并上线可公开浏览的 ERP-Design 设计官网（erpwebstatic.bjcnc.scs.sohucs.com/erp/erp-design/newest/index.html），覆盖「统一体验、高效协同、简洁专业、智能提效」四层体系：Blue-6 #145CFF / 深色 Blue-5 #4080FF 10 阶色板、T0–T8 字阶、Radius 0–8、S1–S4 三层阴影、4px 间距栅格、6 类明亮/暗黑双模组件、11 大类 312 枚语义 SVG 图标、「狐务员」四大陪伴 IP，以及可被 AI 调用的 ERP Design Skill（fe-erp-design-1.0.3，规划 2027 升级至 Skill 2.0 组件映射）。"
        },
        {
          name: "跨业务线统筹与年度优秀员工",
          desc: "统筹版权与差旅 9 个重点项目全生命周期，持续落地 200+ 项体验与稳定性优化，获评搜狐年度优秀员工。"
        }
      ]
    },
    jd: {
      title: "京东 · 产品经理（23 届 JDS）",
      period: "2022.12 – 2025.04",
      url: "projects/jd.html",
      items: [
        {
          name: "AI 教学矩阵（大模型创作 / AI 考试 / 评论区答疑）",
          desc: "推动京东大模型集成管理端，上线课程文案与智能封面 AIGC 生成；落地 AI 考试（按大纲智能组卷、主观题 AI 辅助批阅与薄弱项诊断）及基于课程知识库的评论区 AI 自动问答，AI 助手使用率达 75%。"
        },
        {
          name: "学习平台与 RBAC 多租户中台",
          desc: "从 0 到 1 完成 PC / 小程序跨设备续学、三方 ISV 高并发直播与回放（支持直播卖货）、学习日历及 RBAC 多租户权限；上线后直播使用率 75%、学习日历 62%。"
        },
        {
          name: "营销工具、双支付与商业化增长",
          desc: "打通微信直连与网银在线双支付，上线会员、拼团/折扣/秒杀、二级分销返佣与移动工作台。自营租户月均新增注册 +22%、月销售额 +56%；经 200+ 项优化和 AB 测试，购买转化率 +32%、分销转化率 +10%。"
        },
        {
          name: "证书系统、创作生态与教材基建",
          desc: "上线电子证书批量签发与扫码验真、创作平台「任务广场」，累计 5 个系统 0→1 与 80+ 需求；输出 115 项多端规范、257 张 VI 图、82 个 3D 模型，参编《大模型时代的人工智能基础与实践》与《地狼 AGV 智能生产管理》。"
        }
      ]
    },
    nio: {
      title: "蔚来 · 产品经理（实习）",
      period: "2021.09 – 2022.11",
      url: "projects/nio.html",
      items: [
        {
          name: "加电 App 智能补能（含海外版）",
          desc: "负责补能地图、上滑资源卡、近场 3D 导航资源路书（解决「最后 100 米找桩」）、补能旅程和动态最优路径规划；资源展示准确率 95%+，筛选效率 +32%，找站成功率 +25%。"
        },
        {
          name: "充换电 B 端能源云",
          desc: "参与物联平台、数据平台、算法平台、能量全生命周期管理及仿真决策系统的交互优化与产品规划。"
        },
        {
          name: "加电虚拟人（2022.1 – 2022.8）",
          desc: "梳理虚拟人定位并配合设计研发落地 2D/3D 模型与动效，用于加电 App 和换电站大屏的交互引导。"
        },
        {
          name: "换电站主驾侧交互大屏（2021.9 – 2021.12）",
          desc: "做实地人机调研和车主访谈，输出大屏换电状态提示、异常安抚文案和视觉语音反馈方案。"
        },
        {
          name: "道路服务专员社区与 ESP 考勤",
          desc: "从 0 到 1 搭起飞书小程序 + PowerGO 专员社区，以及覆盖排班、打卡与审批的 ESP 考勤管理系统。"
        }
      ]
    }
  },

  projects: [
    {
      id: "sohu-copyright",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2025.04–至今",
      title: "搜狐视频版权系统 · 三期重构",
      summary: "2025.04 接手推进 16 年老系统二、三期重构与去 O 演进：将 218 个菜单瘦身至 89 个，采购/合同/付款回归专业系统（7s→2s 提速 70%），分端权益年避诉损 50 万+，完成调增调减与自制重构。",
      tags: ["菜单 218→89", "分端权益风控", "去O与BI先行"],
      url: "projects/sohu-copyright.html",
      thumb: "assets/projects/sohu-copyright/cover.svg?v=20261217c",
      imageCount: 5,
      themeColor: "#eab308",
      artType: "videoCopyright",
      highlights: [
        "采购中心统一 6 大主营剧集类型，页面响应从 7s 降至 2s（+70%），录入效率提升 30%+（年省 80 人天）。",
        "3 处上下线入口合一，支持分端权益自主管理、前7后15超期附件与 KIS ID 跨类型重叠校验，年避潜在诉讼损失 50 万+。",
        "完成剧集级调增调减、自制剧 7 节点串联重构，以及 129 菜单下线与 Oracle→MySQL 渐进底座治理。"
      ]
    },
    {
      id: "sohu-travel",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2025.04–至今",
      title: "搜狐差旅系统 · 重构与 AI 矩阵",
      summary: "全链路重构日常/国际/高管/项目四大差旅场景，全量落地「狐务员」AI 问答与主 Agent 接入、AI 智能行程规划一键提单、管理端 AI 数据看板 / NL2BI 洞察（日常运维 -80%、月结录票提效 80%+）。",
      tags: ["AI Agent 矩阵", "行程规划 / NL2BI", "数电票与重构"],
      url: "projects/sohu-travel.html",
      thumb: "assets/projects/sohu-travel/cover.svg",
      imageCount: 10,
      themeColor: "#0891b2",
      artType: "enterpriseTravel",
      highlights: [
        "上线「狐务员」双轨政策/单据问答（首字 ≤ 3s、强规则准确率 ≥ 90%）并接入集团主 Agent，同步落地 AI 智能行程规划一键提单与管理端 NL2BI 数据看板。",
        "合并国内外申请入口并支持 PR 单后补与无预算非阻塞提交，重构后日常运维量减少 80%。",
        "快速落地数电票批量上传与自动验真，ES 月结票据录入效率提升 80%+，员工服务中心提效 40%。"
      ]
    },
    {
      id: "jingyi-school",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2023–2024",
      title: "鲸益学堂",
      summary: "从 0 到 1 打造的 ToB/ToC 数字化教学与知识付费平台，串联课程学习、直播考试、黄金付费转化、二级分销与 AI 助教能力。",
      tags: ["小程序 / H5 / PC", "商业化付费", "RBAC 多租户"],
      url: "projects/jingyi-academy.html",
      thumb: "assets/projects/jingyi-academy/cover.png",
      imageCount: 19,
      themeColor: "#0071e3",
      artType: "edtech",
      highlights: [
        "打通注册登录 → 课程试听 → 拼团/秒杀/会员 → 支付 → 证书核验的商业化黄金链路，自营月销售额 +56%、购买转化率 +32%。",
        "接入 RBAC 多租户权限与交付工作台，适配院校及政企定制化部署，直播使用率 75%、学习日历 62%。",
        "集成京东大模型实现文案与封面 AIGC 生成，落地 AI 考试智能组卷/辅助批阅及评论区 AI 自动问答（助手使用率 75%）。"
      ]
    },
    {
      id: "power-swap",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2022",
      title: "共享换电站体验设计",
      summary: "结合在线评论数据挖掘、Kano 模型、QFD 与情境化 FBS 模型的软硬件一体化换电体验设计（获硕士学位研究与实操验证）。",
      tags: ["NIO Power", "Kano / QFD", "大屏人机交互"],
      url: "projects/swap-station.html",
      thumb: "assets/projects/swap-station/cover.png",
      imageCount: 40,
      themeColor: "#1b7f5a",
      artType: "power",
      highlights: [
        "从线上评论提炼车主在排队、进站、换电中与异常时刻的显隐性焦虑点。",
        "完成换电站主驾侧交互大屏状态可视化、换电动画与安抚语音联动设计。",
        "形成《在线评论驱动的共享换电站用户体验设计研究》系统化方法论产出。"
      ]
    },
    {
      id: "vertical-farm",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2021",
      title: "垂直农场管理系统（概念）",
      summary: "面向都市集约化立体农业的物联网中控台与设备协同管理系统，覆盖环境光温湿监控、自动灌溉排程与产线异常预警。",
      tags: ["B 端管理系统", "IoT 数据可视化", "智慧农业"],
      url: "projects/vertical-farm.html",
      thumb: "assets/projects/vertical-farm/cover.png",
      imageCount: 23,
      themeColor: "#1b7f5a",
      artType: "farm",
      highlights: [
        "以层架式空间拓扑视图降低大型立体农场巡检与调控认知负荷。",
        "打通自动拖拉机演示视频与农艺排产数据看板。"
      ]
    },
    {
      id: "lvji-app",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2021",
      title: "旅计 APP（概念）",
      summary: "融合智能行程编排、同行协作记账与沿途情绪手帐的轻量化旅行规划移动应用，配套完整的交互动效设计。",
      tags: ["ToC 移动应用", "行程规划", "交互动效"],
      url: "projects/lvji-app.html",
      thumb: "assets/projects/lvji-app/cover.png",
      imageCount: 14,
      themeColor: "#c2591b",
      artType: "travel",
      highlights: [
        "通过时间轴卡片拖拽与地图路径联动，解决多人出行规划反复沟通痛点。",
        "配套 ProtoPie / AE 微交互动效展示，凸显流畅直观的卡片转场。"
      ]
    },
    {
      id: "xinjing-app",
      category: "software",
      categoryLabel: "软件与互联网产品",
      year: "2021",
      title: "心净 APP（概念）",
      summary: "聚焦都市高压人群呼吸节律引导、正念冥想与情绪日记追踪的心理健康产品，追求宁静克制的视觉呼吸感。",
      tags: ["健康心理", "情感化体验", "UI/UX 全案"],
      url: "projects/xinjing-app.html",
      thumb: "assets/projects/xinjing-app/cover.png",
      imageCount: 12,
      themeColor: "#0071e3",
      artType: "calm",
      highlights: [
        "以动态呼吸引导韵律图形替代繁琐文字指令，降低用户首次进入门槛。",
        "构建情绪日历与正念音频场景推荐机制。"
      ]
    },
    {
      id: "concept-tractor-v2",
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2026",
      title: "V-TRUCK 垂直农场多模态电动拖拉机",
      summary: "面向都市室内垂直农场的零排放多模态电动平台：前置 4 层 CNC 伸缩收割/播种门架、四轮独立 90° 全向底盘、无底板 U 型垂直落箱冷链坞站与单人居中微座舱，一机贯通种植、收割、搬运与城市冷链直达。",
      tags: ["垂直农业", "多模态电动平台", "全向底盘"],
      url: "projects/concept-tractor-v2.html",
      thumb: "assets/projects/concept-tractor-v2/cover.jpg",
      imageCount: 6,
      themeColor: "#e84a1b",
      artType: "hardware",
      highlights: [
        "前置 4 层 316L 不锈钢同步收割/点播门架 + 3 分钟快换货叉与半挂牵引，设备年利用率达 88%。",
        "发表《机械设计》核心期刊论文，获装备中国银奖、全国大学生工业设计大赛一等奖等 16 项荣誉。"
      ]
    },
    {
      id: "concept-tractor",
      hidden: true,
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2022",
      title: "多用型概念拖拉机",
      summary: "基于小农户共享农机服务模式（SET / SWOT / MDM 分析）打造的模块化无人电动农机，兼顾耕作、播种与轻载运输。",
      tags: ["工业设计", "智慧农业机器人", "专利成果"],
      url: "projects/concept-tractor.html",
      thumb: "assets/projects/concept-tractor/cover.webp",
      imageCount: 20,
      themeColor: "#c2591b",
      artType: "hardware",
      highlights: [
        "对应核心研究《面向小农户的智慧农业机器人研发及共享服务》，探索农村共享农机运营模式。",
        "快换式农具接口与高通过性造型设计。"
      ]
    },
    {
      id: "blade-harvester-v2",
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2026",
      title: "刀锋者 BLADE X1 联合收割机",
      summary: "面向大型平原与丘陵复合产区打造的新一代全地形模块化智能联合收割机，融合曜石黑金隐身折面语言、±18° 坡地电液自调平底盘、驾驶舱顶置巡检无人机库与 AEGIS-X 触觉盲操智能座舱。",
      tags: ["高端装备", "工业造型", "智能座舱 HMI"],
      url: "projects/blade-harvester-v2.html",
      thumb: "assets/projects/blade-harvester-v2/cover.jpg?v=20261230a",
      imageCount: 10,
      themeColor: "#b88d3e",
      artType: "harvester",
      highlights: [
        "获装备中国 2020 高端装备创新设计大赛银奖，并入选河北国际工业设计周公开展出。",
        "内置 ±18° 坡地自调平矢量模拟与 AEGIS-X 4 工况智能座舱遥测台。"
      ]
    },
    {
      id: "blade-harvester",
      hidden: true,
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2022",
      title: "刀锋者多用联合收割机",
      summary: "面向大型农业作业场景的高效节能联合收割机装备设计，强化空气动力学曲面语言与人机工程驾驶舱视野。",
      tags: ["高端装备", "人机工程学", "工业造型"],
      url: "projects/blade-harvester.html",
      thumb: "assets/projects/blade-harvester/cover.webp",
      imageCount: 10,
      themeColor: "#1b7f5a",
      artType: "harvester",
      highlights: [
        "曾在装备中国高端装备创新设计大赛斩获银奖并参展工业设计周。",
        "优化驾驶舱全景视野与检修舱模块化开启结构。"
      ]
    },
    {
      id: "egg-earbuds",
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2020",
      title: "鸭蛋蓝牙耳机",
      summary: "灵感源于温润白洋淀鸭蛋形态的 TWS 真无线蓝牙耳机产品设计，探索自然有机曲线与舒适佩戴体验。",
      tags: ["消费电子", "TWS 耳机", "CMF 工艺"],
      url: "projects/duck-egg-earbuds.html",
      thumb: "assets/projects/duck-egg-earbuds/cover.webp",
      imageCount: 9,
      themeColor: "#0071e3",
      artType: "earbuds",
      highlights: [
        "兼顾单手盲操开盖手感与耳甲腔贴合人机数据。",
        "搭配哑光陶瓷质感 CMF 与温润流线充电仓。"
      ]
    },
    {
      id: "osprey-bottle",
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2020",
      title: "黑陶鱼鹰调味瓶",
      summary: "将非遗黑陶工艺与鱼鹰捕鱼仿生形态结合的文创餐桌日用品设计，兼具传统工艺美学与单手倾倒实用性。",
      tags: ["文创产品", "非遗黑陶", "日用品设计"],
      url: "projects/osprey-bottle.html",
      thumb: "assets/projects/osprey-bottle/cover.webp",
      imageCount: 7,
      themeColor: "#c2591b",
      artType: "ceramic",
      highlights: [
        "获非遗文创青年设计师及多场文创礼品大赛认可。",
        "流线型鹰喙倾倒口有效防滴漏。"
      ]
    },
    {
      id: "exhibition-boards",
      hidden: true,
      category: "visual",
      categoryLabel: "视觉、展板与动效",
      year: "2022",
      title: "展板设计合集",
      summary: "涵盖汽车、装备、体验研究与商业方案汇报的高精度展板视觉系统（含 V-truck 等展陈视觉），服务于车展与双年展落地。",
      tags: ["展陈视觉", "平面排版", "车展 / 双年展"],
      url: "projects/exhibition-boards.html",
      thumb: "assets/projects/exhibition-boards/cover.webp",
      imageCount: 7,
      themeColor: "#c2591b",
      artType: "board",
      highlights: [
        "作品多次参展北京车展、广州车展、上海设计双年展与河北国际工业设计周。",
        "强调远距可读性、信息层级与技术卖点视觉叙事。"
      ]
    },
    {
      id: "illustration-design",
      category: "visual",
      categoryLabel: "视觉、展板与动效",
      year: "2022",
      title: "插画与手绘设计",
      summary: "商业插画、品牌 IP 形象及产品概念推敲手绘集锦，支撑虚拟人角色设定、营销主视觉与快速创意原型发散。",
      tags: ["商业插画", "手绘表达", "角色视觉"],
      url: "projects/illustrations.html",
      thumb: "assets/projects/illustrations/01.webp",
      imageCount: 10,
      themeColor: "#1b7f5a",
      artType: "illustration",
      highlights: [
        "具备快速手绘推敲能力，在需求早期即可将抽象产品构想可视化。",
        "服务于虚拟人形象、品牌传播海报及课程出版配图。"
      ]
    },
    {
      id: "whale-car",
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2020",
      title: "Whale 概念汽车",
      summary: "汲取鲸豚流线破水张力与极简新能源座舱美学，围绕城市高阶自动驾驶与移动社交会客厅场景推进外造型体面光影推演。",
      tags: ["交通工具设计", "概念汽车", "车展参展"],
      url: "projects/whale-car.html",
      thumb: "assets/projects/whale-car/cover.webp",
      imageCount: 9,
      themeColor: "#0071e3",
      artType: "motion",
      highlights: [
        "获 2020 实现未来汽车造型设计大赛三等奖，作品参展北京车展与广州车展。",
        "以鲸豚仿生曲面与全景通透座舱重构城市自动驾驶出行空间体验。"
      ]
    },
    {
      id: "other-works-motion",
      hidden: true,
      category: "hardware",
      categoryLabel: "智能硬件与工业设计",
      year: "2021–2023",
      title: "其他作品（Whale 概念汽车 / 动效视频 / 手绘）",
      summary: "聚合 Whale 概念汽车、Power S 共享换电站动效、旅计 App 动效、漏斗与用户动机分析 MG 动画等跨媒介作品。",
      tags: ["Whale 概念车", "MG 动画", "跨媒介动效"],
      url: "projects/other-works.html",
      thumb: "assets/projects/other-works/cover.webp",
      imageCount: 10,
      themeColor: "#0071e3",
      artType: "motion",
      highlights: [
        "包含漏斗模型与用户动机分析 MG 科普动画，用动态视觉拆解产品增长逻辑。",
        "涵盖 Whale 概念汽车交通工具造型及跨媒介交互动效作品归档。"
      ]
    }
  ],

  papers: [
    {
      title: "在线评论驱动的共享换电站用户体验设计研究",
      period: "2022.04 – 2022.10",
      pdf: "assets/papers/paper-swap-station-thesis.pdf",
      abstract: "基于数据挖掘技术从产品特征与使用情景两方面提取显性与隐性需求，通过 Kano 模型确定需求权重，采用 QFD 转化设计要素，并借助情境化 FBS 模型提出共享换电站软硬件一体化体验策略。"
    },
    {
      title: "基于大数据的多用户群需求预测方法研究",
      period: "2021.09 – 2021.11",
      pdf: "assets/papers/paper-hci-demand-forecasting.pdf",
      abstract: "利用电商在线评论词频分析与 LDA 主题模型提取产品属性，结合 NLPIR 情感倾向分析、KJ 法归类感性词与 Censydiam 购买动机聚类构建多用户画像与需求评价预测模型。"
    },
    {
      title: "基于卡诺模型和 TRIZ 理论的组合文具产品创新设计",
      period: "2021.07 – 2021.09",
      pdf: "assets/papers/paper-kano-triz-stationery.pdf",
      abstract: "围绕文具生命周期短与操作繁琐痛点，综合访谈、KANO 问卷定量筛选关键需求，并应用 TRIZ 39 因子矛盾矩阵与 40 项发明原理构建可持续创新设计方案。"
    },
    {
      title: "面向小农户的智慧农业机器人研发及共享服务",
      period: "2021.02 – 2021.06",
      pdf: "assets/papers/paper-smart-agri-robot.pdf",
      abstract: "通过社会-经济-技术（SET）综合调研、SWOT 与 MDM 分析识别轻简型农机机会点，设计产品功能结构及“低价试运营+村委会合作”的农机共享服务闭环。"
    }
  ],

  awards: [
    "【学术与论文】EI 国际会议论文 2 篇，北大核心期刊作品 2 篇",
    "【知识产权】申请实用新型专利 4 项、外观专利 7 项、计算机软件著作权 2 项",
    "【国际大奖】美国星火国际设计大奖金奖等 2 项",
    "【省级一等】2020“白玉兰杯”上海设计创新产品大赛一等奖",
    "【省级一等】第六届“汇创青春”上海大学生文化创意作品展示活动产品设计类一等奖等 2 项",
    "【国赛一等】第十六届中国好创意暨全国数字艺术设计大赛国赛一等奖等 2 项",
    "【国赛一等】2021年第七届两岸新锐设计竞赛·华灿奖一等奖等 5 项",
    "【国家级】2020年全国大学生工业设计大赛河北赛区一等奖等 5 项",
    "【国家级】2020年山东省大学生工业设计大赛暨第十一届齐鲁工业设计大赛一等奖等 4 项",
    "【高端装备】装备中国2020年高端装备创新设计大赛银奖 2 项",
    "【高端装备】装备中国2019年高端装备创新设计大赛优秀奖 2 项",
    "【国防军工】全国大学生国防军工文化创意大赛国家二等奖等 6 项",
    "【国防军工】第二届铸剑杯纪念人民军工创建九十周年文化创意大赛全国二等奖等 4 项",
    "【交通出行】2020实现未来汽车造型设计大赛三等奖（作品参展北京/广州车展）",
    "【国际生态】英国生态设计奖铜奖等 5 项",
    "【国际概念】2020CADA 国际概念艺术设计奖银奖等 16 项",
    "【国际创意】2020新加坡金沙艺术设计大赛银奖等 8 项",
    "【国际潮流】2020itcd 国际潮流文化设计大赛银奖等 8 项",
    "【国际年度】第二届国际大学生艺术年度奖银奖等 12 项",
    "【城市空间】TOPS+2020 亚洲城市空间设计大赛 Winner 4 项",
    "【非遗文创】第二届非遗文创专题评选青年文创设计师 BEST100",
    "【区域特色】SDGs 主题雄安礼物征集佳作奖 3 项",
    "【区域特色】2019河北雄安新区文创和旅游商品创意设计大赛二等奖 & 雄安有礼银奖等 2 项",
    "【创意节】第二届创新未来设计大赛二等奖等 8 项 / 未来火星生活设计大赛优秀奖",
    "【创意节】2020红烛杯大学生艺术创意设计大赛银奖 2 项",
    "【公益慈善】2020中国公益慈善项目大赛优秀作品奖 2 项",
    "【环保公益】第五届 & 第六届国际环保公益设计大赛银奖共 10 项",
    "【中英创意】BICC 中英国际创意大赛铜奖等 13 项（2021–2022）",
    "【日本概念】第四届 2022 日本概念艺术设计奖二等奖等 4 项 / 2021CADA 铜奖 7 项",
    "【香港当代】第二届香港当代设计奖银奖等 3 项 / 铜奖 10 项",
    "【省市级杯赛】佛山市长杯、天府工匠杯、江门市长杯、安徽省镜湖杯、齐鲁杯、智博杯等 20+ 项",
    "【米兰设计周】2021 米兰设计周–中国高校设计学科师生优秀作品展全国分赛区三等奖",
    "【高校竞赛】天津市第十二/十三届、河北省第十/十一届工业与艺术设计竞赛一/二/三等奖 15+ 项",
    "【总计规模】累计获得各类国内外专业设计竞赛荣誉 250 余项"
  ]
};

// ==========================================================================
// Helpers: Bespoke Editorial SVG Artworks (Zero broken image placeholders!)
// ==========================================================================

function renderProjectArtworkSVG(proj) {
  const accent = proj.themeColor || "#0071e3";
  const presets = {
    videoCopyright: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#07080b"/>
        <circle cx="480" cy="80" r="180" fill="#ffd147" fill-opacity="0.14"/>
        <rect x="44" y="44" width="552" height="312" rx="20" fill="#101218" stroke="#ffd147" stroke-opacity="0.28"/>
        <circle cx="110" cy="110" r="24" fill="#ffd147"/>
        <polygon points="105,100 105,120 121,110" fill="#07080b"/>
        <rect x="86" y="158" width="210" height="16" rx="8" fill="#f8fafc" fill-opacity="0.88"/>
        <rect x="86" y="188" width="160" height="12" rx="6" fill="#94a3b8" fill-opacity="0.5"/>
        <rect x="336" y="88" width="224" height="132" rx="14" fill="#161922" stroke="#ffd147" stroke-opacity="0.35"/>
        <rect x="336" y="236" width="224" height="82" rx="14" fill="#161922"/>
        <rect x="356" y="264" width="184" height="6" rx="3" fill="#ffd147"/>
      </svg>`,
    enterpriseTravel: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#e6f7fb"/>
        <circle cx="520" cy="80" r="150" fill="#bae6fd" opacity="0.7"/>
        <rect x="44" y="44" width="552" height="312" rx="22" fill="#0f172a"/>
        <path class="svg-route-draw" d="M92 268 C 180 156, 300 218, 420 124 C 470 86, 520 108, 554 94" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/>
        <circle cx="92" cy="268" r="7" fill="#38bdf8"/>
        <circle cx="420" cy="124" r="7" fill="#22d3ee"/>
        <g class="svg-float-card">
          <rect x="78" y="88" width="210" height="92" rx="16" fill="#16283f" stroke="#22d3ee" stroke-opacity="0.4"/>
          <rect x="98" y="112" width="110" height="14" rx="7" fill="#e2e8f0"/>
          <rect x="98" y="140" width="150" height="12" rx="6" fill="#22d3ee" fill-opacity="0.7"/>
        </g>
        <rect x="336" y="216" width="224" height="106" rx="16" fill="#16283f" stroke="#38bdf8" stroke-opacity="0.35"/>
        <rect x="358" y="242" width="128" height="14" rx="7" fill="#34d399"/>
        <rect x="358" y="270" width="174" height="12" rx="6" fill="#94a3b8" fill-opacity="0.6"/>
      </svg>`,
    edtech: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#eef4fc"/>
        <circle cx="540" cy="60" r="140" fill="#cfe4ff" opacity="0.65"/>
        <rect x="44" y="42" width="552" height="316" rx="22" fill="#ffffff" fill-opacity="0.82" stroke="#ffffff" stroke-width="2"/>
        <rect x="74" y="76" width="170" height="16" rx="8" fill="${accent}" fill-opacity="0.16"/>
        <rect x="74" y="108" width="260" height="22" rx="11" fill="#1d1d1f" fill-opacity="0.86"/>
        <rect x="74" y="142" width="210" height="12" rx="6" fill="#6e6e73" fill-opacity="0.45"/>
        <g class="svg-float-card">
          <rect x="74" y="186" width="152" height="132" rx="16" fill="#f5f8fd" stroke="#dbe7f7"/>
          <circle cx="110" cy="222" r="16" fill="${accent}"/>
        </g>
        <rect x="244" y="186" width="152" height="132" rx="16" fill="#f5f8fd" stroke="#dbe7f7"/>
        <circle cx="280" cy="222" r="16" fill="#1b7f5a"/>
        <g class="svg-float-card" style="animation-delay: 0.35s;">
          <rect x="414" y="186" width="152" height="132" rx="16" fill="#1d1d1f"/>
          <rect x="436" y="212" width="108" height="14" rx="7" fill="#ffffff" fill-opacity="0.9"/>
          <rect x="436" y="240" width="76" height="10" rx="5" fill="#ffffff" fill-opacity="0.45"/>
          <rect x="436" y="276" width="90" height="22" rx="11" fill="${accent}"/>
        </g>
      </svg>`,
    power: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#eaf5f0"/>
        <circle cx="120" cy="340" r="150" fill="#bde8d4" opacity="0.7"/>
        <rect x="52" y="48" width="536" height="304" rx="24" fill="#12181d"/>
        <circle class="svg-orbit-spin" cx="200" cy="200" r="88" stroke="#32d793" stroke-width="4" stroke-dasharray="14 8"/>
        <circle cx="200" cy="200" r="56" fill="#1b7f5a" fill-opacity="0.35" stroke="#32d793" stroke-width="2"/>
        <path d="M206 164L176 206H202L194 236L224 194H198L206 164Z" fill="#32d793"/>
        <g class="svg-float-card">
          <rect x="330" y="106" width="212" height="52" rx="14" fill="#1d262e"/>
          <rect x="348" y="124" width="110" height="14" rx="7" fill="#f5f5f7"/>
          <rect x="330" y="176" width="212" height="52" rx="14" fill="#1d262e"/>
          <rect x="348" y="194" width="146" height="14" rx="7" fill="#32d793"/>
        </g>
        <rect x="330" y="246" width="212" height="52" rx="14" fill="#1d262e"/>
        <rect x="348" y="264" width="94" height="14" rx="7" fill="#8e9aa4"/>
      </svg>`,
    farm: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#edf4ee"/>
        <rect x="44" y="44" width="552" height="312" rx="22" fill="#ffffff" fill-opacity="0.86"/>
        <rect x="76" y="82" width="216" height="236" rx="16" fill="#1b7f5a" fill-opacity="0.09" stroke="#1b7f5a" stroke-opacity="0.25"/>
        <rect x="100" y="112" width="168" height="34" rx="8" fill="#1b7f5a" fill-opacity="0.72"/>
        <rect x="100" y="164" width="168" height="34" rx="8" fill="#1b7f5a" fill-opacity="0.52"/>
        <rect x="100" y="216" width="168" height="34" rx="8" fill="#1b7f5a" fill-opacity="0.32"/>
        <rect x="100" y="268" width="168" height="24" rx="8" fill="#1b7f5a" fill-opacity="0.18"/>
        <path class="svg-route-draw" d="M332 256 C 378 164, 434 220, 480 132 C 508 82, 536 122, 560 98" stroke="#1b7f5a" stroke-width="5" stroke-linecap="round"/>
        <circle cx="480" cy="132" r="8" fill="#1b7f5a"/>
        <rect x="332" y="280" width="228" height="38" rx="12" fill="#f4f7f4"/>
      </svg>`,
    travel: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#fbf2eb"/>
        <circle cx="520" cy="310" r="140" fill="#ffd8c2" opacity="0.7"/>
        <g class="svg-float-card">
          <rect x="92" y="54" width="210" height="292" rx="28" fill="#ffffff" stroke="#e9ddd3" stroke-width="2"/>
          <rect x="116" y="84" width="162" height="106" rx="16" fill="#f7e4d8"/>
          <path class="svg-route-draw" d="M132 162 C 166 120, 214 152, 260 108" stroke="#c2591b" stroke-width="4" stroke-linecap="round"/>
          <circle cx="132" cy="162" r="6" fill="#c2591b"/>
          <circle cx="260" cy="108" r="6" fill="#1d1d1f"/>
        </g>
        <rect x="336" y="86" width="212" height="228" rx="22" fill="#ffffff" fill-opacity="0.82"/>
        <rect x="364" y="120" width="150" height="16" rx="8" fill="#1d1d1f"/>
        <rect x="364" y="154" width="120" height="12" rx="6" fill="#8e8e93" fill-opacity="0.5"/>
        <rect x="364" y="196" width="156" height="82" rx="14" fill="#fbf2eb"/>
      </svg>`,
    calm: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#ebf3fb"/>
        <circle class="svg-breath-pulse" cx="320" cy="200" r="136" fill="#0071e3" fill-opacity="0.1"/>
        <circle class="svg-breath-pulse" style="animation-delay:0.25s" cx="320" cy="200" r="96" fill="#0071e3" fill-opacity="0.16"/>
        <circle class="svg-breath-pulse" style="animation-delay:0.5s" cx="320" cy="200" r="56" fill="#0071e3" fill-opacity="0.28"/>
        <circle cx="320" cy="200" r="22" fill="#ffffff"/>
      </svg>`,
    hardware: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#f4efe9"/>
        <rect x="64" y="64" width="512" height="272" rx="24" fill="#ffffff" fill-opacity="0.82"/>
        <g class="svg-float-card">
          <rect x="132" y="142" width="248" height="106" rx="22" fill="#23252a"/>
          <rect x="158" y="112" width="108" height="44" rx="14" fill="#c2591b"/>
        </g>
        <circle cx="176" cy="264" r="46" fill="#1d1d1f" stroke="#d5cfc6" stroke-width="6"/>
        <circle cx="364" cy="272" r="38" fill="#1d1d1f" stroke="#d5cfc6" stroke-width="6"/>
        <rect x="412" y="168" width="110" height="74" rx="14" fill="#ece5dc"/>
      </svg>`,
    harvester: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#edf3ef"/>
        <rect x="56" y="56" width="528" height="288" rx="24" fill="#18211d"/>
        <g class="svg-float-card">
          <path d="M128 242 L212 136 L448 136 L496 202 L496 254 L128 254 Z" fill="#2b3a32" stroke="#4cc491" stroke-width="2"/>
          <polygon points="222,148 318,148 338,196 204,196" fill="#92d7b9" fill-opacity="0.35"/>
        </g>
        <circle cx="204" cy="268" r="38" fill="#0f1412" stroke="#4cc491" stroke-width="4"/>
        <circle cx="428" cy="268" r="32" fill="#0f1412" stroke="#4cc491" stroke-width="4"/>
      </svg>`,
    earbuds: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#f2f4f8"/>
        <circle cx="320" cy="200" r="142" fill="#ffffff" stroke="#e2e6ee" stroke-width="2"/>
        <g class="svg-float-card">
          <ellipse cx="268" cy="196" rx="54" ry="74" fill="#f9fafc" stroke="#cfd6e3" stroke-width="2"/>
          <ellipse cx="372" cy="196" rx="54" ry="74" fill="#f9fafc" stroke="#cfd6e3" stroke-width="2"/>
          <circle cx="268" cy="166" r="18" fill="#0071e3" fill-opacity="0.16"/>
          <circle cx="372" cy="166" r="18" fill="#0071e3" fill-opacity="0.16"/>
        </g>
        <rect x="292" y="294" width="56" height="8" rx="4" fill="#0071e3" fill-opacity="0.55"/>
      </svg>`,
    ceramic: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#f4efe9"/>
        <ellipse cx="320" cy="322" rx="140" ry="22" fill="#dfd5c8"/>
        <g class="svg-float-card">
          <path d="M256 312 C 236 226, 250 154, 294 114 C 316 94, 344 96, 388 124 L 352 146 C 378 202, 386 266, 364 312 Z" fill="#232225"/>
          <path d="M294 114 C 304 94, 326 92, 342 104" stroke="#c2591b" stroke-width="4" stroke-linecap="round"/>
        </g>
      </svg>`,
    board: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#f5f3ef"/>
        <rect class="svg-float-card" x="74" y="48" width="144" height="304" rx="14" fill="#ffffff" stroke="#ded8cf"/>
        <rect x="248" y="48" width="144" height="304" rx="14" fill="#1d1d1f"/>
        <rect class="svg-float-card" style="animation-delay:0.25s" x="422" y="48" width="144" height="304" rx="14" fill="#ffffff" stroke="#ded8cf"/>
        <rect x="96" y="82" width="100" height="120" rx="10" fill="#f2e6de"/>
        <rect x="270" y="82" width="100" height="120" rx="10" fill="#c2591b"/>
        <rect x="444" y="82" width="100" height="120" rx="10" fill="#e8eff7"/>
      </svg>`,
    illustration: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#eff6f2"/>
        <circle class="svg-float-card" cx="230" cy="196" r="98" fill="#ffd8c2"/>
        <circle class="svg-float-card" style="animation-delay:0.3s" cx="386" cy="210" r="112" fill="#9cd9be" fill-opacity="0.72"/>
        <path class="svg-route-draw" d="M168 278 C 244 148, 368 150, 472 266" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/>
      </svg>`,
    motion: `
      <svg class="project-svg-layer" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect width="640" height="400" fill="#edf1f7"/>
        <rect x="64" y="64" width="512" height="272" rx="22" fill="#15171c"/>
        <circle class="svg-breath-pulse" cx="240" cy="200" r="64" stroke="#2997ff" stroke-width="3" stroke-opacity="0.45"/>
        <circle class="svg-breath-pulse" style="animation-delay:0.3s" cx="320" cy="200" r="64" stroke="#32d793" stroke-width="3" stroke-opacity="0.65"/>
        <circle class="svg-breath-pulse" style="animation-delay:0.6s" cx="400" cy="200" r="64" stroke="#ff9f43" stroke-width="3" stroke-opacity="0.8"/>
        <polygon points="308,176 308,224 348,200" fill="#ffffff"/>
      </svg>`
  };
  return presets[proj.artType] || presets.edtech;
}

// ==========================================================================
// Top-Layer Modal Manager (Modern Web Guidance Dialog + Fallback Exit)
// ==========================================================================

function canTransitionDisplay() {
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  const supported = getComputedStyle(probe).display === "block";
  probe.remove();
  return supported;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayerDialog(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function wireDialogAccessibility(dialog) {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayerDialog(dialog);
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayerDialog(dialog);
    });
  }
}

// ==========================================================================
// Application State & Initialization
// ==========================================================================

let currentFilter = "software";
let directJumpMode = true; // true: card click -> local projects/<slug>.html; false: open quick-view glass modal

function showToast(message) {
  const toast = document.getElementById("glass-toast");
  toast.textContent = message;
  toast.classList.add("is-shown");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-shown");
  }, 2400);
}

function copyText(text, label) {
  const legacyCopy = () => {
    const host = document.querySelector("dialog[open]") || document.body;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;";
    host.appendChild(textarea);
    let ok = false;
    try {
      textarea.focus();
      textarea.select();
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    } finally {
      textarea.remove();
    }
    showToast(ok ? `已复制${label}：${text}` : `${label}：${text}`);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`已复制${label}：${text}`);
    }).catch(legacyCopy);
  } else {
    legacyCopy();
  }
}

// Cursor-tracked specular glass glare & subtle 3D tilt
function attachGlassPointerEffects(root = document) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = root.querySelectorAll(".glass-interactive");
  cards.forEach((card) => {
    if (card.dataset.glareBound === "1") return;
    card.dataset.glareBound = "1";

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      if (!reducedMotion && card.classList.contains("project-card")) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        card.style.transform = `perspective(900px) rotateX(${(-py * 2.2).toFixed(2)}deg) rotateY(${(px * 2.4).toFixed(2)}deg) translateY(-4px)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("project-card")) {
        card.style.transform = "";
      }
    });
  });
}

function updateSegmentedIndicator() {
  const control = document.getElementById("project-segmented-control");
  const indicator = document.getElementById("segmented-indicator");
  if (!control || !indicator) return;
  if (control.dataset.lgTrackBound === "1" && window.B2lightLiquidGlass) {
    window.B2lightLiquidGlass.syncAllTracks();
    return;
  }
  const activeBtn = control.querySelector('.segment-btn[aria-selected="true"]');
  if (!activeBtn) return;

  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

let activeAdaptiveRoute = null;

function readSavedAdaptiveRoute() {
  try {
    const raw = window.sessionStorage.getItem("b2light_adaptive_route");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveAdaptiveRoute(plan) {
  try {
    if (plan) window.sessionStorage.setItem("b2light_adaptive_route", JSON.stringify(plan));
    else window.sessionStorage.removeItem("b2light_adaptive_route");
  } catch {}
}

function renderAdaptiveBanner() {
  const projectsSec = document.getElementById("projects");
  const toolbar = projectsSec ? projectsSec.querySelector(".projects-toolbar") : null;
  if (!projectsSec || !toolbar) return;

  let banner = document.getElementById("b2-adaptive-banner");
  if (!activeAdaptiveRoute || !Array.isArray(activeAdaptiveRoute.recommendedHomeIds) || !activeAdaptiveRoute.recommendedHomeIds.length) {
    if (banner) banner.remove();
    return;
  }

  if (!banner) {
    banner = document.createElement("div");
    banner.id = "b2-adaptive-banner";
    banner.className = "b2-adaptive-banner glass-surface";
    projectsSec.insertBefore(banner, toolbar);
  }

  const isEn = activeAdaptiveRoute.lang === "en";
  const roleLabel = activeAdaptiveRoute.roleLabel || (isEn ? "Target Role" : "目标岗位");
  const score = Number(activeAdaptiveRoute.overallScore || 92);
  const routeItems = activeAdaptiveRoute.recommendedHomeIds
    .map((id) => B2LIGHT_DATA.projects.find((p) => p.id === id))
    .filter(Boolean);

  const pillsHtml = routeItems
    .map((p, i) => `<a href="${p.url}" class="b2-adaptive-step"><span class="b2-adaptive-num">${i + 1}</span><span>${p.title}</span></a>`)
    .join('<span class="b2-adaptive-arrow" aria-hidden="true">→</span>');

  banner.innerHTML = `
    <div class="b2-adaptive-head">
      <div class="b2-adaptive-title-wrap">
        <span class="b2-adaptive-kicker">✦ ${isEn ? "ADAPTIVE PORTFOLIO" : "千人千面 · 定制导览"}</span>
        <strong class="b2-adaptive-title">${isEn ? `Tailored for “${roleLabel}” (${score}/100)` : `已按「${roleLabel}」定制浏览顺序（匹配 ${score} 分）`}</strong>
      </div>
      <button type="button" id="btn-clear-adaptive-route" class="b2-adaptive-reset">${isEn ? "Reset View" : "恢复默认视图"}</button>
    </div>
    <div class="b2-adaptive-route">${pillsHtml}</div>
  `;

  const resetBtn = document.getElementById("btn-clear-adaptive-route");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (window.B2lightSiteActions) window.B2lightSiteActions.clearAdaptiveRoute();
    });
  }
}

function renderProjects(filter = "software") {
  const grid = document.getElementById("projects-grid");
  const visibleProjects = B2LIGHT_DATA.projects.filter((p) => !p.hidden);
  let list =
    filter === "all"
      ? visibleProjects.slice()
      : visibleProjects.filter((p) => p.category === filter);

  const matchIds =
    activeAdaptiveRoute && Array.isArray(activeAdaptiveRoute.recommendedHomeIds)
      ? activeAdaptiveRoute.recommendedHomeIds
      : [];

  if (matchIds.length) {
    list.sort((a, b) => {
      const ia = matchIds.indexOf(a.id);
      const ib = matchIds.indexOf(b.id);
      const ra = ia === -1 ? 999 : ia;
      const rb = ib === -1 ? 999 : ib;
      return ra - rb;
    });
  }

  renderAdaptiveBanner();

  const isEnRoute = Boolean(activeAdaptiveRoute && activeAdaptiveRoute.lang === "en");

  grid.innerHTML = list
    .map((proj, idx) => {
      const tagsHtml = proj.tags
        .map((t) => `<span class="project-tag">${t}</span>`)
        .join("");
      const thumbImg = proj.thumb
        ? `<img class="project-real-thumb" src="${proj.thumb}" alt="${proj.title}" loading="lazy" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" />`
        : "";
      const hudText = proj.tags.slice(0, 2).join(" · ");
      const matchRank = matchIds.indexOf(proj.id);
      const isMatch = matchRank !== -1;
      const matchBadge = isMatch
        ? `<span class="project-adaptive-badge">★ ${isEnRoute ? `Top Match #${matchRank + 1}` : `本岗强相关 · 推荐 #${matchRank + 1}`}</span>`
        : "";

      return `
        <article class="project-card glass-surface glass-interactive reveal-item is-visible${isMatch ? " is-adaptive-match" : ""}" data-project-id="${proj.id}" style="--reveal-delay: ${idx * 40}ms;" tabindex="0" role="article">
          <div class="project-media-wrap">
            ${renderProjectArtworkSVG(proj)}
            ${thumbImg}
            ${matchBadge}
            <div class="project-hover-hud">
              <span>${hudText}</span>
            </div>
          </div>
          <div class="project-body">
            <div>
              <div class="project-meta-row">
                <span class="project-cat-tag">${proj.categoryLabel}</span>
                <span class="project-year">${proj.year}</span>
              </div>
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-summary">${proj.summary}</p>
              <div class="project-tags">${tagsHtml}</div>
            </div>
            <div class="project-footer">
              <a href="${proj.url}" class="project-jump-link" data-jump-link>
                查看详情
              </a>
              <div class="project-footer-actions">
                <button type="button" class="project-ai-btn" data-ai-project="${proj.id}">
                  ✦ AI 总结
                </button>
                <button type="button" class="project-preview-btn" data-preview-id="${proj.id}">
                  快速预览
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".project-real-thumb").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
  });

  attachGlassPointerEffects(grid);

  grid.querySelectorAll(".project-card").forEach((card) => {
    const id = card.dataset.projectId;
    const proj = B2LIGHT_DATA.projects.find((p) => p.id === id);
    if (!proj) return;

    card.addEventListener("click", (e) => {
      const aiBtn = e.target.closest("[data-ai-project]");
      if (aiBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (window.B2lightAI) window.B2lightAI.summarizeProject(aiBtn.dataset.aiProject);
        return;
      }
      if (e.target.closest("[data-preview-id]")) {
        e.preventDefault();
        openProjectDetailModal(proj);
        return;
      }
      if (e.target.closest("[data-jump-link]")) {
        return; // Let the anchor navigate cleanly to projects/<slug>.html
      }
      if (directJumpMode) {
        window.location.href = proj.url;
      } else {
        openProjectDetailModal(proj);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (directJumpMode) {
          window.location.href = proj.url;
        } else {
          openProjectDetailModal(proj);
        }
      }
    });
  });
}

function renderPapers() {
  const container = document.getElementById("papers-grid");
  container.innerHTML = B2LIGHT_DATA.papers
    .map(
      (paper, i) => `
      <article class="paper-card glass-surface glass-interactive reveal-item" style="--reveal-delay: ${i * 50}ms;">
        <div>
          <div class="project-meta-row" style="margin-bottom: 8px;">
            <span class="project-cat-tag">学术论文</span>
            <span class="project-year">${paper.period}</span>
          </div>
          <h3 class="paper-title">${paper.title}</h3>
          <p class="paper-abstract" style="margin-top: 8px;">${paper.abstract}</p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
          <button type="button" class="project-preview-btn" data-paper-idx="${i}">展开摘要</button>
          ${paper.pdf ? `<a href="${paper.pdf}" target="_blank" rel="noopener noreferrer" class="project-jump-link">打开论文 PDF</a>` : ""}
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-paper-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const paper = B2LIGHT_DATA.papers[Number(btn.dataset.paperIdx)];
      openPaperModal(paper);
    });
  });
  attachGlassPointerEffects(container);
}

function openExperienceModal(key) {
  const exp = B2LIGHT_DATA.experiences[key];
  const dialog = document.getElementById("detail-dialog");
  document.getElementById("detail-dialog-title").textContent = exp.title;
  const actionHtml = exp.url
    ? `<a href="${exp.url}" class="btn-primary-apple">${exp.urlLabel || "查看项目合集"}</a>${exp.secondaryUrl ? `<a href="${exp.secondaryUrl}" class="btn-secondary-glass">${exp.secondaryLabel}</a>` : ""}`
    : `<span class="btn-secondary-glass is-coming-soon">项目详情页整理中</span>`;
  document.getElementById("detail-dialog-body").innerHTML = `
    <p style="margin-top: 0; font-family: var(--font-mono); font-size: 13px; color: var(--text-tertiary);">在职周期：${exp.period}</p>
    <div class="modal-sub-list">
      ${exp.items
        .map(
          (item) => `
        <div class="modal-sub-item">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>`
        )
        .join("")}
    </div>
    <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap;">
      ${actionHtml}
      <button type="button" class="project-ai-btn" id="btn-modal-ai-exp" style="padding: 9px 16px; font-size: 13.5px;">
        ✦ 让 AI 总结这段经历
      </button>
    </div>
  `;
  const aiExpBtn = document.getElementById("btn-modal-ai-exp");
  if (aiExpBtn) {
    aiExpBtn.addEventListener("click", () => {
      closeTopLayerDialog(dialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.summarizeExperience(key);
      }, 120);
    });
  }
  dialog.showModal();
}

function openProjectDetailModal(proj) {
  const dialog = document.getElementById("detail-dialog");
  document.getElementById("detail-dialog-title").textContent = `${proj.title} · 预览`;
  const thumbHtml = proj.thumb
    ? `<img class="project-real-thumb" src="${proj.thumb}" alt="${proj.title}" onload="this.classList.add('is-loaded')" onerror="this.style.display='none'" />`
    : "";

  document.getElementById("detail-dialog-body").innerHTML = `
    <div class="project-media-wrap" style="border-radius: 18px; border: 1px solid var(--glass-border-outer); margin-bottom: 18px;">
      ${renderProjectArtworkSVG(proj)}
      ${thumbHtml}
    </div>
    <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px;">
      <span class="project-cat-tag">${proj.categoryLabel}</span>
      <span class="project-year">${proj.year}</span>
      ${proj.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}
    </div>
    <p style="font-size: 15px; line-height: 1.7; color: var(--text-secondary); margin: 0 0 18px;">${proj.summary}</p>
    <div class="modal-sub-list">
      ${proj.highlights
        .map(
          (h, i) => `
        <div class="modal-sub-item">
          <h4>要点 0${i + 1}</h4>
          <p>${h}</p>
        </div>`
        )
        .join("")}
    </div>
    <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
      <a href="${proj.url}" class="btn-primary-apple">
        打开项目详情页
      </a>
      <button type="button" class="project-ai-btn" id="btn-modal-ai-proj" style="padding: 9px 16px; font-size: 13.5px;">
        ✦ AI 深度解读
      </button>
    </div>
  `;
  const aiProjBtn = document.getElementById("btn-modal-ai-proj");
  if (aiProjBtn) {
    aiProjBtn.addEventListener("click", () => {
      closeTopLayerDialog(dialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.summarizeProject(proj.id);
      }, 120);
    });
  }
  dialog.showModal();
}

function openPaperModal(paper) {
  const dialog = document.getElementById("detail-dialog");
  document.getElementById("detail-dialog-title").textContent = paper.title;
  document.getElementById("detail-dialog-body").innerHTML = `
    <p style="margin-top: 0; font-family: var(--font-mono); font-size: 13px; color: var(--accent-blue);">发表 / 研究时间：${paper.period}</p>
    <div class="modal-sub-item">
      <h4>研究背景与核心方法摘要</h4>
      <p style="font-size: 15px; line-height: 1.75;">${paper.abstract}</p>
    </div>
    <div style="margin-top: 18px; display: flex; gap: 10px; flex-wrap: wrap;">
      ${paper.pdf ? `<a href="${paper.pdf}" target="_blank" rel="noopener noreferrer" class="btn-primary-apple">打开论文 PDF</a>` : ""}
    </div>
  `;
  dialog.showModal();
}

function renderAwardsList(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? B2LIGHT_DATA.awards.filter((item) => item.toLowerCase().includes(q))
    : B2LIGHT_DATA.awards;

  document.getElementById("awards-count-hint").textContent = q
    ? `匹配到 ${filtered.length} 条记录（总计 250 余项奖项与专利）`
    : `共收录 ${filtered.length} 组核心分类荣誉清单（合计 250+ 项获奖与知识产权成果）`;

  document.getElementById("awards-list").innerHTML = filtered.length
    ? filtered.map((item) => `<div class="award-row">${item}</div>`).join("")
    : `<div class="award-row" style="grid-column: 1 / -1;">未找到包含 “${query}” 的荣誉条目，请尝试输入：星火、白玉兰、专利、EI、一等奖。</div>`;
}

function renderCmdResults(query = "") {
  const q = query.trim().toLowerCase();
  const rawQ = query.trim();
  const items = [
    {
      title: "搜狐 · 版权系统与差旅系统经历",
      sub: "2025.04 – 至今 · 采购、权益、差旅与数电票重构",
      aiType: "exp",
      aiKey: "sohu",
      action: () => { openExperienceModal("sohu"); }
    },
    {
      title: "京东 · 23 届 JDS 经历",
      sub: "2022.12 – 2025.04 · 教学平台、营销增长、证书与创作平台",
      aiType: "exp",
      aiKey: "jd",
      action: () => { window.location.href = B2LIGHT_DATA.experiences.jd.url; }
    },
    {
      title: "蔚来 · 实习经历",
      sub: "2021.09 – 2022.11 · 加电 App、能源云、虚拟人与换电大屏",
      aiType: "exp",
      aiKey: "nio",
      action: () => { window.location.href = B2LIGHT_DATA.experiences.nio.url; }
    },
    ...B2LIGHT_DATA.projects.filter((p) => !p.hidden).map((p) => ({
      title: p.title,
      sub: `${p.categoryLabel} · 项目详情`,
      aiType: "proj",
      aiKey: p.id,
      action: () => { window.location.href = p.url; }
    }))
  ];

  const matched = q
    ? items.filter(
        (it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q)
      )
    : items;

  const box = document.getElementById("cmd-results");
  const aiLauncherHtml = rawQ
    ? `
      <div class="cmd-ai-card">
        <button type="button" class="cmd-ai-main-btn" data-cmd-ask-ai>
          <div>
            <div style="font-weight: 700; font-size: 14.5px; color: var(--accent-blue);">✦ 问 B2light AI：“${rawQ.replace(/[<>&"]/g, "")}”</div>
            <div style="font-size: 12px; color: var(--text-tertiary);">智能分析并给出可溯源项目证据卡片 · 按 Enter 直达</div>
          </div>
          <span style="font-size: 12.5px; color: var(--accent-blue); font-weight: 600;">提问 →</span>
        </button>
      </div>
    `
    : `
      <div class="cmd-ai-card">
        <button type="button" class="cmd-ai-main-btn" data-cmd-open-ai>
          <div>
            <div style="font-weight: 700; font-size: 14.5px; color: var(--accent-blue);">✦ 打开 B2light AI 问答助理</div>
            <div style="font-size: 12px; color: var(--text-tertiary);">切换 HR / 业务负责人视角 · 项目总结 · 粘贴 JD 匹配诊断</div>
          </div>
          <span style="font-size: 12.5px; color: var(--accent-blue); font-weight: 600;">打开 →</span>
        </button>
        <div class="cmd-ai-quick-row">
          <button type="button" class="cmd-ai-chip" data-cmd-ai-preset="30 秒总结他的核心优势">30 秒总结核心优势</button>
          <button type="button" class="cmd-ai-chip" data-cmd-ai-jd>粘贴 JD 评估匹配度</button>
        </div>
      </div>
    `;

  box.innerHTML =
    aiLauncherHtml +
    matched
      .map(
        (it, idx) => `
      <div class="cmd-item" style="width: 100%; text-align: left; border: 1px solid var(--glass-border-outer);">
        <button type="button" class="cmd-item-main" data-cmd-idx="${idx}">
          <div style="font-weight: 600; font-size: 14.5px;">${it.title}</div>
          <div style="font-size: 12.5px; color: var(--text-tertiary);">${it.sub}</div>
        </button>
        <div class="cmd-item-actions">
          <button type="button" class="project-ai-btn" data-cmd-ai-idx="${idx}" title="让 AI 总结">✦ AI 总结</button>
          <button type="button" class="cmd-open-link" data-cmd-idx="${idx}">打开</button>
        </div>
      </div>
    `
      )
      .join("");

  const cmdDialog = document.getElementById("cmd-dialog");
  const askBtn = box.querySelector("[data-cmd-ask-ai]");
  if (askBtn) {
    askBtn.addEventListener("click", () => {
      closeTopLayerDialog(cmdDialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.ask(rawQ);
      }, 120);
    });
  }
  const openAiBtn = box.querySelector("[data-cmd-open-ai]");
  if (openAiBtn) {
    openAiBtn.addEventListener("click", () => {
      closeTopLayerDialog(cmdDialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.open();
      }, 120);
    });
  }
  const presetBtn = box.querySelector("[data-cmd-ai-preset]");
  if (presetBtn) {
    presetBtn.addEventListener("click", () => {
      const promptText = presetBtn.dataset.cmdAiPreset;
      closeTopLayerDialog(cmdDialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.ask(promptText, { isPreset: true });
      }, 120);
    });
  }
  const jdBtn = box.querySelector("[data-cmd-ai-jd]");
  if (jdBtn) {
    jdBtn.addEventListener("click", () => {
      closeTopLayerDialog(cmdDialog);
      setTimeout(() => {
        if (window.B2lightAI) window.B2lightAI.open({ persona: "jd" });
      }, 120);
    });
  }

  box.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeTopLayerDialog(cmdDialog);
      matched[Number(btn.dataset.cmdIdx)].action();
    });
  });

  box.querySelectorAll("[data-cmd-ai-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = matched[Number(btn.dataset.cmdAiIdx)];
      closeTopLayerDialog(cmdDialog);
      setTimeout(() => {
        if (!window.B2lightAI) return;
        if (item.aiType === "exp") window.B2lightAI.summarizeExperience(item.aiKey);
        else window.B2lightAI.summarizeProject(item.aiKey);
      }, 120);
    });
  });

  return matched;
}

const safeStorage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* Sandboxed iframe without allow-same-origin: ignore cleanly */
    }
  }
};

function initScrollObservers() {
  // Shrinking floating Liquid Glass nav
  const nav = document.getElementById("apple-glass-nav");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Fail-safe reveal animations: keep anything already in/above viewport visible immediately
  const reveals = Array.from(document.querySelectorAll(".reveal-item"));
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      el.classList.add("is-visible");
    }
  });

  document.documentElement.classList.add("js-ready");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
    );
    reveals.forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Safety sweep so no element can remain hidden in constrained/short containers
  setTimeout(() => {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }, 1200);

  // Active section spy for floating nav links
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

function selectTimelineNode(index) {
  const nodes = document.querySelectorAll(".timeline-node-btn");
  const item = B2LIGHT_DATA.timeline[index];
  if (!item || !nodes.length) return;

  nodes.forEach((n, i) => {
    n.setAttribute("aria-selected", i === index ? "true" : "false");
  });
  document.getElementById("timeline-active-range").textContent = item.range;
  document.getElementById("timeline-detail-copy").innerHTML = item.copy;
  document.getElementById("timeline-detail-kpi").textContent = item.kpi;
  const bar = document.getElementById("timeline-progress-bar");
  if (bar) bar.style.transform = `scaleX(${item.progress})`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Restore theme preference safely (default to dark unless explicitly set to light)
  const savedTheme = safeStorage.get("b2light_theme");
  if (savedTheme === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  // Interactive 4-tile Hero Metrics (scroll to section or open awards dialog)
  document.querySelectorAll(".metric-glass-tile[data-metric-action]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const act = tile.dataset.metricAction;
      if (act === "awards") {
        const dlg = document.getElementById("awards-dialog");
        if (dlg) dlg.showModal();
      } else {
        const target = document.getElementById(act);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Render content first before enabling reveal class
  selectTimelineNode(4);
  document.querySelectorAll(".timeline-node-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectTimelineNode(Number(btn.dataset.tlIdx));
    });
  });

  // Sync visible project counts on segmented tabs
  const visibleAll = B2LIGHT_DATA.projects.filter((p) => !p.hidden);
  const countMap = {
    software: visibleAll.filter((p) => p.category === "software").length,
    hardware: visibleAll.filter((p) => p.category === "hardware").length,
    visual: visibleAll.filter((p) => p.category === "visual").length,
    all: visibleAll.length
  };
  const segLabels = {
    "seg-software": `核心产品 (${countMap.software})`,
    "seg-hardware": `智能硬件与工业设计 (${countMap.hardware})`,
    "seg-visual": `视觉与插画 (${countMap.visual})`,
    "seg-all": `全部作品 (${countMap.all})`
  };
  Object.keys(segLabels).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = segLabels[id];
  });

  renderProjects("software");
  renderPapers();
  renderAwardsList();
  renderCmdResults();
  attachGlassPointerEffects(document);
  initScrollObservers();
  requestAnimationFrame(updateSegmentedIndicator);
  window.addEventListener("resize", updateSegmentedIndicator);

  // Segmented control filtering
  const segBtns = document.querySelectorAll(".segment-btn");
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      segBtns.forEach((b) => b.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.dataset.filter;
      updateSegmentedIndicator();
      renderProjects(currentFilter);
    });
  });

  // Theme toggle
  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      safeStorage.set("b2light_theme", "light");
      showToast("已切换至浅色银白液态玻璃主题");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      safeStorage.set("b2light_theme", "dark");
      showToast("已切换至深空钛金属液态玻璃主题");
    }
  });

  // Modals & Dialogs
  const detailDialog = document.getElementById("detail-dialog");
  const awardsDialog = document.getElementById("awards-dialog");
  const cmdDialog = document.getElementById("cmd-dialog");

  [detailDialog, awardsDialog, cmdDialog].forEach(wireDialogAccessibility);

  const sohuBtn = document.getElementById("btn-sohu-modal");
  if (sohuBtn) sohuBtn.addEventListener("click", () => openExperienceModal("sohu"));
  document.getElementById("btn-jd-modal").addEventListener("click", () => openExperienceModal("jd"));
  document.getElementById("btn-nio-modal").addEventListener("click", () => openExperienceModal("nio"));
  document.getElementById("btn-open-awards").addEventListener("click", () => awardsDialog.showModal());

  document.getElementById("btn-close-detail").addEventListener("click", () => closeTopLayerDialog(detailDialog));
  document.getElementById("btn-close-awards").addEventListener("click", () => closeTopLayerDialog(awardsDialog));
  document.getElementById("btn-close-cmd").addEventListener("click", () => closeTopLayerDialog(cmdDialog));

  // Awards live search
  document.getElementById("awards-search-input").addEventListener("input", (e) => {
    renderAwardsList(e.target.value);
  });

  // Cross-OS shortcut hint (⌘K on Mac/iOS, Ctrl K on Windows/Linux)
  const platformStr = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "";
  const isAppleOS = /mac|iphone|ipad|ipod/i.test(platformStr);
  const kbdLabel = isAppleOS ? "⌘K" : "Ctrl K";
  const kbdHintEl = document.getElementById("kbd-shortcut-hint");
  if (kbdHintEl) kbdHintEl.textContent = kbdLabel;
  const cmdDialogKbd = document.getElementById("cmd-dialog-kbd");
  if (cmdDialogKbd) cmdDialogKbd.textContent = kbdLabel;

  // Smooth fade-in reveal for Hero 3D portrait
  const heroPortraitImg = document.getElementById("hero-portrait-img");
  if (heroPortraitImg) {
    const markPortraitLoaded = () => {
      heroPortraitImg.classList.add("is-loaded");
    };
    if (heroPortraitImg.complete && heroPortraitImg.naturalWidth > 0) {
      markPortraitLoaded();
    } else {
      heroPortraitImg.addEventListener("load", markPortraitLoaded, { once: true });
      heroPortraitImg.addEventListener("error", markPortraitLoaded, { once: true });
      setTimeout(markPortraitLoaded, 1500);
    }
  }

  // Lightweight rAF-throttled 3D parallax tilt for Hero 3D portrait
  const heroCard = document.getElementById("hero");
  const heroTilt = document.getElementById("hero-visual-tilt");
  const canTilt =
    heroCard &&
    heroTilt &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canTilt) {
    let heroRect = null;
    let pendingRaf = 0;
    let latestClientX = 0;
    let latestClientY = 0;

    const refreshHeroRect = () => {
      heroRect = heroCard.getBoundingClientRect();
    };

    const applyTiltFrame = () => {
      pendingRaf = 0;
      if (!heroRect || heroRect.width <= 0 || heroRect.height <= 0) return;
      const nx = ((latestClientX - heroRect.left) / heroRect.width - 0.5) * 2;
      const ny = ((latestClientY - heroRect.top) / heroRect.height - 0.5) * 2;
      const rotX = (-ny * 4.5).toFixed(2);
      const rotY = (nx * 5.5).toFixed(2);
      const tx = (nx * 6).toFixed(2);
      const ty = (ny * 4).toFixed(2);
      heroTilt.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${tx}px, ${ty}px, 0)`;
    };

    heroCard.addEventListener("pointerenter", refreshHeroRect);
    window.addEventListener("resize", () => { heroRect = null; }, { passive: true });
    window.addEventListener("scroll", () => { heroRect = null; }, { passive: true });

    heroCard.addEventListener("pointermove", (e) => {
      if (!heroRect) refreshHeroRect();
      latestClientX = e.clientX;
      latestClientY = e.clientY;
      heroTilt.classList.add("is-tilting");
      if (!pendingRaf) {
        pendingRaf = requestAnimationFrame(applyTiltFrame);
      }
    });

    heroCard.addEventListener("pointerleave", () => {
      if (pendingRaf) {
        cancelAnimationFrame(pendingRaf);
        pendingRaf = 0;
      }
      heroTilt.classList.remove("is-tilting");
      heroTilt.style.transform = "";
    });
  }

  // Command palette ⌘K
  const openCmd = () => {
    renderCmdResults("");
    const cmdInput = document.getElementById("cmd-search-input");
    cmdInput.value = "";
    cmdDialog.showModal();
    requestAnimationFrame(() => cmdInput.focus());
  };
  document.getElementById("btn-cmd-k").addEventListener("click", openCmd);
  document.getElementById("cmd-search-input").addEventListener("input", (e) => {
    renderCmdResults(e.target.value);
  });
  document.getElementById("cmd-search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = e.target.value.trim();
      if (!val) return;
      const matched = renderCmdResults(val);
      if (e.shiftKey || matched.length === 0 || val.length >= 10) {
        e.preventDefault();
        closeTopLayerDialog(cmdDialog);
        setTimeout(() => {
          if (window.B2lightAI) window.B2lightAI.ask(val);
        }, 120);
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog.open) closeTopLayerDialog(cmdDialog);
      else openCmd();
    }
  });

  // One-click Contact Copy
  document.getElementById("btn-copy-email").addEventListener("click", () => copyText("15227288708@163.com", "邮箱"));
  document.getElementById("btn-copy-wechat").addEventListener("click", () => copyText("b2light", "微信号"));

  // Safe Tool-Calling Bridge for B2light AI (Function Calling + Adaptive Portfolio)
  const applyFilter = (cat) => {
    const valid = ["software", "hardware", "visual", "all"].includes(cat) ? cat : "all";
    currentFilter = valid;
    segBtns.forEach((b) => b.setAttribute("aria-selected", b.dataset.filter === valid ? "true" : "false"));
    updateSegmentedIndicator();
    renderProjects(valid);
  };

  window.B2lightSiteActions = {
    setTheme(mode) {
      if (mode === "light") {
        document.documentElement.removeAttribute("data-theme");
        safeStorage.set("b2light_theme", "light");
        showToast("✦ AI 已为您切换至浅色银白主题");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        safeStorage.set("b2light_theme", "dark");
        showToast("✦ AI 已为您切换至深空钛金属主题");
      }
      return true;
    },
    filterProjects(cat) {
      applyFilter(cat);
      showToast(`✦ AI 已为您筛选「${cat === "all" ? "全部作品" : cat === "hardware" ? "智能硬件与工业设计" : cat === "visual" ? "视觉与展板" : "核心产品"}」`);
      return true;
    },
    scrollToSection(secId) {
      const target = document.getElementById(secId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    },
    openExperience(key) {
      if (B2LIGHT_DATA.experiences[key]) {
        openExperienceModal(key);
        return true;
      }
      return false;
    },
    openPaper(idx) {
      const paper = B2LIGHT_DATA.papers[Number(idx) || 0];
      if (paper) {
        openPaperModal(paper);
        return true;
      }
      return false;
    },
    openAwards(query = "") {
      const input = document.getElementById("awards-search-input");
      if (input) input.value = query || "";
      renderAwardsList(query || "");
      awardsDialog.showModal();
      return true;
    },
    applyAdaptiveRoute(plan) {
      if (!plan || !Array.isArray(plan.recommendedHomeIds) || !plan.recommendedHomeIds.length) return false;
      activeAdaptiveRoute = plan;
      saveAdaptiveRoute(plan);
      applyFilter("all");
      const sec = document.getElementById("projects");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`✦ 已按「${plan.roleLabel || "目标岗位"}」为您高亮并排序作品集`);
      return true;
    },
    clearAdaptiveRoute() {
      activeAdaptiveRoute = null;
      saveAdaptiveRoute(null);
      applyFilter("software");
      showToast("已恢复默认作品集视图");
      return true;
    }
  };

  // Restore adaptive route if navigated from a sub-page (e.g. "Apply to Homepage")
  const savedRoute = readSavedAdaptiveRoute();
  if (savedRoute && Array.isArray(savedRoute.recommendedHomeIds) && savedRoute.recommendedHomeIds.length) {
    activeAdaptiveRoute = savedRoute;
    applyFilter("all");
    if (window.location.hash === "#projects") {
      setTimeout(() => {
        const sec = document.getElementById("projects");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 260);
    }
  }
});

/* ==========================================================================
   B2light AI — 全站知识档案（覆盖全部 35 个作品页 + 4 篇论文）& 本地智能引擎
   挂载：window.B2LIGHT_AI_KB / window.B2LIGHT_AI_ENGINE
   隐私原则：仅收录作品集网站公开信息（邮箱 / 微信），不包含私人手机号。
   ========================================================================== */

(function () {
  "use strict";

  var PROFILE = {
    brand: "B2light",
    name: "贲亮亮",
    title: "产品经理 · ToB 复杂系统重构 / AI Agent 应用 / ToC 商业化增长",
    experienceYears: "4 年大厂产研",
    location: "北京市",
    email: "15227288708@163.com",
    wechat: "b2light",
    website: "www.b2light.top",
    highlightTag: "搜狐年度优秀员工 · 京东 23 届 JDS · 蔚来实习",
    summary:
      "4 年大厂产研实战，现任搜狐产品经理（年度优秀员工），曾任京东（23 届 JDS）与蔚来（实习）产品经理。华东理工大学工业设计工程硕士（3/68，上海市优秀毕业生），横跨企业级核心系统重构（版权/差旅）、0→1 知识付费商业化增长，以及 RAG、Function Calling、Multi-Agent、NL2BI 与 AIGC 等 AI 应用落地。",
    education: [
      {
        school: "华东理工大学",
        tier: "211 / 双一流",
        degree: "工业设计工程（机械）· 工学硕士",
        period: "2020.09 – 2023.01",
        rank: "专业排名 3 / 68（前 5%）",
        honors: "上海市优秀毕业生、一等奖学金、优秀学生",
        focus: "用户研究、交互设计、感性工学、大数据需求预测"
      },
      {
        school: "河北工业大学",
        tier: "211 / 双一流",
        degree: "工业设计 · 工学学士",
        period: "2016.09 – 2020.06",
        rank: "专业排名 6 / 51（前 12%）",
        honors: "三好学生、英语六级（CET-6）、计算机二级",
        focus: "产品系统设计、用户研究、设计心理学、服务设计、人机工程学"
      }
    ],
    publicationsAndHonors: {
      papersSummary: "EI 国际会议论文 2 篇、北大核心论文 2 篇",
      books: ["《大模型时代的人工智能基础与实践》", "《地狼 AGV 智能生产管理》"],
      patents: "累计申请/拥有 13 项知识产权（实用新型专利 4 项、外观设计专利 7 项、软件著作权 2 项）",
      awardsCount: "国内外设计竞赛奖项 250+ 项",
      topAwards: [
        "美国星火国际设计大奖金奖 ×2",
        "2020 上海“白玉兰杯”一等奖",
        "第六届“汇创青春”上海一等奖 ×2",
        "华灿奖一等奖 ×5",
        "中国好创意国赛一等奖 ×2",
        "装备中国高端装备创新设计大赛银奖 ×2",
        "作品参展北京/广州车展、上海设计双年展、河北国际工业设计周"
      ]
    }
  };

  var CAPABILITIES = [
    {
      name: "复杂 B 端重构与架构治理",
      score: 95,
      evidence: "版权 218→89 菜单（7s→2s）/ 差旅运维 -80% / RBAC 多租户"
    },
    {
      name: "AI Agent 与大模型产品落地",
      score: 93,
      evidence: "「狐务员」双轨 RAG + 子 Agent / 行程规划 / NL2BI / AI 考试"
    },
    {
      name: "工业设计与多端 UI/UX 表达",
      score: 95,
      evidence: "牵头搜狐 ERP-Design 规范官网 & Skill / 京东 115 项规范 / 250+ 设计奖"
    },
    {
      name: "跨部门统筹与全周期交付",
      score: 94,
      evidence: "搜狐年度优秀员工 / 9 个重点项目 / 200+ 项体验与稳定性优化"
    },
    {
      name: "商业化增长与数据驱动",
      score: 91,
      evidence: "京东自营月销 +56% / 购买转化 +32% / AB 测试与 Kano·QFD"
    }
  ];

  var EXPERIENCES = {
    sohu: {
      key: "sohu",
      company: "搜狐",
      role: "产品经理（版权系统 & 差旅系统）· 年度优秀员工",
      period: "2025.04 – 至今",
      summary:
        "统筹集团差旅与视频版权两大核心业务线 9 个重点项目全生命周期，联动研发、法务、财务及员工服务中心（ES）持续落地 200+ 项体验与稳定性优化，因综合交付突出获评搜狐年度优秀员工。",
      highlights: [
        "差旅 AI Agent 矩阵全量落地：从 0 到 1 建成「狐务员」（静态制度 RAG + 登录态职级动态规则 + 权限隔离单据查询），作为子 Agent 接入公司主 Agent；同步上线员工端 AI 智能行程规划（联动一键提单）和管理端 AI 差旅数据看板 / NL2BI 问答。达成首字响应 ≤ 3s、强规则政策准确率 ≥ 90%、一次解决率 ≥ 70%，目标压降 ES 重复咨询 ≥ 30%。",
        "企业差旅重构与数电票合规：面向集团、媒体、视频三大板块（年均 4,360 单、2,030 万+ 商旅成本），合并国内外入口自动路由，支持 PR 后补与无预算非阻塞提交，落地数电票批量上传自动验真；日常运维减少 80%，ES 月结录票提效 80%+，ES 整体提效 40%。",
        "视频版权系统重构与风控治理：2025.04 接手主导 16 年老系统二、三期改造，统一 6 大主营剧集入采购中心，精简菜单 218→89，核心页面 7s→2s（提速 70%），录入提效 30%+（年省 80 人天）；分端权益合规校验年规避潜在诉讼损失 50 万+，完成调增调减与自制剧解耦。",
        "牵头搜狐 ERP-Design 设计规范官网与 ERP Design Skill：覆盖「统一体验、高效协同、简洁专业、智能提效」四层体系，沉淀 Blue-6 #145CFF / 深色 Blue-5 #4080FF 10 阶色板、T0–T8 字阶、Radius 0–8、S1–S4 阴影、4px 栅格、6 类双模组件、312 枚通用图标、「狐务员」四大陪伴 IP 与 fe-erp-design-1.0.3 Skill 工程化包（规划 2027 升级 Skill 2.0）。"
      ],
      relatedSlugs: ["sohu-travel", "sohu-copyright"],
      interviewQuestions: [
        "「狐务员」双轨 RAG 如何防止大模型在差标政策上产生幻觉？",
        "牵头建设搜狐 ERP-Design 设计规范官网与 ERP Design Skill 时，如何兼顾设计一致性与 AI 代码生成？",
        "差旅重构中，为什么允许无预算非阻塞提交和 PR 后补？"
      ]
    },
    jd: {
      key: "jd",
      company: "京东（京东物流科技）",
      role: "产品经理 · 23 届 JDS",
      period: "2022.12 – 2025.04",
      summary:
        "主导知识付费与数字化教学产品线 0→1 产研规划及商业化增长，累计完成 5 个系统 0→1 上线、80+ 核心功能需求、200+ 项体验优化，参编《大模型时代的人工智能基础与实践》《地狼 AGV 智能生产管理》两部教材。",
      highlights: [
        "AI 教学矩阵落地：推动京东大模型集成管理端，上线课程文案与智能封面 AIGC；落地 AI 考试（按大纲智能组卷、主观题 AI 辅助批阅与薄弱项诊断）及基于课程知识库的评论区 AI 自动问答，AI 助手使用率达 75%。",
        "核心教学与 RBAC 多租户：0→1 建设 PC/小程序跨设备续学、三方 ISV 高并发直播与回放（支持直播卖货）、个性化学习日历及 RBAC 多租户权限；直播使用率 75%、学习日历 62%。",
        "商业化增长与双支付闭环：打通微信直连与网银在线双支付，上线会员、拼团/秒杀/折扣、二级分销与移动工作台；通过漏斗归因与 AB 测试，自营租户月增注册 +22%、月销售额 +56%、购买转化率 +32%、分销转化率 +10%。",
        "生态与规范基建：上线电子证书批量签发与扫码验真、创作平台「任务广场」，制定 115 项多端 UI/UX 规范，输出 257 张 VI 图与 82 个 3D 产业学院模型。"
      ],
      relatedSlugs: ["jd", "jingyi-academy", "jd-certificate", "jd-course-creator", "jd-uiux"],
      interviewQuestions: [
        "京东鲸益学堂的购买转化率提升 32%，最关键的归因与实验动作是什么？",
        "双支付（微信直连 + 网银在线）在企业记账合规上怎么协同？",
        "AI 考试的主观题批阅和评论区自动问答如何控质？"
      ]
    },
    nio: {
      key: "nio",
      company: "蔚来（NIO Power）",
      role: "产品经理（实习 · User & Services）",
      period: "2021.09 – 2022.11",
      summary:
        "参与充换电 C 端（含海外版）体验规划、B 端能源云五大平台 UX 重构、加电 2D/3D 虚拟人、换电站主驾侧交互大屏及万人级道路服务专员飞书生态搭建。",
      highlights: [
        "加电 App 智能补能：负责补能地图、上滑资源卡、近场 3D 导航资源路书（解决「最后 100 米找桩」）、补能旅程与动态最优路径规划；资源展示准确率 95%+、筛选效率 +32%、找站成功率 +25%。",
        "B 端能源云与软硬一体：参与物联、数据、算法、能量全生命周期及仿真决策平台 UX 重构；推进 2D/3D 加电虚拟人及换电站主驾侧交互大屏（状态可视、异常安抚与语音引导）。",
        "专员飞书生态：0→1 参与搭建万人级道路服务专员飞书社区与 PowerGO 工作台，打通 ESP 排班、打卡与审批闭环。"
      ],
      relatedSlugs: ["nio", "nio-c-end", "nio-b-end", "nio-swap-screen", "nio-virtual-human", "nio-road-community"],
      interviewQuestions: [
        "近场 3D 导航资源路书是怎么验证能解决「最后 100 米找桩」痛点的？",
        "换电站主驾侧大屏的异常安抚交互有哪些关键设计原则？",
        "这段车企补能实习对你后来做 B 端系统和 AI 产品有什么帮助？"
      ]
    }
  };

  // 全部 35 个作品 HTML 页面结构化档案（href 统一相对于站点根目录）
  var PROJECTS = {
    "sohu-travel": {
      slug: "sohu-travel",
      title: "搜狐差旅系统 · 重构与 AI 矩阵",
      company: "搜狐",
      period: "2025.04 – 至今",
      role: "核心 Owner · PC / 狐小e / AI Agent",
      category: "企业级重构 / AI Agent",
      summary:
        "覆盖集团、媒体、视频三大板块（日常/国际/高管/项目四类差旅），全量上线「狐务员」双轨政策与单据问答（接入集团主 Agent）、AI 智能行程规划一键提单、管理端 NL2BI 看板，以及入口合并、PR 后补与数电票自动验真。",
      challenge:
        "年均 4,360 单、2,030 万+ 商旅成本的存量系统存在国内外入口割裂、预算未返回阻塞提单、数电票合规冲击以及制度/订单分散引发的 ES 高频重复咨询。",
      solution:
        "① 建成「静态制度 RAG + 登录态职级动态规则」双轨引擎「狐务员」，通过权限隔离接口直查本人单据并接入集团主 Agent；② 同步上线员工端 AI 智能行程规划（联动一键提单）与管理端 NL2BI 数据看板；③ 合并国内外入口自动路由，支持 PR 单后补与无预算非阻塞提交，落地数电票批量上传自动验真及宝库防丢单、租车 2.0 闭环。",
      metrics: [
        "日常差旅运维减少 80%",
        "ES 月结录票提效 80%+",
        "员工服务中心提效 40%",
        "AI 首字响应 ≤ 3s · 强规则准确率 ≥ 90%",
        "一次会话解决率 ≥ 70% · 目标压降重复咨询 ≥ 30%"
      ],
      skills: ["RAG", "Function Calling", "Multi-Agent", "NL2BI", "ERP/数电票合规", "评测与防幻觉"],
      interviewQuestions: [
        "「狐务员」如何区分静态制度问答与动态职级规则？",
        "每周百条人工抽样评测集是如何设计的？",
        "为什么将差旅助手做成子 Agent 接入公司主 Agent？"
      ],
      relatedSlugs: ["sohu-copyright", "jingyi-academy"],
      href: "projects/sohu-travel.html"
    },
    "sohu-copyright": {
      slug: "sohu-copyright",
      title: "搜狐视频版权系统 · 三期重构",
      company: "搜狐",
      period: "2025.04 – 至今",
      role: "核心 Owner · 三期跨年度交付",
      category: "企业级核心系统重构",
      summary:
        "2025.04 接手主导沿用 16 年的老旧 Java 版权系统二、三期重构：菜单 218→89，采购/合同/付款回归专业系统，核心页面提速 70%，分端权益风控年避潜在诉讼损失 50 万+。",
      challenge:
        "老系统承载 6 大版权业务类型与 218 个子菜单，页面平均响应 7s 卡顿严重；供应商在多系统重复建档录入；分端权益入口分散在 3 处，极易触发超期或重叠版权诉讼风险。",
      solution:
        "① 将全剧库、付费分成、保底分成统一纳入采购中心，精简 129 个冗余菜单（218→89）并推动前后端分离与去 O 底座准备；② 3 处上下线入口合一，支持 PC/PAD/Mobile/OTT/IPTV 分端权益自主管理、前7后15超期附件及 KIS ID 跨类型重叠校验；③ 完成剧集级调增调减与自制剧 7 节点串联解耦。",
      metrics: [
        "子菜单 218 → 89（下线 129 项）",
        "核心页面 7s → 2s（提速 70%）",
        "录入提效 30%+（年省约 80 人天）",
        "运维减少 15%–50%",
        "年规避潜在诉讼损失 50 万元+"
      ],
      skills: ["老系统重构", "领域建模", "风控合规", "跨部门推进", "去 O 架构治理"],
      interviewQuestions: [
        "如何在不影响线上业务播出的前提下完成 16 年老系统瘦身？",
        "剧集级调增调减是如何保证采购、合同、付款、资产、版权五链路一致的？",
        "版权重构与差旅重构在产品方法论上有哪些共性和差异？"
      ],
      relatedSlugs: ["sohu-travel", "requirements-archive"],
      href: "projects/sohu-copyright.html"
    },
    "jingyi-academy": {
      slug: "jingyi-academy",
      title: "鲸益学堂 · 数字化教学平台",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "0→1 主导产品经理 · 小程序 / H5 / PC",
      category: "SaaS 平台 / 商业化 / AI 教育",
      summary:
        "从 0 到 1 打造 ToB/ToC 多租户数字化教学与知识付费平台，串联课程学习、直播考试、黄金付费转化、二级分销与京东大模型 AI 教学矩阵。",
      challenge:
        "高校、政企与产业技能认证客户同时需要多租户独立交付与 C 端社交裂变变现，且传统教研制作、出题批阅与课后答疑人力成本高。",
      solution:
        "① 接入京东大模型落地课程文案与智能封面 AIGC、AI 考试智能组卷/主观题辅助批阅与薄弱项诊断、以及课程评论区 AI 自动问答；② 搭建 PC/小程序跨设备续学、高并发直播卖货、学习日历与 RBAC 多租户权限；③ 打通微信直连+网银在线双支付及会员/拼团/秒杀/二级分销闭环。",
      metrics: [
        "AI 智能助手使用率 75%",
        "直播使用率 75% · 学习日历 62%",
        "自营月均新增注册 +22%",
        "月销售额 +56% · 购买转化率 +32%",
        "分销转化率 +10%"
      ],
      skills: ["0→1 平台规划", "RBAC 多租户", "商业化增长", "双支付合规", "AIGC / AI 测评", "AB 测试"],
      interviewQuestions: [
        "ToB 多租户与 ToC 商业化增长在同一个产品里如何平衡优先级？",
        "通过 AB 测试推动购买转化率 +32% 的具体实验有哪些？",
        "AI 评论区答疑遇到知识库未覆盖的问题怎么兜底？"
      ],
      relatedSlugs: ["jd", "jd-certificate", "jd-course-creator", "jd-online-edu"],
      href: "projects/jingyi-academy.html"
    },
    "swap-station": {
      slug: "swap-station",
      title: "共享换电站体验设计（硕士重点课题）",
      company: "华东理工 × 蔚来实操验证",
      period: "2022",
      role: "课题负责 / 交互与研究",
      category: "软硬一体 / 数据驱动研究",
      summary:
        "结合在线评论 LDA 情感挖掘、Kano 模型、QFD 与情境化 FBS 模型的软硬件一体化换电体验设计，覆盖站端交互动画、移动 App 预约换电与大屏安抚反馈（40 张推演详图）。",
      challenge:
        "新能源车主在排队、进站、换电中与异常时刻存在显隐性焦虑，传统问卷难以捕获长尾真实场景痛点。",
      solution:
        "爬取并挖掘线上真实评论提取显隐性需求，用 Kano 确定权重、QFD 转化功能要素、情境化 FBS 建构软硬件协同策略，落地站端大屏与 App 联动方案。",
      metrics: [
        "沉淀 40 张完整推演详图与演示视频",
        "形成硕士学位论文研究产出",
        "直接支撑换电站人机交互落地验证"
      ],
      skills: ["LDA 文本挖掘", "Kano / QFD", "情境化 FBS", "软硬一体交互", "用户研究"],
      interviewQuestions: [
        "在线评论挖掘出来的需求与传统用户访谈结果有哪些差异？",
        "Kano 和 QFD 在实际排期中如何转化为产品优先级？",
        "换电异常时刻的安抚交互应该优先传达哪些信息？"
      ],
      relatedSlugs: ["nio-swap-screen", "nio-c-end"],
      href: "projects/swap-station.html"
    },
    "vertical-farm": {
      slug: "vertical-farm",
      title: "垂直农场管理系统（概念）",
      company: "学术 / 概念项目",
      period: "2021",
      role: "产品规划与 UI/UX 设计",
      category: "B 端 IoT 管理系统",
      summary:
        "面向都市集约化立体农业的物联网中控台 SaaS 后台，覆盖层架式光温湿监控、自动水肥灌溉排程与异常预警。",
      challenge:
        "大型立体农场环境参数维度多、空间层级复杂，巡检人员认知负荷高且难以及时定位异常层架。",
      solution:
        "结合 Kano & TRIZ 方法设计空间拓扑可视化视图，串联环境监控、农艺排产看板与自动农机联动监控。",
      metrics: ["完整输出 23 页高保真 B 端系统详图", "验证 IoT 多维数据分层可视化方法"],
      skills: ["IoT 数据可视化", "B 端后台设计", "Kano / TRIZ", "信息架构"],
      interviewQuestions: [
        "面对高密度 IoT 传感器指标，你如何控制仪表盘的信息噪声？",
        "异常预警的分级机制你是怎么设计的？"
      ],
      relatedSlugs: ["concept-tractor-v2", "concept-tractor", "nio-b-end"],
      href: "projects/vertical-farm.html"
    },
    "lvji-app": {
      slug: "lvji-app",
      title: "旅计 APP（概念）",
      company: "个人概念项目",
      period: "2021",
      role: "产品与交互动效设计",
      category: "ToC 移动应用",
      summary:
        "融合智能行程编排、同行协作记账与沿途情绪手帐的轻量化旅行规划移动应用，一键生成杂志风时间线游记并配套微交互动效。",
      challenge:
        "年轻群体自由行时行程讨论分散、多人AA记账琐碎、归来后难以快速整理高质量游记。",
      solution:
        "通过时间轴卡片拖拽与地图路径双向联动降低排程摩擦，配套情绪曲线旅程与 ProtoPie/AE 转场动效。",
      metrics: ["输出 14 页完整产品与动效方案", "含可演示交互微动效视频"],
      skills: ["ToC 体验设计", "行程规划", "ProtoPie / AE 动效", "情绪旅程图"],
      interviewQuestions: [
        "对比现有旅行 App，旅计的核心差异化心智是什么？",
        "如果加入大模型能力，行程规划模块你会怎么重构？"
      ],
      relatedSlugs: ["sohu-travel", "xinjing-app", "other-works"],
      href: "projects/lvji-app.html"
    },
    "xinjing-app": {
      slug: "xinjing-app",
      title: "心净 APP（概念）",
      company: "个人概念项目",
      period: "2021",
      role: "UI/UX 全案设计",
      category: "健康心理 / 情感化体验",
      summary:
        "聚焦都市高压人群呼吸节律引导、正念冥想与情绪日记追踪的心理健康产品，追求宁静克制的低焦虑视觉呼吸感。",
      challenge:
        "高压用户在焦虑状态下对文字指令和复杂表单耐受度极低，首次进入流失率高。",
      solution:
        "用动态呼吸引导韵律图形替代繁琐说明，构建情绪日历与场景化正念白噪音推荐机制。",
      metrics: ["输出 12 页 UI/UX 全案详图", "完整情感化视觉与交互体系"],
      skills: ["情感化设计", "视觉语言构建", "ToC 移动应用", "场景推荐"],
      interviewQuestions: [
        "低焦虑视觉系统在色彩、动效节奏和文案上做了哪些克制？",
        "心理健康产品如何平衡高频留存与不过度打扰用户？"
      ],
      relatedSlugs: ["lvji-app", "nio-virtual-human"],
      href: "projects/xinjing-app.html"
    },
    "concept-tractor-v2": {
      slug: "concept-tractor-v2",
      title: "V-TRUCK 垂直农场多用概念拖拉机（2026 红点重塑版）",
      company: "2026 概念重塑旗舰",
      period: "2026",
      role: "工业造型重塑 / 机械架构 / 交互式作品集",
      category: "高端装备 / 智能硬件",
      summary:
        "在 2020 装备中国银奖原稿理念基础上彻底重塑整车与建筑级亲生物垂直农场：采用温润石膏白 × 喷砂石墨黑 × 316L 不锈钢 × 3% 信号橙克制红点 CMF，升级前置 4 层 CNC 伸缩收割门架、四轮独立 90° 全向悬架、后置 U 型无人冷链脱挂舱与 Apple 官网式滚动叙事详情页。",
      challenge:
        "2020 初版概念在整车体量比例、工程落地细节与垂直农场空间表达上偏概念化，需要升级至红点至尊奖（Red Dot: Best of the Best）级真机实拍水准与纯正工业设计叙事。",
      solution:
        "彻底摒弃液化玻璃，打造瑞士网格 × Apple 官网级固定视口滚动切换体验，串联 6 张 2K 中画幅实拍套图、动态 SVG 机械解剖准星与四轮全向运动学交互仿真。",
      metrics: ["4 层 316L 同步收割/点播门架", "90° 四轮独立全向（2.2m 窄道零半径自转）", "3 分钟前置模态快换 · 气雾节水 95%"],
      skills: ["红点级工业设计", "模块化装备架构", "CMF 体系", "Apple 滚动叙事", "交互式作品集"],
      interviewQuestions: [
        "为什么重塑版将原版的暴露式麦克纳姆轮升级为四轮独立 90° 全向转向电驱悬架？",
        "如何通过前后双快换接口解决垂直农业重资产设备利用率低的问题？"
      ],
      relatedSlugs: ["concept-tractor", "vertical-farm", "blade-harvester-v2"],
      href: "projects/concept-tractor-v2.html"
    },
    "concept-tractor": {
      slug: "concept-tractor",
      title: "多用型概念拖拉机",
      company: "华东理工硕士课题 / 专利",
      period: "2022",
      role: "工业设计 / 服务模式研究",
      category: "智能硬件 / 工业设计",
      summary:
        "基于小农户共享农机服务模式（SET/SWOT/MDM 分析）打造的模块化无人电动农机，兼容耕作、播种与轻载运输，对应核心论文与专利。",
      challenge:
        "小农户购置大型农机成本高、利用率低，丘陵复杂地块缺乏一机多用的轻简型装备。",
      solution:
        "设计无人驾驶线控通用底盘与快换农具接口，并配套“低价试运营+村委会合作”的农机共享服务闭环。",
      metrics: ["20 页完整设计与研究详图", "对应核心论文与相关知识产权成果"],
      skills: ["服务设计", "SET/SWOT/MDM", "模块化硬件", "Rhino / 3D 建模"],
      interviewQuestions: [
        "共享农机服务模式如何解决农忙期资源冲突问题？",
        "硬件设计中的模块化思维如何迁移到 B 端软件架构？"
      ],
      relatedSlugs: ["blade-harvester", "sphinx-tractor", "vertical-farm"],
      href: "projects/concept-tractor.html"
    },
    "blade-harvester-v2": {
      slug: "blade-harvester-v2",
      title: "刀锋者 BLADE X1 联合收割机",
      company: "高端智能农机旗舰",
      period: "2026",
      role: "工业造型 / 智能座舱 HMI / 产品定义",
      category: "高端装备 / 智能硬件",
      summary:
        "面向大型平原与丘陵复合产区打造的新一代全地形模块化智能联合收割机：采用曜石金属黑 × 拉丝香槟金 F-117 隐身折面语言，整合全季模块化快换牵引、双转子秸秆微切还田、驾驶舱顶置低剖面巡检无人机库、固态激光雷达仿形割台、UWB 协同卸粮、±18° 坡地电液自调平底盘与 AEGIS-X 混合人机智能座舱。",
      challenge:
        "面向丘陵山地机械化断层、大型农机重资产季节性闲置、秸秆焚烧污染以及高颠簸粉尘环境下的 14 小时人机疲劳痛点。",
      solution:
        "以曜石黑金隐身折面造型搭配五大核心系统创新，并提出面向重型农机的“扶手触觉盲操 × 零低头 AR-HUD × A 柱电子外后视镜”混合座舱架构。",
      metrics: ["9.2m 激光雷达仿形割台（损失率 ≤1.1%）", "±18° 坡地动态自调平", "全季服役 55→210+ 天"],
      skills: ["高端装备工业设计", "智能座舱 HMI", "人机工程学", "CMF 体系", "交互式作品集"],
      interviewQuestions: [
        "为什么重塑版智能座舱推翻了旧版“无按钮全触屏”的设计？",
        "如何通过模块化快换平台解决大型收割机重资产季节性闲置的 ROI 问题？"
      ],
      relatedSlugs: ["blade-harvester", "concept-tractor", "sphinx-tractor"],
      href: "projects/blade-harvester-v2.html"
    },
    "blade-harvester": {
      slug: "blade-harvester",
      title: "刀锋者多用联合收割机",
      company: "获奖工业设计",
      period: "2022",
      role: "工业造型与人机设计",
      category: "高端装备 / 工业设计",
      summary:
        "面向大型平原农业场景的高效联合收割机设计，强化空气动力学曲面语言与全景视野人机驾驶舱，曾获装备中国银奖并参展工业设计周。",
      challenge:
        "大型收割机在长时间高强度作业中存在视野盲区、检修不便与外观笨重缺乏辨识度问题。",
      solution:
        "基于流体动力线条优化整机比例，重构全景驾驶舱视野与模块化开启检修舱结构。",
      metrics: ["获装备中国高端装备创新设计大赛银奖", "参展河北国际工业设计周 · 11 页详图"],
      skills: ["高端装备设计", "人机工程学", "曲面建模渲染", "工业造型"],
      interviewQuestions: [
        "大型装备设计中如何平衡美学冲击力与工程可制造性？",
        "全景驾驶舱的人机校验遵循了哪些核心视角规范？"
      ],
      relatedSlugs: ["concept-tractor", "sphinx-tractor"],
      href: "projects/blade-harvester.html"
    },
    "duck-egg-earbuds": {
      slug: "duck-egg-earbuds",
      title: "鸭蛋蓝牙耳机",
      company: "消费电子工业设计",
      period: "2020",
      role: "产品设计 / CMF",
      category: "消费电子 / 智能硬件",
      summary:
        "灵感源自白洋淀鸭蛋自然有机曲面的 TWS 真无线蓝牙耳机，探索单手磁吸滑动开盖减压手感与哑光陶瓷亲肤 CMF。",
      challenge:
        "同质化 TWS 耳机缺乏情绪触感记忆点，小耳道人群长时间佩戴易胀痛。",
      solution:
        "提取鹅卵石与鸭蛋温润弧度进行耳甲腔贴合优化，结合磁吸阻尼滑盖强化日常把玩解压体验。",
      metrics: ["9 页完整设计推演详图", "完整 CMF 与人机佩戴方案"],
      skills: ["消费电子设计", "CMF 工艺", "人机贴合", "情感化硬件"],
      interviewQuestions: [
        "CMF 材质选型如何兼顾触感、耐磨性与量产成本？",
        "工业设计的细节执着如何提升软件产品的易用性？"
      ],
      relatedSlugs: ["osprey-bottle", "smart-mower"],
      href: "projects/duck-egg-earbuds.html"
    },
    "osprey-bottle": {
      slug: "osprey-bottle",
      title: "黑陶鱼鹰调味瓶",
      company: "非遗文创产品设计",
      period: "2020",
      role: "文创产品设计",
      category: "文创产品 / 日用品",
      summary:
        "将非遗黑陶工艺与鱼鹰捕鱼仿生俯冲姿态融合的餐桌调味器皿，利用流线型鹰喙倾倒口与倒置重力原理实现防滴漏。",
      challenge:
        "传统黑陶文创容易重装饰轻实用，日常餐桌调味瓶倾倒易挂油滴漏。",
      solution:
        "仿生鱼鹰长喙设计断油倾倒结构，兼顾东方器物审美温度与单手控油实用性。",
      metrics: ["入选非遗文创青年设计师 BEST100", "7 页完整作品详图"],
      skills: ["仿生设计", "非遗文创", "结构防滴漏", "文化转译"],
      interviewQuestions: [
        "做功能与文化结合的产品时，如何避免沦为摆设？"
      ],
      relatedSlugs: ["duck-egg-earbuds", "exhibition-boards"],
      href: "projects/osprey-bottle.html"
    },
    "exhibition-boards": {
      slug: "exhibition-boards",
      title: "展板设计合集",
      company: "竞赛与车展展陈视觉",
      period: "2022",
      role: "视觉策划与排版",
      category: "视觉设计 / 展陈排版",
      summary:
        "汇集汽车、装备、体验研究与商业方案汇报的高精度获奖展板系统（含 V-truck 等），多次参展北京/广州车展与上海设计双年展。",
      challenge:
        "展厅远距阅读场景下，如何在有限版面里讲清痛点、数据研究、结构优势与商业价值。",
      solution:
        "建立高对比栅格层级与 3-10-30 秒视觉动线，先用主视觉与核心指标抓人，再呈现研究推导与细节。",
      metrics: ["多次参展北京/广州车展、上海设计双年展", "沉淀多套竞赛一等奖展板视觉模板"],
      skills: ["信息视觉化", "栅格排版", "视觉叙事", "方案汇报表达"],
      interviewQuestions: [
        "展板上的「信息层级设计」如何帮助你写好高管汇报 PPT？"
      ],
      relatedSlugs: ["industrial-gallery", "illustrations"],
      href: "projects/exhibition-boards.html"
    },
    "illustrations": {
      slug: "illustrations",
      title: "插画与手绘设计",
      company: "视觉与手绘沉淀",
      period: "2022",
      role: "插画 / 手绘表达",
      category: "视觉与手绘",
      summary:
        "涵盖商业插画、汽车交通工具板绘与产品概念快速手绘推敲底稿，支撑虚拟人角色设定、品牌主视觉及出版配图。",
      challenge:
        "项目早期概念抽象时，纯文字评审难以达成一致预期。",
      solution:
        "以快速草图和精致板绘即时可视化方案方向，大幅缩短需求评审与跨角色沟通成本。",
      metrics: ["10 页精选插画与手绘作品", "直接赋能虚拟人与教材配图"],
      skills: ["快速手绘原型", "角色视觉设定", "商业插画", "PS / AI"],
      interviewQuestions: [
        "快速手绘能力在产品需求评审早期能带来什么独特效率优势？"
      ],
      relatedSlugs: ["nio-virtual-human", "exhibition-boards", "industrial-gallery"],
      href: "projects/illustrations.html"
    },
    "other-works": {
      slug: "other-works",
      title: "其他作品（Whale 概念车 / 动效 / 手绘）",
      company: "跨媒介作品合集",
      period: "2021 – 2023",
      role: "跨媒介策划与设计",
      category: "综合合集 / 动效与硬件",
      summary:
        "聚合 Whale 概念汽车、智能割草机、斯芬克斯拖拉机，以及 Power S 换电站、旅计 App、漏斗与用户动机分析 MG 动画等跨媒介作品。",
      challenge:
        "静态图难以完整呈现交互转场逻辑与增长模型动态机理。",
      solution:
        "综合 3D 造型渲染与 MG 动态科普动画，用动态画面直观拆解用户转化漏斗与动机模型。",
      metrics: ["收录 10 页图文 + 5 部演示视频", "覆盖交通工具、智能硬件与产品增长动效"],
      skills: ["MG 动画", "3D 造型表达", "增长漏斗拆解", "跨媒介叙事"],
      interviewQuestions: [
        "把漏斗模型和用户动机做成 MG 动画时，你是如何提炼核心脚本的？"
      ],
      relatedSlugs: ["whale-car", "smart-mower", "sphinx-tractor", "industrial-gallery"],
      href: "projects/other-works.html"
    },
    "jd": {
      slug: "jd",
      title: "京东物流科技 · 产研项目集",
      company: "京东物流科技",
      period: "2022.12 – 2025.04",
      role: "23 届 JDS 产品经理",
      category: "大厂产研合集",
      summary:
        "聚合京东期间 8 个专属产研项目：0→1 鲸益学堂、电子证书扫码验真、课程创作与任务广场、在线教育架构、115 项多端 UI/UX 规范、3D/VI 体系与 AI 教材建设。",
      challenge:
        "从零搭建产业学院及知识付费商业化体系，需要同时满足产学研政企定制交付、C 端营收增长与跨端规范统一。",
      solution:
        "按中台复用思路推进 5 个系统 0→1 上线、80+ 需求与 200+ 优化，叠加京东大模型 AI 教学矩阵与规范基建。",
      metrics: [
        "5 个系统 0→1 · 80+ 核心需求",
        "自营月销 +56% · 购买转化 +32%",
        "115 项设计规范 · 257 张 VI · 82 个 3D 模型"
      ],
      skills: ["0→1 体系搭建", "商业化增长", "AI 教学应用", "设计系统", "教材编撰"],
      interviewQuestions: [
        "在京东 2 年多的时间里，哪一个系统沉淀的复用价值最高？",
        "如何把个人审美优势转化为可团队落地的 115 项规范？"
      ],
      relatedSlugs: ["jingyi-academy", "jd-certificate", "jd-course-creator", "jd-uiux", "jd-3d-vi"],
      href: "projects/jd.html"
    },
    "jd-certificate": {
      slug: "jd-certificate",
      title: "证书系统 · 0→1 签发与扫码验真",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "0→1 独立规划",
      category: "B2B2C 业务系统",
      summary:
        "围绕物流技能认证与产教融合培训场景，独立规划证书模板引擎、动态电子印章、批量签发任务流与官方唯一验真查询落地页。",
      challenge:
        "传统纸质证书签发周期长、邮寄成本高且真伪难辨，高校与企业亟需可信的数字化技能凭证。",
      solution:
        "抽象可视化模板配置、变量占位替换、电子签章校验及唯一编码二维码溯源页，支撑大批量自动化签发。",
      metrics: ["完整 0→1 独立交付", "打通「学—考—证—验」认证闭环"],
      skills: ["模板引擎", "电子印章合规", "批量异步任务", "B2B2C 链路"],
      interviewQuestions: [
        "批量签发上万张证书时，任务队列和失败重试机制怎么设计？"
      ],
      relatedSlugs: ["jingyi-academy", "jd"],
      href: "projects/jd-certificate.html"
    },
    "jd-course-creator": {
      slug: "jd-course-creator",
      title: "生态课程创作平台与任务广场",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "产品经理",
      category: "内容生态 / 供给侧平台",
      summary:
        "为高校合作教师、内部讲师与产业工程师打造低门槛课程编排中台，以“任务广场”悬赏结算机制激活标准化课程生产生态。",
      challenge:
        "优质产业课程供给不足、多方协作生产标准不一、创作者缺乏明确激励和结算路径。",
      solution:
        "设计标准化课程组件编排与资源打标体系，推出「任务广场」拆解发包—认领—评审—悬赏结算全闭环。",
      metrics: ["打通生态供给侧生产与结算闭环", "降低高校与工程师课程创作门槛"],
      skills: ["生态双边平台", "内容生产工作流", "激励结算设计", "资源标签体系"],
      interviewQuestions: [
        "任务广场如何防止劣质稿件刷单并保证课程交付质量？"
      ],
      relatedSlugs: ["jingyi-academy", "jd-course-building"],
      href: "projects/jd-course-creator.html"
    },
    "jd-uiux": {
      slug: "jd-uiux",
      title: "企业级 UI/UX 多端设计规范体系",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "规范制定统筹",
      category: "设计系统基建",
      summary:
        "统筹规划事业部 PC 管理后台与移动端学习产品设计语言，输出色彩语义、字体排版、表单表格及异常反馈等 115 项可执行规范。",
      challenge:
        "多业务线并行交付导致界面样式割裂、前后端返工频繁、体验走查缺少统一客观标准。",
      solution:
        "建立语义化 Design Token 与组件使用禁令清单，沉淀 115 项可落地校验的多端 UI/UX 规范。",
      metrics: ["输出 115 项可执行多端规范", "显著提升产研走查与组件复用效率"],
      skills: ["Design System", "多端规范", "组件抽象", "产研提效"],
      interviewQuestions: [
        "制定设计规范后，如何推动开发和设计真正执行下去？"
      ],
      relatedSlugs: ["jd", "jd-3d-vi"],
      href: "projects/jd-uiux.html"
    },
    "jd-3d-vi": {
      slug: "jd-3d-vi",
      title: "产业学院 3D 建模与 VI 视觉体系",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "视觉与 3D 资产主导",
      category: "品牌视觉 / 3D 资产",
      summary:
        "主导 257 张解决方案宣传 VI 视觉资产及 82 个产业学院园区与物流实训设备 3D 模型元素建设，提升政企投标与展厅表达辨识度。",
      challenge:
        "物流实训与产业学院解决方案抽象，传统文档在客户沟通和投标汇报中缺乏直观场景感。",
      solution:
        "构建模块化 3D 物流设备/园区资产库与统一解决方案 VI 图库，支持售前与方案团队快速拼装演示。",
      metrics: ["257 张解决方案 VI 图", "82 个产业学院 3D 模型元素"],
      skills: ["3D 资产体系", "B 端解决方案可视化", "VI 规范", "Rhino / C4D"],
      interviewQuestions: [
        "产品经理主导 3D/VI 资产库，对 ToB 售前转化有什么实际作用？"
      ],
      relatedSlugs: ["jd", "jd-uiux"],
      href: "projects/jd-3d-vi.html"
    },
    "jd-course-building": {
      slug: "jd-course-building",
      title: "大模型与智能物流课程建设",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "教材参编与课程规划",
      category: "产学研 / AI 教材",
      summary:
        "深度参与《大模型时代的人工智能基础与实践》与《地狼 AGV 智能生产管理》等产学研重点教材及配套数字课程规划编撰。",
      challenge:
        "前沿大模型与智能仓储技术演进快，高校教学体系亟需兼具理论脉络与产业实操的教材。",
      solution:
        "结合京东真实业务场景拆解知识图谱与实训案例，完成体系化教材编写与配套数字化教学内容设计。",
      metrics: ["参编 2 部正式产学研教材", "深化大模型与智能物流领域底层理解"],
      skills: ["大模型知识体系", "智能物流", "结构化写作", "课程架构"],
      interviewQuestions: [
        "参编《大模型时代的人工智能基础与实践》让你建立了哪些 AI 产品底层认知？"
      ],
      relatedSlugs: ["jd", "jingyi-academy"],
      href: "projects/jd-course-building.html"
    },
    "jd-online-edu": {
      slug: "jd-online-edu",
      title: "在线教育系统产品架构",
      company: "京东物流科技",
      period: "2023 – 2024",
      role: "信息架构规划",
      category: "系统架构 / 多角色工作台",
      summary:
        "梳理在线教育核心子域结构与多角色工作台闭环（教务管理、学员学习端、讲师授课端与数据看板），为多产品线扩展奠定统一信息架构。",
      challenge:
        "随着学习、直播、考试、认证与交易模块快速扩充，若缺少顶层子域划分易造成功能耦合与权限混乱。",
      solution:
        "按角色与业务域分层抽象核心能力边界，统一数据看板与权限底座，支撑鲸益学堂等业务线敏捷迭代。",
      metrics: ["支撑多端多角色统一扩展", "降低后续新产品线复用成本"],
      skills: ["领域划分", "信息架构", "多角色工作台", "SaaS 扩展性"],
      interviewQuestions: [
        "在规划教务、讲师、学员多角色工作台时，信息架构的切分原则是什么？"
      ],
      relatedSlugs: ["jingyi-academy", "jd"],
      href: "projects/jd-online-edu.html"
    },
    "nio": {
      slug: "nio",
      title: "蔚来 NIO Power · 产研项目集",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "User & Services 产品经理（实习）",
      category: "大厂产研合集",
      summary:
        "聚合蔚来期间 8 个子项目：加电 App C 端与海外体验、B 端能源云五大平台、加电 2D/3D 虚拟人、换电站交互大屏、万人服务专员飞书社区、ESP 考勤、数字孪生与 aPaaS 低代码。",
      challenge:
        "充换电业务横跨车主手机端、车机端、换电站物理屏、运维专员与能源云后台，需要打通端到端一致性体验。",
      solution:
        "协同设计、算法与研发并行推进 C 端找桩效率提升、B 端运维提效与软硬一体情感化交互落地。",
      metrics: [
        "加电 App 资源准确率 95%+",
        "筛选效率 +32% · 找站成功率 +25%",
        "服务全国近万名道路服务专员生态"
      ],
      skills: ["软硬一体", "智能补能", "B 端能源云", "海外体验", "飞书生态"],
      interviewQuestions: [
        "蔚来极其重视用户体验，这段经历塑造了你哪些产品习惯？"
      ],
      relatedSlugs: ["nio-c-end", "nio-b-end", "nio-swap-screen", "nio-virtual-human", "nio-road-community"],
      href: "projects/nio.html"
    },
    "nio-c-end": {
      slug: "nio-c-end",
      title: "蔚来充换电 C 端产品体验设计",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "C 端产品规划与交互（含海外版）",
      category: "智能出行 / ToC App",
      summary:
        "主导加电 App 与蔚来 App 补能地图、上滑资源卡、近场 3D 导航资源路书、长途路径规划及补能旅程的 PRD、交互与可用性测试。",
      challenge:
        "电动车长途补能与陌生场站「最后 100 米找桩难」是核心体验痛点，筛选信息密集影响决策速度。",
      solution:
        "重构上滑资源卡聚合电池/排队/费率关键决策信息，引入近场 3D 导航资源路书并优化动态最优路径。",
      metrics: ["资源展示准确率 95%+", "筛选效率 +32%", "找站成功率 +25%"],
      skills: ["出行 App", "3D 导航体验", "海外本地化", "可用性测试"],
      interviewQuestions: [
        "资源卡片上那么多信息（排队、电池、价格、距离），怎么做优先级排序？"
      ],
      relatedSlugs: ["nio", "swap-station"],
      href: "projects/nio-c-end.html"
    },
    "nio-b-end": {
      slug: "nio-b-end",
      title: "蔚来充换电 B 端能源云体验设计",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "B 端 UX/UI 优化与规划",
      category: "能源云 / B 端平台",
      summary:
        "参与蔚来能源云物联平台、数据平台、算法调度平台、能量全生命周期管理系统与仿真决策系统的 UX/UI 优化与产品规划。",
      challenge:
        "能源网络平台专业度高、数据与调度流程复杂，内部运维与分析人员上手门槛高。",
      solution:
        "系统梳理平台共性交互模式，优化关键数据视图层级与决策操作路径。",
      metrics: ["覆盖能源云五大核心子平台", "沉淀复杂技术型 B 端设计经验"],
      skills: ["能源云平台", "数据平台 UX", "调度仿真", "复杂系统梳理"],
      interviewQuestions: [
        "如何快速理解物联网和调度算法平台这类高度专业化的业务？"
      ],
      relatedSlugs: ["nio", "nio-digital-twin", "nio-apaas"],
      href: "projects/nio-b-end.html"
    },
    "nio-digital-twin": {
      slug: "nio-digital-twin",
      title: "蔚来能源数字孪生项目",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "交互规划参与",
      category: "数字孪生 / 三维可视化",
      summary:
        "面向全球化能源网络全景监控与智慧选址仿真，规划三维孪生底座信息叠加交互、站网热力分析与实时健康度下钻视图。",
      challenge:
        "三维孪生画面容易“重炫技轻实用”，缺少高效的异常监控与下钻排查路径。",
      solution:
        "设计「宏观热力总览 → 区域聚类 → 单站健康度下钻」的三级空间交互结构。",
      metrics: ["支撑全球站网全景监控与选址仿真视图"],
      skills: ["数字孪生", "空间数据可视化", "下钻分析", "选址仿真"],
      interviewQuestions: [
        "三维大屏如何避免沦为纯展示看板而真正辅助运营决策？"
      ],
      relatedSlugs: ["nio-b-end", "nio"],
      href: "projects/nio-digital-twin.html"
    },
    "nio-apaas": {
      slug: "nio-apaas",
      title: "蔚来 aPaaS 低代码平台项目",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "产品体验参与",
      category: "低代码 / 内部效能",
      summary:
        "参与能源业务线内部运营工具快速构建平台建设，梳理可视化表单、流程引擎与权限模型交互细节，加速轻量系统敏捷交付。",
      challenge:
        "一线运营需求变化快、定制小工具排期长，研发资源向核心系统倾斜。",
      solution:
        "打磨拖拽式表单、审批流编排与细粒度权限配置体验，降低非技术同学自建工具门槛。",
      metrics: ["提升内部轻量运营工具敏捷交付能力"],
      skills: ["aPaaS / 低代码", "流程引擎", "表单设计器", "权限模型"],
      interviewQuestions: [
        "低代码平台如何平衡「配置灵活度」与「普通用户学习成本」？"
      ],
      relatedSlugs: ["nio-b-end", "nio"],
      href: "projects/nio-apaas.html"
    },
    "nio-swap-screen": {
      slug: "nio-swap-screen",
      title: "蔚来换电站交互大屏项目",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2021.12",
      role: "交互方案设计",
      category: "车-站人机交互",
      summary:
        "通过实地人机调研与车主访谈，设计换电站场站引导屏与主驾侧换电大屏，贯通实时进度可视、异常安抚推送与语音引导闭环。",
      challenge:
        "换电过程处于封闭或半封闭车舱内，遇到检测延迟或轻微故障时车主极易产生焦虑。",
      solution:
        "强化实时步骤进度与剩余时长可视化，针对异常场景编写温和透明的安抚文案及视觉语音联动提示。",
      metrics: ["完成多场实地调研与车主访谈验证", "打通手机—车机—站点一致性体验"],
      skills: ["HMI 人机交互", "实地调研", "异常安抚文案", "多模态反馈"],
      interviewQuestions: [
        "车内大屏与手机 App 的信息密度和视觉节奏有哪些本质区别？"
      ],
      relatedSlugs: ["swap-station", "nio-virtual-human", "nio"],
      href: "projects/nio-swap-screen.html"
    },
    "nio-virtual-human": {
      slug: "nio-virtual-human",
      title: "蔚来加电虚拟人项目",
      company: "蔚来（NIO Power）",
      period: "2022.01 – 2022.08",
      role: "产品策划与协同落地",
      category: "虚拟人 / 情感化 AI 助手",
      summary:
        "梳理加电虚拟人定位与人格化文案规范，协同设计与研发落地 2D/3D 模型与动效，服务于加电 App 与换电站大屏交互引导。",
      challenge:
        "补能是高频偏工具型场景，如何引入有温度的品牌助手而不打扰用户效率。",
      solution:
        "定义轻量伴随式出场时机与语气规范，在排队等待、首次引导与异常安抚时刻自然介入。",
      metrics: ["协同落地 2D/3D 虚拟人模型与动效", "横跨 App 与换电站大屏双场景"],
      skills: ["虚拟人 IP 定位", "人格化交互文案", "3D 动效协同", "场景克制原则"],
      interviewQuestions: [
        "工具型助手在什么场景下适合拟人化，什么场景下应该回归高效文字？"
      ],
      relatedSlugs: ["nio-swap-screen", "illustrations", "nio"],
      href: "projects/nio-virtual-human.html"
    },
    "nio-road-community": {
      slug: "nio-road-community",
      title: "蔚来道路服务社区项目",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "0→1 协同搭建",
      category: "飞书生态 / 组织社区",
      summary:
        "面向全国近万名道路服务专员与换电运维一线人员，基于飞书平台从 0 到 1 构建服务专员文化社区、案例共创与即时表彰激励阵地。",
      challenge:
        "一线专员分散全国、流动性强，优秀服务经验难以沉淀复用，缺少实时归属感与表彰反馈。",
      solution:
        "依托飞书工作台构建零下载门槛的移动社区，打通案例共创、即时激励与高频工作通知。",
      metrics: ["服务全国近万名道路服务专员生态", "0→1 建立经验沉淀与表彰激励阵地"],
      skills: ["飞书小程序生态", "组织社区运营", "一线员工体验", "激励机制"],
      interviewQuestions: [
        "面向一线蓝领/服务专员的产品，在交互上需要特别注意什么？"
      ],
      relatedSlugs: ["nio-esp", "nio"],
      href: "projects/nio-road-community.html"
    },
    "nio-esp": {
      slug: "nio-esp",
      title: "蔚来 ESP 考勤管理项目",
      company: "蔚来（NIO Power）",
      period: "2021.09 – 2022.11",
      role: "0→1 协同搭建",
      category: "飞书协同 / B 端效能",
      summary:
        "主导搭建飞书小程序员工端与 PowerGO B 端协同调度工作台，完整打通全国换电站/道路服务团队排班、定位考勤与调班审批闭环。",
      challenge:
        "全国站点实行多班次轮班制，跨城市外勤定位考勤、临时调班与审批核对依赖人工统计易出错。",
      solution:
        "员工端轻量化打卡与自助调班，PowerGO 管理端统一排班模板、异常预警与审批联动。",
      metrics: ["打通排班—定位考勤—审批全闭环", "支撑多城市换电站与外勤团队日常协同"],
      skills: ["排班考勤系统", "审批流设计", "移动办公协同", "异常处理"],
      interviewQuestions: [
        "轮班制与跨站点外勤打卡的异常边界场景有哪些？"
      ],
      relatedSlugs: ["nio-road-community", "nio"],
      href: "projects/nio-esp.html"
    },
    "industrial-gallery": {
      slug: "industrial-gallery",
      title: "工业设计作品集（展板与汽车板绘）",
      company: "综合档案",
      period: "2018 – 2022",
      role: "个人归档",
      category: "工业设计档案",
      summary:
        "早期工业设计竞赛与汽车板绘综合档案馆，收录 16 幅完整展板及板绘全图，并关联用户转化漏斗与动机模型 MG 动画研究影片。",
      challenge: "系统呈现从工业设计思维到互联网产品增长思维的跨学科演进路径。",
      solution: "将早期代表展板、手绘推演与产品方法论动效整合归档，形成完整能力成长脉络。",
      metrics: ["收录 16 幅展板与板绘全图", "关联 2 部产品方法论 MG 动画"],
      skills: ["工业设计美学", "汽车板绘", "展陈排版", "跨学科方法论"],
      interviewQuestions: ["工业设计背景给你的产品经理工作带来了哪些稀缺竞争力？"],
      relatedSlugs: ["exhibition-boards", "illustrations", "other-works"],
      href: "projects/industrial-gallery.html"
    },
    "requirements-archive": {
      slug: "requirements-archive",
      title: "产品需求分析与架构汇总",
      company: "方法论档案",
      period: "2022 – 2024",
      role: "方法论沉淀",
      category: "PRD / 需求分析",
      summary:
        "系统沉淀需求调研方法论、功能矩阵拆解、跨系统流程泳道图及重点模块 PRD 原型文档，展示结构化产品规划与细节推演能力。",
      challenge: "复杂跨系统项目在需求早期最易出现边界遗漏、角色视角缺失与异常流程断层。",
      solution: "标准化输出用户调研—泳道图—状态机—PRD 文档链路，提前暴露依赖与风险。",
      metrics: ["系统沉淀完整需求工程与架构文档范式"],
      skills: ["PRD 撰写", "泳道图 / 状态机", "功能矩阵拆解", "边界推演"],
      interviewQuestions: ["写一份能让开发零歧义落地的复杂 B 端 PRD，你最看重哪三部分？"],
      relatedSlugs: ["sohu-copyright", "sohu-travel", "jingyi-academy"],
      href: "projects/requirements-archive.html"
    },
    "smart-mower": {
      slug: "smart-mower",
      title: "智能割草机",
      company: "智能硬件概念设计",
      period: "2021",
      role: "工业与交互设计",
      category: "智能硬件 / 庭院机器人",
      summary:
        "针对现代庭院自动化维护场景，以视觉+毫米波无埋线避障思路规划低重心耐用外壳、安全提手感知锁及紧凑型自动回充基站。",
      challenge: "传统割草机需要预埋边界线部署麻烦，且户外运行存在宠物/儿童误触安全隐患。",
      solution: "结合无埋线融合感知、低重心防侧翻造型与提手急停感应锁提升安全性与部署效率。",
      metrics: ["完整硬件形态与回充基站交互方案"],
      skills: ["消费机器人", "安全人机", "ID 造型", "硬件产品思维"],
      interviewQuestions: ["户外家用机器人产品设计时，安全冗余应该放在什么优先级？"],
      relatedSlugs: ["concept-tractor", "other-works"],
      href: "projects/smart-mower.html"
    },
    "sphinx-tractor": {
      slug: "sphinx-tractor",
      title: "斯芬克斯拖拉机",
      company: "重型装备工业设计",
      period: "2021",
      role: "工业造型设计",
      category: "重型装备 / 工业设计",
      summary:
        "结合大功率重型农业底盘结构与仿生几何折面力量感，统筹机械维修便捷度、模块化配重分配及全天候抗风沙高强度外观设计。",
      challenge: "重型农机需兼顾极端环境耐用性、快速维保可达性与现代装备品牌识别。",
      solution: "运用折面结构强化刚性与科技力量感，合理布局配重与快速检修口。",
      metrics: ["重型农机仿生造型与结构整合方案"],
      skills: ["重型装备 ID", "仿生几何语言", "维修人机", "结构整合"],
      interviewQuestions: ["重型工业装备如何通过造型语言传递可靠与专业感？"],
      relatedSlugs: ["concept-tractor", "blade-harvester", "other-works"],
      href: "projects/sphinx-tractor.html"
    },
    "whale-car": {
      slug: "whale-car",
      title: "Whale 概念汽车",
      company: "交通工具造型设计",
      period: "2020",
      role: "汽车外造型与场景构想",
      category: "交通工具 / 概念汽车",
      summary:
        "汲取鲸豚流线破水张力与极简新能源座舱美学，围绕城市高阶自动驾驶与移动社交会客厅场景推进外造型体面光影推演。",
      challenge: "面向高阶自动驾驶时代的汽车，需打破传统燃油车“前舱驾驶中心”比例。",
      solution: "最大化乘员舱移动会客厅空间比例，以生物仿生流线降低风阻并塑造未来感体面。",
      metrics: ["汽车造型大赛相关作品序列归档", "支撑车展级别视觉表达"],
      skills: ["汽车造型", "未来出行构想", "3D 体面推演", "光影渲染"],
      interviewQuestions: ["未来自动驾驶座舱的变化会如何重新定义车内人机交互？"],
      relatedSlugs: ["other-works", "industrial-gallery"],
      href: "projects/whale-car.html"
    }
  };

  // 首页 B2LIGHT_DATA.projects 非同名 ID 映射
  var ID_ALIAS_MAP = {
    "jingyi-school": "jingyi-academy",
    "power-swap": "swap-station",
    "egg-earbuds": "duck-egg-earbuds",
    "illustration-design": "illustrations",
    "other-works-motion": "other-works"
  };

  var PAPERS = [
    {
      slug: "paper-swap-station",
      title: "在线评论驱动的共享换电站用户体验设计研究",
      period: "2022.04 – 2022.10",
      href: "assets/papers/paper-swap-station-thesis.pdf",
      abstract:
        "基于数据挖掘提取产品特征与使用情景下的显隐性需求，通过 Kano 确定权重、QFD 转化设计要素，并借助情境化 FBS 模型提出软硬件一体化体验策略。"
    },
    {
      slug: "paper-demand-forecasting",
      title: "基于大数据的多用户群需求预测方法研究",
      period: "2021.09 – 2021.11",
      href: "assets/papers/paper-hci-demand-forecasting.pdf",
      abstract:
        "利用电商在线评论词频分析与 LDA 主题模型提取属性，结合 NLPIR 情感分析、KJ 法与 Censydiam 购买动机聚类构建多用户需求预测模型。"
    },
    {
      slug: "paper-kano-triz",
      title: "基于卡诺模型和 TRIZ 理论的组合文具产品创新设计",
      period: "2021.07 – 2021.09",
      href: "assets/papers/paper-kano-triz-stationery.pdf",
      abstract:
        "围绕文具生命周期短与操作繁琐痛点，结合 KANO 问卷与 TRIZ 39 因子矛盾矩阵构建可持续创新方案。"
    },
    {
      slug: "paper-smart-agri",
      title: "面向小农户的智慧农业机器人研发及共享服务",
      period: "2021.02 – 2021.06",
      href: "assets/papers/paper-smart-agri-robot.pdf",
      abstract:
        "通过 SET、SWOT 与 MDM 分析识别轻简型农机机会点，设计产品功能结构及“低价试运营+村委会合作”共享服务闭环。"
    }
  ];

  var PERSONAS = {
    general: {
      id: "general",
      label: "通用导览",
      welcome:
        "你好，我是 **B2light AI 作品集智能助理** 👋\n我可以帮你快速了解 **贲亮亮（B2light）** 的 4 年大厂经历、AI 与 B 端核心能力、任意项目拆解，或直接粘贴岗位 JD 评估匹配度。",
      placeholder: "想了解他的 AI 项目、重构经验、学历论文，或直接提问...",
      quickPrompts: [
        "30 秒总结他的核心优势",
        "盘点他的 AI 大模型与 Agent 实战",
        "对比搜狐 / 京东 / 蔚来三段经历",
        "他的工业设计背景有什么稀缺价值？"
      ]
    },
    hr: {
      id: "hr",
      label: "HR 招聘官",
      welcome:
        "已切换为 **HR 招聘官视角** 🎯\n我会更聚焦候选人的**履历含金量、成长速度、学历荣誉、稳定性、核心量化结果**以及面试初筛建议。",
      placeholder: "例如：帮我做一份 1 分钟初筛推荐语、看学历和荣誉亮点...",
      quickPrompts: [
        "给我一份 1 分钟 HR 初筛评估",
        "他的学历、论文、专利和奖项含金量如何？",
        "搜狐 / 京东 / 蔚来的职级角色与成长轨迹？",
        "面试初筛最推荐问哪 3 个问题？"
      ]
    },
    lead: {
      id: "lead",
      label: "业务负责人",
      welcome:
        "已切换为 **业务负责人 / 面试官视角** 🧠\n我会重点拆解**业务抽象深度、复杂系统重构方法论、AI 防幻觉评测门禁、跨部门推进阻力**与 ROI 结果。",
      placeholder: "例如：狐务员怎么防幻觉？版权老系统怎么瘦身？",
      quickPrompts: [
        "深挖「狐务员」双轨 RAG 与防幻觉机制",
        "版权 218→89 菜单重构是怎么落地的？",
        "京东购买转化率 +32% 的增长拆解",
        "他的 AI 编程与技术协同边界在哪里？"
      ]
    },
    jd: {
      id: "jd",
      label: "JD 匹配诊断",
      welcome:
        "已切换为 **JD 匹配度诊断模式** 📊\n请直接粘贴你的 **招聘岗位 JD**（或点击下方示例 JD 一键体验），我会从 8 大维度输出**匹配度评分、命中证据链、对应项目卡片与面试深挖建议**。",
      placeholder: "请直接粘贴岗位 JD 文本（职责 + 任职要求），按 Enter 生成匹配报告...",
      quickPrompts: [
        "30 秒总结他的核心优势",
        "他更适合 AI 产品还是复杂 B 端产品？"
      ]
    }
  };

  var SAMPLE_JDS = [
    {
      label: "示例 JD：AI 产品经理（Agent / 大模型）",
      text:
        "岗位：高级 AI 产品经理（企业级 Agent 方向）\n" +
        "职责：负责企业级 AI Agent 与 RAG 知识库产品从 0 到 1 规划，设计 Function Calling 工具调用与 Multi-Agent 协作流程；搭建评估集与防幻觉机制，优化首字响应和准确率；对接业务与研发推进上线并持续迭代。\n" +
        "要求：3年以上产品经验，有真实大模型/NL2BI/AIGC 落地案例，具备数据分析与跨团队统筹能力，熟悉 B 端权限与业务流程，有 AI 编程/快速原型能力加分。"
    },
    {
      label: "示例 JD：高级 B 端产品经理（中台/重构）",
      text:
        "岗位：高级 B 端产品经理（企业级核心系统 / ERP 重构）\n" +
        "职责：主导存量老系统架构瘦身与全链路重构，梳理财务、法务、采购、合同、审批及多租户权限（RBAC）流程；推动数电票合规与风控治理；以运维降本和业务提效为目标推进跨部门交付。\n" +
        "要求：3-5 年大厂 ToB 经验，有从 0 到 1 或复杂老系统重构成功案例，具备极强的抽象建模与 PRD 写作能力，有商业化/数据分析经验及 UI/UX 审美加分。"
    }
  ];

  // 8 维 JD 匹配分析词典
  var JD_DIMENSIONS = [
    {
      name: "AI Agent / RAG / 大模型",
      keywords: ["ai", "大模型", "llm", "agent", "multi-agent", "rag", "知识库", "function calling", "nl2bi", "aigc", "prompt", "幻觉", "评测", "智能体", "对话", "copilot", "智能问答", "智能行程"],
      score: 94,
      evidence: "搜狐「狐务员」双轨 RAG + 子 Agent（首字 ≤3s、准确率 ≥90%）、AI 行程规划、NL2BI 看板；京东大模型文案/封面 AIGC、AI 考试与评论区答疑（使用率 75%）。",
      slugs: ["sohu-travel", "jingyi-academy"]
    },
    {
      name: "复杂 B 端 / ERP / 老系统重构",
      keywords: ["b端", "tob", "erp", "中台", "重构", "老系统", "权限", "rbac", "多租户", "财务", "法务", "采购", "合同", "审批", "差旅", "版权", "数电票", "发票", "合规", "风控", "流程", "saas", "低代码"],
      score: 96,
      evidence: "搜狐版权系统 16 年老系统瘦身（218→89 菜单、7s→2s、年避诉损 50 万+）；差旅重构（运维 -80%、录票提效 80%+）；京东 RBAC 多租户中台。",
      slugs: ["sohu-copyright", "sohu-travel", "jingyi-academy"]
    },
    {
      name: "商业化增长 / 交易转化",
      keywords: ["商业化", "增长", "转化", "付费", "支付", "营收", "销售", "拉新", "留存", "分销", "裂变", "会员", "拼团", "秒杀", "变现", "gmx", "gmv", "toc", "c端"],
      score: 91,
      evidence: "京东鲸益学堂双支付闭环 + 会员/拼团/秒杀/二级分销，带动自营月增注册 +22%、月销 +56%、购买转化率 +32%、分销转化 +10%。",
      slugs: ["jingyi-academy", "jd"]
    },
    {
      name: "数据分析 / 实验 / 用户研究",
      keywords: ["数据", "ab测试", "a/b", "漏斗", "归因", "指标", "看板", "bi", "埋点", "分析", "用研", "用户研究", "调研", "kano", "qfd", "lda", "挖掘", "问卷", "访谈"],
      score: 92,
      evidence: "京东 200+ 优化与 AB 测试归因；4 篇学术论文覆盖 LDA 情感挖掘、Kano/QFD、多用户群需求预测；管理端 NL2BI 看板。",
      slugs: ["swap-station", "jingyi-academy", "sohu-travel"]
    },
    {
      name: "软硬一体 / 出行 / IoT 生态",
      keywords: ["硬件", "软硬", "iot", "物联网", "车", "新能源", "智能出行", "补能", "换电", "充电", "大屏", "hmi", "车机", "虚拟人", "机器人", "农业", "孪生", "3d"],
      score: 90,
      evidence: "蔚来加电 App（含海外，找站 +25%）、换电站主驾大屏、2D/3D 虚拟人、能源云与数字孪生；硕士农机与智能硬件专利。",
      slugs: ["nio-c-end", "nio-swap-screen", "swap-station", "concept-tractor"]
    },
    {
      name: "UI/UX / 多端原型与视觉表达",
      keywords: ["交互", "ui", "ux", "原型", "设计规范", "设计系统", "figma", "axure", "sketch", "动效", "审美", "体验", "ai编程", "快速原型", "小程序", "移动端"],
      score: 95,
      evidence: "115 项多端 UI/UX 规范、250+ 设计奖项（美国星火金奖×2、白玉兰杯一等奖）；精通 Figma/Axure/ProtoPie/Rhino/C4D 及 AI 编程原型。",
      slugs: ["jd-uiux", "jd-3d-vi", "lvji-app"]
    },
    {
      name: "跨部门统筹 / 项目 Owner",
      keywords: ["统筹", "owner", "推动", "跨部门", "协作", "落地", "闭环", "全生命周期", "prd", "排期", "交付", "项目管理", "抗压", "owner意识", "沟通", "年度优秀"],
      score: 94,
      evidence: "搜狐年度优秀员工，统筹版权与差旅 9 个重点项目、200+ 项优化；京东 0→1 上线 5 个系统、80+ 需求。",
      slugs: ["sohu-travel", "sohu-copyright", "requirements-archive"]
    },
    {
      name: "学历背景 / 工程与学术素养",
      keywords: ["硕士", "211", "双一流", "研究生", "本科", "论文", "专利", "英文", "英语", "cet", "技术理解", "api", "接口", "编程", "计算机"],
      score: 93,
      evidence: "华东理工（211）工学硕士前 5%、河北工大（211）工学学士；EI 2 篇 + 北大核心 2 篇；13 项专利软著；CET-6、计算机二级、参编 2 部教材。",
      slugs: ["jd-course-building", "swap-station"]
    }
  ];

  // ========================================================================
  // 工具函数
  // ========================================================================

  function resolveProjectSlug(idOrSlug) {
    if (!idOrSlug) return "";
    var clean = String(idOrSlug)
      .trim()
      .replace(/^.*\/projects\//i, "")
      .replace(/\.html?.*$/i, "")
      .toLowerCase();
    if (ID_ALIAS_MAP[clean]) return ID_ALIAS_MAP[clean];
    if (PROJECTS[clean]) return clean;
    return "";
  }

  function makeProjectSource(slug) {
    var p = PROJECTS[slug];
    if (!p) return null;
    return {
      type: "project",
      title: p.title,
      meta: [p.company, p.period].filter(Boolean).join(" · "),
      href: p.href,
      badge: p.category
    };
  }

  function makePaperSource(paper) {
    if (!paper) return null;
    return {
      type: "paper",
      title: paper.title,
      meta: "学术论文 · " + paper.period,
      href: paper.href,
      badge: "PDF 原文",
      external: true
    };
  }

  function uniqueSources(list, maxCount) {
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (!item || !item.href || seen[item.href]) continue;
      seen[item.href] = true;
      out.push(item);
      if (maxCount && out.length >= maxCount) break;
    }
    return out;
  }

  function personaSuffix(persona) {
    if (persona === "hr") {
      return "\n\n**HR 评估视角小结**：该经历体现了高确定性的结果交付与大厂标准训练，岗位匹配度与成长曲线均较清晰，建议初筛阶段重点核实其在跨部门推动与数据归因中的个人主导边界。";
    }
    if (persona === "lead") {
      return "\n\n**业务负责人追问视角**：建议在终面中围绕「**指标口径如何定义、方案取舍丢掉了什么、上线后遇到的最大意外及兜底**」三个问题深挖，可快速验证其 Owner 深度。";
    }
    return "";
  }

  // ========================================================================
  // 核心生成能力
  // ========================================================================

  function summarizeProject(idOrSlug, persona) {
    var slug = resolveProjectSlug(idOrSlug);
    var p = PROJECTS[slug];
    if (!p) {
      return answerLocal(String(idOrSlug || "总结核心项目"), { persona: persona });
    }

    var metricsLines = (p.metrics || []).map(function (m) { return "- " + m; }).join("\n");
    var titleLine = "### " + p.title + "\n" + "**" + p.company + " · " + p.period + " · " + p.role + "**";

    var body;
    if (persona === "hr") {
      body = [
        titleLine,
        "",
        "**一、岗位与亮点速览**\n" + p.summary,
        "",
        "**二、可验证核心成果**\n" + metricsLines,
        "",
        "**三、候选人能力标签**\n" + (p.skills || []).map(function (s) { return "`" + s + "`"; }).join(" "),
        "",
        "**四、HR 初筛建议**\n本项目可证明候选人在 **" + p.category + "** 方向具备真实闭环交付与量化意识。若贵司岗位关注相关能力，建议优先邀请面试。"
      ].join("\n");
    } else if (persona === "lead") {
      body = [
        titleLine,
        "",
        "**S/T · 核心痛点与业务约束**\n" + p.challenge,
        "",
        "**A · 关键方案与产品取舍**\n" + p.solution,
        "",
        "**R · 量化结果与产出**\n" + metricsLines,
        "",
        "**能力迁移与可深挖技术点**\n" + (p.skills || []).map(function (s) { return "`" + s + "`"; }).join(" ") + "\n可重点追问方案背后的边界兜底、评测门禁与跨团队协调成本。"
      ].join("\n");
    } else {
      body = [
        titleLine,
        "",
        "**背景痛点**\n" + p.challenge,
        "",
        "**核心方案**\n" + p.solution,
        "",
        "**量化成果**\n" + metricsLines,
        "",
        "**沉淀能力**\n" + (p.skills || []).map(function (s) { return "`" + s + "`"; }).join(" ")
      ].join("\n");
    }

    var srcList = [makeProjectSource(slug)];
    (p.relatedSlugs || []).forEach(function (rs) {
      srcList.push(makeProjectSource(rs));
    });
    if (slug === "swap-station") srcList.push(makePaperSource(PAPERS[0]));
    if (slug === "concept-tractor") srcList.push(makePaperSource(PAPERS[3]));

    var followups = (p.interviewQuestions || []).slice(0, 3);
    if (followups.length < 3) {
      followups.push("30 秒总结他的核心优势");
    }

    return {
      text: body,
      mode: "local",
      sources: uniqueSources(srcList, 4),
      followups: followups
    };
  }

  function summarizeExperience(companyKey, persona) {
    var key = String(companyKey || "").toLowerCase();
    var exp = EXPERIENCES[key];
    if (!exp) {
      return answerLocal("对比三段大厂经历", { persona: persona });
    }

    var text = [
      "### " + exp.company + " · " + exp.period,
      "**" + exp.role + "**",
      "",
      exp.summary,
      "",
      "**核心贡献与业务结果**",
      exp.highlights.map(function (h) { return "- " + h; }).join("\n"),
      personaSuffix(persona)
    ].join("\n");

    return {
      text: text,
      mode: "local",
      sources: uniqueSources((exp.relatedSlugs || []).map(makeProjectSource), 4),
      followups: (exp.interviewQuestions || []).slice(0, 3)
    };
  }

  function evaluateJD(jdText) {
    var raw = String(jdText || "").trim();
    var lower = raw.toLowerCase();

    var matchedDims = [];
    var allHits = [];
    var candidateSlugs = [];

    JD_DIMENSIONS.forEach(function (dim) {
      var hits = [];
      dim.keywords.forEach(function (kw) {
        if (lower.indexOf(kw.toLowerCase()) !== -1) {
          hits.push(kw);
        }
      });
      if (hits.length > 0) {
        var dimScore = Math.min(97, Math.max(76, dim.score - 4 + Math.min(hits.length * 2, 7)));
        matchedDims.push({
          name: dim.name,
          score: dimScore,
          hits: hits.slice(0, 5),
          evidence: dim.evidence
        });
        hits.forEach(function (h) {
          if (allHits.indexOf(h) === -1) allHits.push(h);
        });
        (dim.slugs || []).forEach(function (s) {
          candidateSlugs.push(s);
        });
      }
    });

    if (matchedDims.length === 0) {
      matchedDims = [
        {
          name: "复杂 B 端重构与中台",
          score: 93,
          hits: ["通用核心能力"],
          evidence: JD_DIMENSIONS[1].evidence
        },
        {
          name: "AI Agent 与大模型落地",
          score: 91,
          hits: ["前瞻加分项"],
          evidence: JD_DIMENSIONS[0].evidence
        },
        {
          name: "跨部门统筹与交付",
          score: 92,
          hits: ["Owner 闭环"],
          evidence: JD_DIMENSIONS[6].evidence
        }
      ];
      candidateSlugs = ["sohu-travel", "sohu-copyright", "jingyi-academy"];
    }

    matchedDims.sort(function (a, b) { return b.score - a.score; });

    var avg = matchedDims.reduce(function (sum, d) { return sum + d.score; }, 0) / matchedDims.length;
    var bonus = Math.min(4, Math.floor(allHits.length / 4));
    var overallScore = Math.min(96, Math.max(68, Math.round(avg - 3 + bonus)));

    var levelLabel = overallScore >= 90 ? "高度契合 · 强烈推荐面试" : overallScore >= 82 ? "核心匹配 · 建议约面深挖" : "具备迁移潜力 · 建议重点核实";

    var topEvidence = matchedDims.slice(0, 3).map(function (d) {
      return "- **" + d.name + "（" + d.score + "%）**：" + d.evidence;
    }).join("\n");

    var text = [
      "### 岗位 JD 匹配度诊断完成",
      "综合评估：**" + overallScore + " 分 / 100（" + levelLabel + "）**，共识别到 **" + matchedDims.length + " 个关键能力维度**与 **" + allHits.length + " 个岗位高频词**。",
      "",
      "**核心证据链匹配**",
      topEvidence,
      "",
      "**面试深挖建议**",
      "- 重点核实「**" + matchedDims[0].name + "**」中候选人亲自拍板的关键取舍与量化归因。",
      "- 追问上线后遇到最棘手的一次边界异常或跨部门阻力，以及最终如何建立长期机制。",
      "- 若涉及从 0 到 1 或 AI 落地，可邀请现场拆解评测集设计、防幻觉拒答与成本控制。"
    ].join("\n");

    var jdReport = {
      overallScore: overallScore,
      level: levelLabel,
      roleLabel: inferRoleLabel(raw, matchedDims, "zh"),
      matchedKeywords: allHits.slice(0, 12),
      dimensions: matchedDims.slice(0, 6),
      recommendedHomeIds: mapSlugsToHomeIds(candidateSlugs)
    };

    var sourceSlugs = candidateSlugs.length ? candidateSlugs : ["sohu-travel", "sohu-copyright", "jingyi-academy"];

    return {
      text: text,
      mode: "local",
      jdReport: jdReport,
      sources: uniqueSources(sourceSlugs.map(makeProjectSource), 3),
      followups: [
        "给我一份针对该岗位的 3 道面试题",
        "深挖「狐务员」双轨 RAG 与防幻觉机制",
        "给我一份 1 分钟 HR 初筛评估"
      ]
    };
  }

  // ========================================================================
  // AI 2.0 扩展：双语库 / HR 推荐简报 / Function Calling / 首页映射 / 差旅沙盒
  // ========================================================================

  var CAPABILITIES_EN = [
    {
      name: "Complex B2B Redesign & Governance",
      score: 95,
      evidence: "Copyright menus 218→89 (7s→2s) · Travel ops -80% · RBAC multi-tenant"
    },
    {
      name: "AI Agent & LLM Production Delivery",
      score: 93,
      evidence: "Huwuyuan dual-track RAG + Sub-Agent · AI Itinerary · NL2BI · AI Exam"
    },
    {
      name: "Industrial Design & Multi-Platform UI/UX",
      score: 94,
      evidence: "115 design specs · 250+ design awards · Rhino / C4D / Figma / ProtoPie"
    },
    {
      name: "Cross-functional Ownership",
      score: 94,
      evidence: "Sohu Employee of the Year · 9 key projects · 200+ shipped improvements"
    },
    {
      name: "Monetization & Data-Driven Growth",
      score: 91,
      evidence: "JD self-op sales +56% · Purchase CVR +32% · A/B tests & Kano / QFD"
    }
  ];

  var PERSONAS_EN = {
    general: {
      id: "general",
      label: "Overview",
      welcome:
        "Hi, I'm **B2light AI** 👋\nAsk me anything about **Liangliang Ben (B2light)** — 4 years across Sohu, JD.com, and NIO, covering AI Agents, complex B2B redesigns, and monetization — or paste a JD for instant fit analysis.",
      placeholder: "Ask about his AI projects, B2B redesigns, or paste a JD...",
      quickPrompts: [
        "30-second executive pitch",
        "Audit his AI Agent & RAG production work",
        "Compare Sohu / JD.com / NIO experiences",
        "What makes his industrial design background unique?"
      ]
    },
    hr: {
      id: "hr",
      label: "Recruiter",
      welcome:
        "**Recruiter Lens** enabled 🎯\nI'll highlight career trajectory, verified business metrics, education/honors, and give you one-click **200-word referral briefs** ready to paste into Slack, Teams, or Feishu.",
      placeholder: "Ask for a screening summary, education, or interview checklist...",
      quickPrompts: [
        "1-minute recruiter screening note",
        "Summarize education, papers & 250+ awards",
        "Best 3 screening questions to ask?"
      ]
    },
    lead: {
      id: "lead",
      label: "Hiring Mgr",
      welcome:
        "**Hiring Manager Lens** enabled 🧠\nLet's dive into **architecture trade-offs, RAG hallucination guardrails, evaluation gates, legacy migration risks**, and real ROI attribution.",
      placeholder: "e.g., How did Huwuyuan prevent policy hallucinations?",
      quickPrompts: [
        "Deep-dive: Huwuyuan dual-track RAG guardrails",
        "How were 218 menus cut to 89 without breaking ops?",
        "Break down JD.com's +32% conversion lift"
      ]
    },
    jd: {
      id: "jd",
      label: "JD Match",
      welcome:
        "**JD Match Mode** enabled 📊\nPaste any Job Description (or try a sample below) to get an **8-dimension fit score, evidence chain, and one-click adaptive portfolio highlighting** on the homepage.",
      placeholder: "Paste a Job Description here and press Enter...",
      quickPrompts: [
        "30-second executive pitch",
        "Is he stronger in AI PM or B2B Platform PM?"
      ]
    }
  };

  var SAMPLE_JDS_EN = [
    {
      label: "Sample JD: Senior AI Product Manager (Agent / LLM)",
      text:
        "Role: Senior AI Product Manager (Enterprise Agent & RAG)\n" +
        "Responsibilities: Lead 0-to-1 enterprise AI Agent and RAG knowledge systems, design Function Calling tools and Multi-Agent orchestration, build evaluation sets and hallucination guardrails, optimize latency and accuracy, and ship with engineering.\n" +
        "Requirements: 3+ years PM experience, proven LLM / NL2BI / AIGC launches, strong B2B workflow & RBAC understanding, data-driven iteration, rapid AI prototyping is a big plus."
    },
    {
      label: "Sample JD: Staff B2B Platform PM (ERP / Redesign)",
      text:
        "Role: Senior B2B Platform Product Manager (Core Systems & ERP)\n" +
        "Responsibilities: Own architecture streamlining and end-to-end redesign of legacy ERP, procurement, contract, payment, RBAC multi-tenant, and e-invoice compliance workflows; drive measurable operational cost reduction.\n" +
        "Requirements: 3-5 years big-tech B2B experience, successful legacy migration track record, sharp domain modeling, A/B experimentation and strong UI/UX craft preferred."
    }
  ];

  var HR_BRIEF_TRACKS = {
    ai: {
      id: "ai",
      labelZh: "推 AI 产品岗",
      labelEn: "For AI PM Role",
      roleZh: "高级 AI 产品经理（Agent / 大模型方向）",
      roleEn: "Senior AI Product Manager (Agent / LLM)",
      fitTagZh: "推荐等级：强烈推荐（S 级匹配）",
      fitTagEn: "Recommendation: Strong Yes (Tier-1 Fit)",
      pitchZh:
        "【候选人推荐】贲亮亮（B2light）｜4年大厂产研（搜狐年度优秀员工 / 京东23届JDS / 蔚来实习）｜华东理工（211）工学硕士前5%。核心优势在于「真实 AI Agent 工程化落地 + 复杂 B 端业务抽象」双轮驱动：在搜狐从0到1上线差旅 AI 助手「狐务员」（双轨 RAG + 动态职级规则 + 权限隔离查单）并作为子 Agent 接入集团主 Agent，达成首字≤3s、强规则准确率≥90%、一次解决率≥70%，同步落地智能行程规划与 NL2BI 看板；在京东推进大模型 AIGC、AI 考试与评论区答疑（助手使用率75%），兼具250+设计奖与 AI 编程原型能力。建议优先安排业务一面。",
      pitchEn:
        "[Candidate Brief] Liangliang Ben (B2light) — 4 yrs PM across Sohu (Employee of the Year), JD.com (JDS), and NIO; M.Eng. ECUST (Top 5%). Rare blend of production AI Agent engineering and complex B2B systems: shipped 'Huwuyuan' at Sohu (dual-track RAG + RBAC order tools + corporate sub-Agent) hitting ≤3s TTFT, ≥90% policy accuracy, and ≥70% FCR, plus AI Itinerary & NL2BI. At JD.com, drove LLM AIGC, AI exams, and course Q&A (75% adoption). Also holds 250+ design awards and AI prototyping skills. Strong yes for hiring-manager screen.",
      questionsZh: [
        "「狐务员」如何区分静态制度 RAG 与动态职级规则，每周百条人工评测集怎么防止盲区？",
        "将差旅助手做成子 Agent 接入公司主 Agent 时，意图路由与权限透传最难的坑是什么？",
        "从 0 到 1 上线 AI 考试与评论区自动问答后，未覆盖长尾问题是如何做拒答与兜底的？"
      ],
      questionsEn: [
        "How did Huwuyuan arbitrate between static policy RAG and dynamic employee-level rules, and how did you design the 100-sample weekly eval set?",
        "What were the hardest routing and auth-isolation challenges when integrating the travel bot as a sub-Agent into the corporate main Agent?",
        "In JD.com's AI Q&A and grading workflows, how did you measure hallucination risk and handle fallback gracefully?"
      ],
      slugs: ["sohu-travel", "jingyi-academy", "jd-course-building"]
    },
    b2b: {
      id: "b2b",
      labelZh: "推 B 端重构岗",
      labelEn: "For B2B Platform Role",
      roleZh: "高级 B 端产品经理（中台 / 核心系统重构）",
      roleEn: "Senior B2B Product Manager (Core Systems / ERP)",
      fitTagZh: "推荐等级：强烈推荐（S 级匹配）",
      fitTagEn: "Recommendation: Strong Yes (Tier-1 Fit)",
      pitchZh:
        "【候选人推荐】贲亮亮（B2light）｜4年大厂产研（搜狐年度优秀员工 / 京东23届JDS / 蔚来实习）｜华东理工（211）工学硕士前5%。擅长高复杂度老系统重构与合规风控治理：在搜狐接手16年视频版权老系统，将218个子菜单瘦身至89个、核心页面7s→2s（提速70%）、分端权益校验年规避潜在诉讼损失50万+；主导集团差旅重构与数电票自动验真，日常运维减少80%、ES月结录票提效80%+。在京东从0到1搭建 RBAC 多租户中台等5个系统，统筹9个重点项目交付突出获评年度优秀。建议优先推给业务负责人。",
      pitchEn:
        "[Candidate Brief] Liangliang Ben (B2light) — 4 yrs PM across Sohu (Employee of the Year), JD.com (JDS), and NIO; M.Eng. ECUST (Top 5%). Proven complex B2B & legacy migration owner: streamlined Sohu's 16-year copyright system from 218 to 89 menus, cut core latency 7s→2s (-70%), and mitigated ¥500k+/yr litigation risk via rights validation. Redesigned corporate travel & e-invoice verification (-80% ops load, +80% monthly reconciliation speed). Built RBAC multi-tenant platforms and 5 zero-to-one systems at JD.com. Highly recommended for B2B platform interviews.",
      questionsZh: [
        "在保证线上业务零中断的前提下，你是如何推动 16 年版权老系统砍掉 129 个菜单的？",
        "剧集级调增调减是如何确保「采购—合同—付款—资产—版权」五链路数据一致的？",
        "差旅重构中允许「PR 后补与无预算非阻塞提交」，风险敞口靠什么机制闭环？"
      ],
      questionsEn: [
        "How did you decommission 129 menus in a 16-year-old copyright system without disrupting live broadcasting or legal compliance?",
        "How did episode-level budget adjustments keep procurement, contracts, payments, assets, and rights consistent?",
        "When allowing deferred PR creation and non-blocking budget submission in travel, how did you contain financial risk?"
      ],
      slugs: ["sohu-copyright", "sohu-travel", "requirements-archive"]
    },
    growth: {
      id: "growth",
      labelZh: "推增长/体验岗",
      labelEn: "For Growth / UX PM Role",
      roleZh: "商业化增长 / 复合型体验产品经理",
      roleEn: "Growth / Full-Stack UX Product Manager",
      fitTagZh: "推荐等级：高度契合（A+ 匹配）",
      fitTagEn: "Recommendation: High Fit (A+ Match)",
      pitchZh:
        "【候选人推荐】贲亮亮（B2light）｜4年大厂产研（搜狐年度优秀员工 / 京东23届JDS / 蔚来实习）｜双211工科硕（前5%）。兼备「商业化增长实绩 + 稀缺设计工程壁垒」：在京东鲸益学堂打通双支付、会员、拼团秒杀与二级分销，通过漏斗归因与 AB 测试推进200+项优化，带动自营月增注册+22%、月销售额+56%、购买转化率+32%；在蔚来主导加电 App 补能地图与近场3D路书（找站成功率+25%、筛选效率+32%）。拥有4篇EI/核心论文、13项专利软著、250+设计奖项及115项多端规范落地经验。",
      pitchEn:
        "[Candidate Brief] Liangliang Ben (B2light) — 4 yrs PM across Sohu, JD.com, and NIO; M.Eng. ECUST (Top 5%). Combines measurable monetization results with elite UX craft: at JD.com, launched dual payment, memberships, flash deals, and 2-tier referrals, driving +22% registrations, +56% monthly GMV, and +32% checkout conversion via 200+ A/B-tested iterations. At NIO, improved charger-finding success by +25% with 3D last-100m navigation. Backed by 4 EI/core papers, 13 patents/copyrights, 250+ design awards, and 115 multi-platform design specs.",
      questionsZh: [
        "鲸益学堂购买转化率 +32% 中，哪个核心漏斗假设与 AB 实验贡献最大？",
        "如何把工业设计背景中的 Kano/QFD 与评论挖掘转化为互联网产品的迭代优先级？",
        "在蔚来近场 3D 导航资源路书项目中，如何衡量「最后 100 米找桩」体验是否真正变好？"
      ],
      questionsEn: [
        "Which funnel hypothesis and A/B test contributed most to JD.com's +32% checkout conversion lift?",
        "How do you translate Kano/QFD and review mining from your research into weekly roadmap priorities?",
        "How did you validate that NIO's 3D last-100m navigation truly reduced driver anxiety and search time?"
      ],
      slugs: ["jingyi-academy", "nio-c-end", "jd-uiux"]
    }
  };

  // 反向映射：knowledge slug -> 首页 B2LIGHT_DATA.projects[].id
  var SLUG_TO_HOME_ID = {
    "sohu-copyright": "sohu-copyright",
    "sohu-travel": "sohu-travel",
    "jingyi-academy": "jingyi-school",
    "swap-station": "power-swap",
    "vertical-farm": "vertical-farm",
    "lvji-app": "lvji-app",
    "xinjing-app": "xinjing-app",
    "concept-tractor-v2": "concept-tractor-v2",
    "concept-tractor": "concept-tractor",
    "blade-harvester": "blade-harvester",
    "duck-egg-earbuds": "egg-earbuds",
    "osprey-bottle": "osprey-bottle",
    "exhibition-boards": "exhibition-boards",
    "illustrations": "illustration-design",
    "other-works": "other-works-motion",
    "jd": "jingyi-school",
    "jd-certificate": "jingyi-school",
    "jd-course-creator": "jingyi-school",
    "jd-uiux": "jingyi-school",
    "jd-3d-vi": "jingyi-school",
    "jd-course-building": "jingyi-school",
    "jd-online-edu": "jingyi-school",
    "nio": "power-swap",
    "nio-c-end": "power-swap",
    "nio-b-end": "power-swap",
    "nio-swap-screen": "power-swap",
    "nio-virtual-human": "power-swap",
    "nio-road-community": "power-swap",
    "nio-esp": "power-swap",
    "nio-digital-twin": "power-swap",
    "nio-apaas": "power-swap",
    "requirements-archive": "sohu-copyright",
    "industrial-gallery": "exhibition-boards",
    "smart-mower": "other-works-motion",
    "sphinx-tractor": "other-works-motion",
    "whale-car": "other-works-motion"
  };

  function mapSlugsToHomeIds(slugs) {
    var out = [];
    (slugs || []).forEach(function (slug) {
      var homeId = SLUG_TO_HOME_ID[slug];
      if (homeId && out.indexOf(homeId) === -1) out.push(homeId);
    });
    if (!out.length) return ["sohu-travel", "sohu-copyright", "jingyi-school"];
    return out.slice(0, 5);
  }

  function inferRoleLabel(raw, matchedDims, lang) {
    var lower = String(raw || "").toLowerCase();
    var m = String(raw || "").match(/(?:岗位|职位|role)\s*[:：]\s*([^\n，,。]{2,26})/i);
    if (m && m[1]) return m[1].trim();
    if (/ai|llm|agent|rag|大模型|智能体/.test(lower)) return lang === "en" ? "AI Product Manager" : "AI 产品经理";
    if (/b端|tob|erp|中台|重构|平台/.test(lower)) return lang === "en" ? "B2B Platform PM" : "高级 B 端产品经理";
    if (/增长|商业化|growth|monetiz|conversion/.test(lower)) return lang === "en" ? "Growth Product Manager" : "商业化增长产品经理";
    if (matchedDims && matchedDims[0]) return matchedDims[0].name;
    return lang === "en" ? "Target Role" : "目标匹配岗位";
  }

  function getPersonas(lang) {
    return lang === "en" ? PERSONAS_EN : PERSONAS;
  }

  function getSampleJDs(lang) {
    return lang === "en" ? SAMPLE_JDS_EN : SAMPLE_JDS;
  }

  function getCapabilities(lang) {
    return lang === "en" ? CAPABILITIES_EN : CAPABILITIES;
  }

  function buildLocalHrBrief(trackId, lang) {
    var key = HR_BRIEF_TRACKS[trackId] ? trackId : "ai";
    var t = HR_BRIEF_TRACKS[key];
    var isEn = lang === "en";
    var roleTitle = isEn ? t.roleEn : t.roleZh;
    var fitTag = isEn ? t.fitTagEn : t.fitTagZh;
    var pitch = isEn ? t.pitchEn : t.pitchZh;
    var questions = isEn ? t.questionsEn : t.questionsZh;

    var text = isEn
      ? "### HR Referral Brief Ready · " + roleTitle + "\nI've prepared a concise copy-paste recommendation brief and 3 high-signal screening questions below."
      : "### 已为你生成「HR 推荐简报」· " + roleTitle + "\n下方已整理好可直接发进飞书 / 钉钉群的 **200 字推荐语** 与 **3 道高区分度初筛题**，点按钮即可一键复制。";

    return {
      text: text,
      mode: "local",
      briefCard: {
        track: key,
        roleTitle: roleTitle,
        fitTag: fitTag,
        pitch: pitch,
        questions: questions,
        lang: isEn ? "en" : "zh"
      },
      sources: uniqueSources(t.slugs.map(makeProjectSource), 3),
      followups: isEn
        ? ["30-second executive pitch", "Audit his AI Agent & RAG production work", "JD Match"]
        : ["30 秒总结他的核心优势", "盘点他的 AI 大模型与 Agent 实战", "切换 JD 诊断：评估具体岗位"]
    };
  }

  async function generateHrBrief(trackId, options) {
    var opts = options || {};
    var lang = opts.lang === "en" ? "en" : "zh";
    var key = HR_BRIEF_TRACKS[trackId] ? trackId : "ai";
    var localRes = buildLocalHrBrief(key, lang);
    var endpoint = getActiveEndpoint();
    if (!endpoint) return localRes;

    var prompt = lang === "en"
      ? "Please write a crisp ~110-word recruiter referral brief for Liangliang Ben (B2light) targeting: " + localRes.briefCard.roleTitle + ". Output ONLY the referral paragraph (no markdown headers, no bullet points, no invented numbers)."
      : "请为候选人贲亮亮（B2light）撰写一段约 180-220 字、适合 HR 直接发到飞书/钉钉群的岗位推荐语，目标岗位：" + localRes.briefCard.roleTitle + "。只输出推荐语正文一段话，不要标题、不要列表、不要编造未出现的数字。";

    var cloudRes = await ask(prompt, {
      persona: "hr",
      lang: lang,
      taskType: "hr_brief",
      history: [],
      isPreset: false,
      fallbackResult: localRes
    });

    if (cloudRes.mode === "cloud" && cloudRes.text) {
      var cleanPitch = cloudRes.text.replace(/^#+\s.*$/gm, "").replace(/\*\*/g, "").trim();
      if (cleanPitch.length >= 60) {
        localRes.briefCard = Object.assign({}, localRes.briefCard, { pitch: cleanPitch });
      }
      return {
        text: lang === "en"
          ? "### AI Referral Brief Ready · " + localRes.briefCard.roleTitle + "\nGenerated live via Gemini with verified portfolio evidence. Click **Copy Brief** to share directly."
          : "### AI 推荐简报已实时生成 · " + localRes.briefCard.roleTitle + "\n已基于公开战绩由云端 Gemini 润色，点击卡片右上角 **一键复制** 即可直接发飞书 / 钉钉。",
        mode: "cloud",
        provider: cloudRes.provider,
        briefCard: localRes.briefCard,
        sources: localRes.sources,
        followups: localRes.followups
      };
    }
    return cloudRes;
  }

  // 前端 Function Calling 意图识别器（支持单指令与多指令串联）
  function detectToolCalls(query, lang) {
    var raw = String(query || "").trim();
    var lower = raw.toLowerCase();
    var calls = [];
    var isEn = lang === "en";

    if (/浅色|亮色|白天模式|银白主题|light\s*(mode|theme)|switch to light/.test(lower)) {
      calls.push({ name: "setTheme", args: { theme: "light" }, label: isEn ? "setTheme(light)" : "切换浅色银白主题" });
    } else if (/深色|暗色|黑夜模式|深空|钛金属|dark\s*(mode|theme)|switch to dark/.test(lower)) {
      calls.push({ name: "setTheme", args: { theme: "dark" }, label: isEn ? "setTheme(dark)" : "切换深空钛金属主题" });
    }

    if (/英文模式|切换英文|用英文|english\s*mode|switch to english/.test(lower) && lang !== "en") {
      calls.push({ name: "setLanguage", args: { lang: "en" }, label: "setLanguage(en)" });
    } else if (/中文模式|切换中文|用中文|chinese\s*mode|switch to chinese/.test(lower) && lang !== "zh") {
      calls.push({ name: "setLanguage", args: { lang: "zh" }, label: "切换简体中文模式" });
    }

    if (/恢复默认视图|清除高亮|重置筛选|clear\s*filter|reset\s*view/.test(lower)) {
      calls.push({ name: "clearAdaptiveRoute", args: {}, label: isEn ? "clearAdaptiveRoute()" : "恢复默认作品视图" });
    }

    var filterArg = "";
    if (/只看.*(硬件|工业|农机|耳机)|筛选.*(硬件|工业)|hardware\s*(only|projects)|industrial\s*design\s*only/.test(lower)) {
      filterArg = "hardware";
    } else if (/只看.*(视觉|展板|插画|手绘)|筛选.*(视觉|展板)|visual\s*(only|works)/.test(lower)) {
      filterArg = "visual";
    } else if (/只看.*(软件|产品|b\s*端|ai)|筛选.*(软件|产品|b\s*端)|software\s*(only|projects)/.test(lower)) {
      filterArg = "software";
    } else if (/全部作品|所有作品|显示全部|all\s*projects/.test(lower)) {
      filterArg = "all";
    }
    if (filterArg) {
      calls.push({ name: "filterProjects", args: { category: filterArg }, label: isEn ? "filterProjects(" + filterArg + ")" : "筛选项目(" + filterArg + ")" });
      calls.push({ name: "scrollToSection", args: { section: "projects" }, label: isEn ? "scrollTo(projects)" : "定位至代表项目" });
    }

    if (/(打开|查看|浏览).*(全部奖项|专利清单|250|获奖)|(open|show).*(awards|patents)/.test(lower)) {
      calls.push({ name: "openAwards", args: {}, label: isEn ? "openAwards()" : "打开奖项与专利库" });
    } else if (/(打开|查看|弹出).*(换电站论文|第一篇论文|硕士论文)|open.*(swap.*paper|thesis)/.test(lower)) {
      calls.push({ name: "openPaper", args: { index: 0 }, label: isEn ? "openPaper(0)" : "打开硕士论文摘要" });
    } else if (/(打开|查看|弹出).*(需求预测论文|大数据论文|第二篇论文)/.test(lower)) {
      calls.push({ name: "openPaper", args: { index: 1 }, label: isEn ? "openPaper(1)" : "打开需求预测论文" });
    } else if (/(打开|查看|弹出).*(搜狐经历弹窗|搜狐详情)/.test(lower)) {
      calls.push({ name: "openExperience", args: { company: "sohu" }, label: isEn ? "openExperience(sohu)" : "打开搜狐经历详情" });
    } else if (/(打开|查看|弹出).*(京东经历弹窗|京东详情)/.test(lower)) {
      calls.push({ name: "openExperience", args: { company: "jd" }, label: isEn ? "openExperience(jd)" : "打开京东经历详情" });
    } else if (/(打开|查看|弹出).*(蔚来经历弹窗|蔚来详情)/.test(lower)) {
      calls.push({ name: "openExperience", args: { company: "nio" }, label: isEn ? "openExperience(nio)" : "打开蔚来经历详情" });
    } else if (!filterArg) {
      if (/(跳到|滚到|定位到|带我看).*(联系|邮箱|微信)|scroll to contact/.test(lower)) {
        calls.push({ name: "scrollToSection", args: { section: "contact" }, label: isEn ? "scrollTo(contact)" : "定位至联系方式" });
      } else if (/(跳到|滚到|定位到|带我看).*(工作经历|履历|时间线)|scroll to experience/.test(lower)) {
        calls.push({ name: "scrollToSection", args: { section: "experience" }, label: isEn ? "scrollTo(experience)" : "定位至工作经历" });
      } else if (/(跳到|滚到|定位到|带我看).*(教育|论文|学术)|scroll to (academics|education)/.test(lower)) {
        calls.push({ name: "scrollToSection", args: { section: "academics" }, label: isEn ? "scrollTo(academics)" : "定位至教育与论文" });
      } else if (/(跳到|滚到|定位到|带我看).*(技能|擅长)|scroll to skills/.test(lower)) {
        calls.push({ name: "scrollToSection", args: { section: "skills" }, label: isEn ? "scrollTo(skills)" : "定位至擅长方向" });
      }
    }

    return calls;
  }

  function buildEnglishLocalAnswer(query, persona, opts) {
    var q = String(query || "").toLowerCase();
    var p = opts || {};

    if (looksLikeJD(query)) {
      var jdRes = evaluateJD(query);
      var enRole = inferRoleLabel(query, jdRes.jdReport.dimensions, "en");
      jdRes.jdReport.roleLabel = enRole;
      jdRes.jdReport.level = jdRes.jdReport.overallScore >= 90 ? "Strong Match · Recommended to Interview" : "Core Fit · Worth Deep-Dive";
      jdRes.text = [
        "### JD Fit Diagnosis Complete · " + enRole,
        "Overall Score: **" + jdRes.jdReport.overallScore + " / 100 (" + jdRes.jdReport.level + ")** across **" + jdRes.jdReport.dimensions.length + " matched dimensions**.",
        "",
        "Click **Apply to Homepage** below to dynamically highlight the top matching projects and curate a tailored reading path."
      ].join("\n");
      jdRes.followups = ["Generate English recruiter brief", "Deep-dive: Huwuyuan dual-track RAG guardrails"];
      return jdRes;
    }

    if (/\b(salary|compensation|age|phone|private|address)\b/.test(q)) {
      return {
        text: "### Privacy & Grounding Boundary\nSpecific salary expectations and private identity details are intentionally excluded from this public knowledge base.\n\nPlease reach out directly:\n- **Email**: `" + PROFILE.email + "`\n- **WeChat**: `" + PROFILE.wechat + "`",
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel")], 1),
        followups: ["30-second executive pitch", "1-minute recruiter screening note"]
      };
    }

    if (/brief|referral|recruiter|screening|1-minute/.test(q)) {
      return buildLocalHrBrief("ai", "en");
    }

    if (/ai\s*agent|rag|huwuyuan|hallucination|nl2bi|llm/.test(q)) {
      return {
        text: [
          "### Production AI Agent & LLM Track Record",
          "Unlike demo-only AI portfolios, B2light shipped real enterprise AI systems inside **Sohu** and **JD.com**:",
          "- **Sohu · Huwuyuan Travel AI Agent**: Dual-track architecture combining `static policy RAG` + `dynamic employee-level rules`, wired to RBAC-isolated order APIs and integrated as a **sub-Agent under the corporate main Agent**. Metrics: **≤3s TTFT**, **≥90% policy accuracy**, **≥70% first-contact resolution**, targeting **≥30% reduction** in repeat support tickets.",
          "- **Sohu · AI Itinerary & NL2BI**: Generates compliant trip options with 1-click ticket fill-in; natural-language analytics dashboard for executives.",
          "- **JD.com · AI Education Matrix (75% adoption)**: Integrated JD LLM for course copy/cover AIGC, AI exam auto-generation & rubric grading, and knowledge-grounded comment Q&A."
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("jingyi-academy"), makeProjectSource("jd-course-building")], 3),
        followups: ["How were 218 menus cut to 89 without breaking ops?", "Generate English recruiter brief"]
      };
    }

    if (/218|89|copyright|menu|legacy/.test(q)) {
      return {
        text: [
          "### Sohu Video Copyright Redesign (16-Year Legacy System)",
          "- **Problem**: 6 business lines, 218 fragmented menus, ~7s average page load, duplicate vendor entry, and scattered rights controls creating lawsuit exposure.",
          "- **Solution**: Unified procurement hub, decommissioned 129 redundant menus (**218→89**), separated front/back-end for MySQL readiness, consolidated 3 release portals with automated rights-overlap validation, and decoupled original-series workflows.",
          "- **Impact**: Core load **7s→2s (-70%)**, data entry **+30% faster (~80 person-days/yr saved)**, ops load **-15% to -50%**, and **¥500k+/yr** potential litigation avoided."
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-copyright"), makeProjectSource("requirements-archive")], 2),
        followups: ["Deep-dive: Huwuyuan dual-track RAG guardrails", "Compare Sohu / JD.com / NIO experiences"]
      };
    }

    if (/compare|trajectory|sohu.*jd|nio|experiences/.test(q)) {
      return {
        text: [
          "### Career Arc: NIO → JD.com → Sohu",
          "- **NIO Power (2021.09–2022.11 · Intern)**: Charging App & 3D last-100m navigation (**95%+ accuracy, +32% filtering, +25% station find rate**), B2B energy cloud UX, virtual human & swap-station HMI.",
          "- **JD.com Logistics Tech (2022.12–2025.04 · JDS PM)**: 5 zero-to-one systems, 80+ features, AI teaching suite (**75% adoption**), dual-payment & referral growth (**+56% GMV, +32% CVR**), 115 multi-platform design specs.",
          "- **Sohu (2025.04–Present · PM, Employee of the Year)**: Owns 9 key projects across corporate travel & video copyright, shipping the full travel AI Agent matrix (**-80% ops, +80% invoice audit**) and legacy copyright overhaul (**218→89 menus, 7s→2s**)."
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jd"), makeProjectSource("nio")], 4),
        followups: ["30-second executive pitch", "JD Match"]
      };
    }

    if (/education|paper|patent|award|degree|250/.test(q)) {
      return {
        text: [
          "### Education, Research & Honors",
          "- **East China University of Science and Technology (211)**: M.Eng. Industrial Design Engineering (**Top 5%, 3/68**), Shanghai Outstanding Graduate, First-Class Scholarship.",
          "- **Hebei University of Technology (211)**: B.Eng. Industrial Design (**Top 12%, 6/51**), CET-6.",
          "- **Publications & IP**: **2 EI + 2 Peking Core papers**, co-authored 2 textbooks (incl. *Foundations of AI in the LLM Era*), **13 patents/software copyrights**.",
          "- **Design Awards**: **250+ awards**, including **2× Spark Design Gold**, Shanghai Magnolia Cup 1st Prize, and exhibitions at Beijing/Guangzhou Auto Shows."
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makePaperSource(PAPERS[0]), makePaperSource(PAPERS[1])], 2),
        followups: ["What makes his industrial design background unique?", "30-second executive pitch"]
      };
    }

    if (/32%|conversion|gm|monetiz|jd/.test(q)) {
      return {
        text: [
          "### JD.com Monetization & +32% Conversion Breakdown",
          "- Built dual payment rails (**WeChat Direct + ChinaBank Online**) to balance smooth C2C checkout with corporate accounting compliance.",
          "- Shipped memberships, group-buy/flash sales, 2-tier referral commissions, and a mobile operator console.",
          "- Executed **200+ funnel & A/B experiments**, lifting self-op registrations **+22%**, monthly sales **+56%**, checkout CVR **+32%**, and referral CVR **+10%**."
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("jingyi-academy"), makeProjectSource("jd")], 2),
        followups: ["Deep-dive: Huwuyuan dual-track RAG guardrails", "1-minute recruiter screening note"]
      };
    }

    return {
      text: [
        "### 30-Second Executive Pitch — B2light (Liangliang Ben)",
        "**4 years of big-tech PM impact** across **Sohu (Employee of the Year)**, **JD.com (JDS)**, and **NIO**; M.Eng. ECUST (**Top 5%**).",
        "- **Complex B2B Redesign**: Sohu copyright **218→89 menus (7s→2s, ¥500k+/yr risk mitigated)** & travel **-80% ops / +80% e-invoice speed**.",
        "- **Production AI Agents**: Huwuyuan dual-track RAG sub-Agent (**≤3s TTFT, ≥90% accuracy**), AI Itinerary, NL2BI, plus JD.com AI teaching suite (**75% adoption**).",
        "- **Growth & Rare Craft**: **+56% monthly sales / +32% CVR** at JD.com, **250+ design awards**, **13 patents**, and AI prototyping fluency."
      ].join("\n"),
      mode: "local",
      skillCard: CAPABILITIES_EN,
      sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy"), makeProjectSource("nio-c-end")], 4),
      followups: ["Audit his AI Agent & RAG production work", "Compare Sohu / JD.com / NIO experiences", "1-minute recruiter screening note"]
    };
  }

  // 搜狐差旅脱敏交互沙盒（优先走云端免费 Gemini，离线/超时平滑降级高仿真脱敏计算）
  async function runTravelSandbox(payload) {
    var data = payload || {};
    var type = data.type === "nl2bi" ? "nl2bi" : "itinerary";

    function buildLocalItinerary() {
      var from = data.from || "北京";
      var to = data.to || "上海";
      var days = Math.max(1, Math.min(7, Number(data.days) || 3));
      var level = data.level || "L5";
      var pref = data.pref || "";
      var hotelCap = level === "L6" ? 850 : level === "L4" ? 500 : 650;
      var nights = Math.max(1, days - 1);
      var isHighSpeed = /高铁|火车|动车/.test(pref) || /上海|天津|杭州|苏州|南京/.test(to);
      var transportFee = isHighSpeed ? 1106 : 1680;
      var recHotelNight = Math.round(hotelCap * 0.88);
      var saveHotelNight = Math.round(hotelCap * 0.72);
      var recTotal = transportFee + recHotelNight * nights;
      var saveTotal = Math.round(transportFee * 0.86) + saveHotelNight * nights;
      return {
        mode: "local",
        provider: "sandbox-engine",
        summary: "已按模拟职级 " + level + "（" + to + "住宿上限 ¥" + hotelCap + "/晚）校验偏好，生成 2 套脱敏合规方案。",
        plans: [
          {
            badge: "推荐 · 体验合规",
            title: from + " ↔ " + to + "（" + (isHighSpeed ? "早班高铁直达" : "早班直飞经济舱") + "）",
            detail: "优选地铁沿线协议酒店，含税 ¥" + recHotelNight + "/晚 × " + nights + " 晚，未超差标；" + (pref ? "已优先响应偏好：" + pref.slice(0, 28) : "往返衔接时间充裕"),
            total: recTotal,
            compliant: true,
            saving: "差标内 ¥" + ((hotelCap - recHotelNight) * nights) + " 余量"
          },
          {
            badge: "极致省钱 · 预算优先",
            title: from + " ↔ " + to + "（错峰低价班次）",
            detail: "次高峰出发 + 商圈外围高评分协议店，含税 ¥" + saveHotelNight + "/晚 × " + nights + " 晚，符合节能降本指引。",
            total: saveTotal,
            compliant: true,
            saving: "较推荐方案再省 ¥" + Math.max(120, recTotal - saveTotal)
          }
        ]
      };
    }

    function buildLocalNl2bi() {
      var q = String(data.query || "");
      var focus = /超标|原因|溢价/.test(q) ? "over" : /航线|城市|高频/.test(q) ? "route" : /降本|省钱|建议/.test(q) ? "save" : "overview";
      var insight =
        focus === "over"
          ? "**超标归因（脱敏模拟）**：近 3 个月超标单中约 **61%** 来自「临近出发 ≤ 2 天」导致折扣舱位售罄，约 **27%** 来自大型展会期核心商圈酒店临时溢价，其余 **12%** 为紧急跨城变更。"
          : focus === "route"
            ? "**高频航线 TOP3（脱敏模拟）**：北京—上海（占 28%）、北京—深圳（占 19%）、北京—广州（占 14%），多集中于季度业务复盘与跨区客户支持场景。"
            : focus === "save"
              ? "**AI 降本建议（脱敏模拟）**：若将临近订票提醒提前至 T-5 并启用 AI 智能行程规划默认推荐错峰协议组合，预计单季可压缩异常溢价成本约 **8%–12%**。"
              : "**季度大盘摘要（脱敏模拟）**：结构上机票占比 **48%**、酒店 **34%**、高铁与用车 **18%**；整体合规率达 **91.4%**，临近 2 天内订票是最大波动来源。";
      return {
        mode: "local",
        provider: "sandbox-engine",
        focus: focus,
        insight: insight
      };
    }

    var localOut = type === "nl2bi" ? buildLocalNl2bi() : buildLocalItinerary();
    var endpoint = getActiveEndpoint();
    if (!endpoint) return localOut;

    var prompt = type === "nl2bi"
      ? "你是搜狐差旅管理端脱敏 NL2BI 洞察沙盒。基于模拟大盘（机票48%、酒店34%、高铁用车18%、合规率91.4%、超标61%因临近≤2天订票、高频航线北京-上海28%/北京-深圳19%/北京-广州14%），回答管理者提问：「" + (data.query || "查看季度大盘与超标原因") + "」。用2-3句中文专业作答，注明属脱敏演示数据。"
      : "你是搜狐差旅员工端脱敏 AI 行程规划沙盒。出发地：" + (data.from || "北京") + "，目的地：" + (data.to || "上海") + "，天数：" + (data.days || 3) + "天，模拟职级：" + (data.level || "L5") + "，偏好：" + (data.pref || "高性价比") + "。请用简洁2句话给出选型与合规控本建议，不要编造真实搜狐内网财务数据。";

    var cloudRes = await ask(prompt, {
      persona: "lead",
      taskType: "travel_sandbox",
      history: [],
      isPreset: false,
      fallbackResult: { text: "", mode: "local" }
    });

    if (cloudRes.mode === "cloud" && cloudRes.text) {
      if (type === "nl2bi") {
        localOut.insight = cloudRes.text;
      } else {
        localOut.summary = cloudRes.text.replace(/^#+\s.*$/gm, "").trim();
      }
      localOut.mode = "cloud";
      localOut.provider = cloudRes.provider;
    }
    return localOut;
  }

  function looksLikeJD(text) {
    var s = String(text || "");
    if (s.length < 48) return false;
    var jdSignals = [
      "岗位", "职责", "任职要求", "工作职责", "加分项", "职位描述", "jd", "要求：", "职责：", "年以上",
      "role:", "responsibilities", "requirements", "qualifications", "job description", "years", "preferred", "plus"
    ];
    var hits = 0;
    var lower = s.toLowerCase();
    jdSignals.forEach(function (sig) {
      if (lower.indexOf(sig) !== -1) hits++;
    });
    return hits >= 2 || (s.length >= 120 && hits >= 1);
  }

  function answerLocal(query, options) {
    var opts = options || {};
    var persona = opts.persona || "general";
    var lang = opts.lang === "en" ? "en" : "zh";
    var raw = String(query || "").trim();
    var q = raw.toLowerCase();

    if (lang === "en") {
      return buildEnglishLocalAnswer(raw, persona, opts);
    }

    if (!raw) {
      return answerLocal("30 秒总结他的核心优势", opts);
    }

    // 1. 隐私 / 未公开信息防幻觉边界
    if (/期望薪资|当前薪资|月薪|年包|多少钱|身份证|家庭住址|生日|年龄|婚否|隐私/.test(q)) {
      return {
        text: [
          "### 关于该信息的说明（防幻觉边界）",
          "为了保护个人隐私，作品集公开知识库中**未收录具体薪资数字或私人身份信息**，因此我不会随意编造。",
          "",
          "如果你正在推进岗位沟通或需要进一步了解候选人期望，可以直接通过以下公开方式联系 **B2light（贲亮亮）**：",
          "- **邮箱**：`" + PROFILE.email + "`",
          "- **微信**：`" + PROFILE.wechat + "`"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("jingyi-academy")], 2),
        followups: [
          "30 秒总结他的核心优势",
          "给我一份 1 分钟 HR 初筛评估"
        ]
      };
    }

    // 2. JD 长文本自动诊断
    if (looksLikeJD(raw)) {
      return evaluateJD(raw);
    }

    // 3. 联系方式
    if (/联系|邮箱|微信|怎么找|约面|email|wechat/.test(q)) {
      return {
        text: [
          "### 联系 B2light（贲亮亮）",
          "欢迎交流产品经理岗位机会、AI Agent 落地或复杂 B 端体验设计：",
          "- **邮箱**：`" + PROFILE.email + "`",
          "- **微信**：`" + PROFILE.wechat + "`",
          "- **所在地**：" + PROFILE.location,
          "- **作品集域名**：`" + PROFILE.website + "`"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy")], 3),
        followups: ["给我一份 1 分钟 HR 初筛评估", "30 秒总结他的核心优势"]
      };
    }

    // 4. 30 秒核心优势总结（附带 5 维能力条卡片）
    if (/30\s*秒|核心优势|总结.*能力|能力.*总结|整体介绍|他是谁|自我介绍|亮点总结|概括/.test(q)) {
      return {
        text: [
          "### 30 秒认识 B2light（贲亮亮）",
          PROFILE.summary,
          "",
          "**三大核心竞争壁垒**",
          "- **复杂 B 端重构**：搜狐版权 16 年老系统瘦身（菜单 **218→89**、**7s→2s**、年避诉损 **50 万+**），差旅重构实现日常运维 **-80%**、数电票录票提效 **80%+**。",
          "- **AI 大模型工程化落地**：搜狐「狐务员」双轨 RAG + 子 Agent 接入集团主 Agent（首字 ≤ 3s、强规则准确率 ≥ 90%）；京东大模型 AIGC、AI 考试与评论区自动答疑（助手使用率 **75%**）。",
          "- **商业化与跨界体验**：京东自营月销 **+56%**、购买转化率 **+32%**；华东理工硕士前 5%、**250+ 设计奖项**、**13 项专利软著**，兼备 AI 编程原型能力。",
          personaSuffix(persona)
        ].join("\n"),
        mode: "local",
        skillCard: CAPABILITIES,
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy"), makeProjectSource("nio-c-end")], 4),
        followups: [
          "盘点他的 AI 大模型与 Agent 实战",
          "对比搜狐 / 京东 / 蔚来三段经历",
          "给我一份 1 分钟 HR 初筛评估"
        ]
      };
    }

    // 5. HR 1 分钟初筛推荐语 & 面试题推荐
    if (/初筛|推荐语|hr.*评估|适合.*招|怎么面/.test(q)) {
      return {
        text: [
          "### HR 1 分钟初筛评估卡片",
          "**候选人**：贲亮亮（B2light） · 4 年大厂产研 · 华东理工（211）工学硕士（专业前 5%）",
          "",
          "- **履历含金量**：搜狐（年度优秀员工）→ 京东 23 届 JDS → 蔚来实习，完整覆盖 B 端重构、ToC 商业化与软硬一体。",
          "- **差异化加分**：同时具备 **AI Agent 真实上线经验** 与 **高水准 UI/UX + 3D 表达力**（250+ 设计奖、115 项规范），沟通成本极低。",
          "- **建议推荐岗位**：AI 产品经理（Agent / 企业级知识库）、高级 B 端产品经理（中台 / 流程重构）、复合型体验/增长产品经理。",
          "",
          "**建议初筛核实 3 问**",
          "1. 「狐务员」双轨 RAG 与动态职级规则如何设计评测与防幻觉兜底？",
          "2. 京东购买转化率 +32% 中，哪个假设与 AB 实验贡献最大？",
          "3. 版权系统从 218 减到 89 菜单时，如何平衡老业务习惯与架构瘦身？"
        ].join("\n"),
        mode: "local",
        skillCard: CAPABILITIES,
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy")], 3),
        followups: [
          "切换 JD 诊断：评估具体岗位",
          "他的学历、论文、专利和奖项含金量如何？"
        ]
      };
    }

    if (/面试.*问|3\s*个问题|出.*面试题/.test(q)) {
      return {
        text: [
          "### 推荐给面试官的 3 个高区分度问题",
          "1. **AI 防幻觉与评测（问搜狐）**：在「狐务员」双轨 RAG + 动态规则中，每周百条人工抽样是如何覆盖长尾边界并推动准确率做到 ≥ 90% 的？",
          "2. **复杂系统取舍（问搜狐版权）**：16 年老系统涉及多方利益，你是如何把 218 个子菜单砍到 89 个而不影响线上传输和法务风控的？",
          "3. **商业化归因（问京东）**：鲸益学堂同时包含 ToB 多租户和 ToC 裂变，购买转化率 +32% 和月销 +56% 里哪些是你通过 AB 实验验证出来的确定性抓手？"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy")], 3),
        followups: [
          "深挖「狐务员」双轨 RAG 与防幻觉机制",
          "版权 218→89 菜单重构是怎么落地的？",
          "京东购买转化率 +32% 的增长拆解"
        ]
      };
    }

    // 6. AI 大模型 / 狐务员 / 防幻觉 / RAG / Agent
    if (/ai\s*编程|技术协同|代码|原型/.test(q) && !/rag|狐务员|agent/.test(q)) {
      return {
        text: [
          "### AI 编程与技术协同边界",
          "B2light 具备扎实的 **AI 编程** 与技术理解能力，能够快速落地高保真交互原型与效率脚本（你当前正在浏览的这套 **Apple Liquid Glass 作品集网站与 AI 助理** 本身就是佐证）：",
          "- **技术认知**：熟悉 RAG 知识库、Function Calling、Multi-Agent 协同、NL2BI、API 接口协作、RBAC 多租户及 ERP/数电票合规逻辑。",
          "- **协作提效**：在 PRD 评审前能直接输出可交互原型与边界状态流，减少「文档理解偏差」带来的研发返工。",
          "- **产品边界**：定位仍是「懂技术的业务与体验型产品经理」，重点投入业务抽象、指标评测与工程可落地性，而非替代专职后端算法研发。"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("requirements-archive"), makeProjectSource("jd-course-building")], 3),
        followups: ["深挖「狐务员」双轨 RAG 与防幻觉机制", "30 秒总结他的核心优势"]
      };
    }

    if (/狐务员|防幻觉|rag|function\s*calling|multi-?agent|nl2bi|大模型|agent|ai\s*项目|ai\s*落地|智能行程/.test(q)) {
      return {
        text: [
          "### AI 大模型与 Agent 实战全景",
          "B2light 的 AI 经验不是停留在 Demo 层，而是已在**搜狐**与**京东**真实业务中闭环上线：",
          "",
          "**1. 搜狐 · 差旅 AI 助手「狐务员」与 Agent 矩阵（已落地）**",
          "- **双轨架构**：`静态制度 RAG` + `登录态职级动态规则匹配`，按员工职级、城市、差旅类型输出精确差标，明确无依据拒答边界与免责兜底。",
          "- **工具调用与协同**：通过权限隔离接口直查本人差旅单进度/机酒火状态/审批卡点/预算；完成 PC 抽屉/全屏 + 狐小e 双端上线，并作为**子 Agent 接入公司技术平台主 Agent**。",
          "- **质量门禁**：每周百条人工抽样评测，达成流式首字 **≤ 3s**、强规则政策准确率 **≥ 90%**、一次解决率 **≥ 70%**，目标压降 ES 重复咨询 **≥ 30%**。",
          "- **同矩阵落地**：员工端 **AI 智能行程规划**（联动一键提单前置控本）与管理端 **AI 差旅数据看板 / NL2BI 问答**。",
          "",
          "**2. 京东 · 鲸益学堂 AI 教学矩阵（助手使用率 75%）**",
          "- 管理端集成**京东大模型**实现课程文案与智能封面 AIGC 生成。",
          "- **AI 考试测评**：按大纲智能组卷、主观题 AI 辅助批阅与薄弱项诊断。",
          "- **课程评论区 AI 自动问答**：基于课程知识库实时解答高频疑问，降低讲师重复答疑成本。",
          "",
          "**3. 底层沉淀**",
          "- 参编教材《大模型时代的人工智能基础与实践》；具备 AI 编程快速构建高保真交互原型能力。",
          personaSuffix(persona)
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("jingyi-academy"), makeProjectSource("jd-course-building")], 3),
        followups: [
          "他更适合 AI 产品还是复杂 B 端产品？",
          "版权 218→89 菜单重构是怎么落地的？",
          "切换 JD 诊断：评估具体岗位"
        ]
      };
    }

    // 7. 版权重构 / 218->89 / B 端重构方法论
    if (/218|89|版权|瘦身|老系统|b\s*端重构|重构成果|去\s*o/.test(q)) {
      return summarizeProject("sohu-copyright", persona);
    }

    // 8. 京东增长 / 转化率 +32% / 商业化
    if (/32%|56%|转化|增长|商业化|双支付|分销|拼团|秒杀|鲸益/.test(q)) {
      return {
        text: [
          "### 京东商业化增长与转化率 +32% 拆解",
          "在京东鲸益学堂项目中，B2light 打通了「注册 → 试听 → 营销促单 → 双支付 → 证书核验」的黄金转化链路：",
          "",
          "- **双支付与记账合规**：同时配置 **微信直连** 与 **网银在线**，兼顾 C 端顺滑支付与企业线下记账合规。",
          "- **裂变与促单工具箱**：上线会员体系、拼团 / 秒杀 / 折扣、**二级分销返佣**及管理员移动工作台。",
          "- **数据归因与实验**：建立获取—参与—留存指标监控，围绕漏斗流失点推进 **200+ 项体验优化与 AB 测试**。",
          "- **最终结果**：自营租户月均新增注册 **+22%**、月销售额 **+56%**、购买转化率 **+32%**、分销转化率 **+10%**。",
          personaSuffix(persona)
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("jingyi-academy"), makeProjectSource("jd"), makeProjectSource("jd-certificate")], 3),
        followups: [
          "对比搜狐 / 京东 / 蔚来三段经历",
          "他更适合 AI 产品还是复杂 B 端产品？"
        ]
      };
    }

    // 9. 三段经历对比
    if (/对比|三段|成长轨迹|职级|搜狐.*京东|京东.*蔚来|履历/.test(q)) {
      return {
        text: [
          "### 搜狐 / 京东 / 蔚来 三段经历全景对比",
          "- **蔚来（2021.09 – 2022.11 · 实习 · 补能体验与软硬一体）**：聚焦 C 端找桩效率（**准确率 95%+、筛选 +32%、找站 +25%**）、B 端能源云五大平台 UX、加电虚拟人与换电站大屏——锻炼了**极致用户体验与软硬协同直觉**。",
          "- **京东（2022.12 – 2025.04 · 23 届 JDS · 0→1 与商业化）**：主导 **5 个系统 0→1 上线、80+ 需求**，落地 AI 教学矩阵（助手使用率 **75%**）及双支付/分销增长（月销 **+56%**、转化 **+32%**）——锻炼了**从 0 到 1 产品架构与商业闭环能力**。",
          "- **搜狐（2025.04 – 至今 · 产品经理 · 年度优秀员工）**：接手统筹集团级核心老系统重构（版权 **218→89、7s→2s**、差旅运维 **-80%**）与企业级 AI Agent 矩阵落地（「狐务员」接入主 Agent、NL2BI、智能行程规划）——锻炼了**高复杂度系统治理与组织级推进力**。"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jd"), makeProjectSource("nio")], 4),
        followups: [
          "30 秒总结他的核心优势",
          "他更适合 AI 产品还是复杂 B 端产品？",
          "给我一份 1 分钟 HR 初筛评估"
        ]
      };
    }

    // 10. 适合 AI 还是 B 端
    if (/更适合|岗位方向|定位/.test(q)) {
      return {
        text: [
          "### 岗位适配定位：AI 产品 vs 复杂 B 端产品",
          "他最稀缺的竞争优势恰恰在于 **「复杂 B 端业务建模 × AI Agent 工程化落地」的交叉地带**：",
          "- **企业级 AI 产品经理（最契合）**：有真实上线且接入集团主 Agent 的差旅「狐务员」经验，既懂 RAG/Function Calling/评测防幻觉，又懂企业权限隔离与合规痛点，不是只会搭玩具 Demo 的 AI PM。",
          "- **高级 B 端 / 平台产品经理（强契合）**：在搜狐与京东连续打赢了老系统重构（218→89）、数电票合规、RBAC 多租户与跨部门统筹硬仗，且有量化提效结果。",
          "- **体验 / 创新型复合产品**：叠加 250+ 设计奖与 AI 编程原型能力，在 0→1 探索期尤为高效。"
        ].join("\n"),
        mode: "local",
        skillCard: CAPABILITIES,
        sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy")], 3),
        followups: ["切换 JD 诊断：评估具体岗位", "给我一份 1 分钟 HR 初筛评估"]
      };
    }

    // 11. 工业设计背景价值
    if (/工业设计|跨界|转产品|稀缺|背景.*价值|设计背景/.test(q)) {
      return {
        text: [
          "### 工业设计工程背景的 4 大稀缺价值",
          "1. **系统性与人机工程直觉**：工科训练让他在做换电站大屏、近场 3D 导航与复杂 B 端表单时，本能地关注信息层级、认知负荷与防呆纠错。",
          "2. **高水准视觉与 3D 交付力**：累计 **250+ 国内外设计奖**（美国星火金奖×2、白玉兰杯一等奖），在京东亲自输出 **115 项多端规范、257 张 VI 与 82 个 3D 模型**，极大降低与设计团队的沟通损耗。",
          "3. **从实体到数字的迁移方法论**：硕士研究将 **LDA 评论挖掘、Kano/QFD、TRIZ 与情境化 FBS** 结合，能把模糊的用户抱怨量化转化为可排期的需求权重。",
          "4. **早期可视化对齐能力**：手绘草图、ProtoPie 动效、Rhino/C4D 渲染叠加 AI 编程，可在评审第一天就把抽象概念具象化。"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([makeProjectSource("swap-station"), makeProjectSource("jd-uiux"), makeProjectSource("concept-tractor"), makePaperSource(PAPERS[0])], 4),
        followups: ["他的学历、论文、专利和奖项含金量如何？", "30 秒总结他的核心优势"]
      };
    }

    // 12. 学历、论文、专利、奖项
    if (/学历|学校|华东|河北|硕士|本科|论文|专利|软著|奖项|荣誉|星火|白玉兰|ei|核心|教材/.test(q)) {
      return {
        text: [
          "### 教育背景、论文、专利与设计荣誉",
          "**教育背景（双 211 / 双一流）**",
          "- **华东理工大学**（2020.09 – 2023.01）：工业设计工程（机械）工学硕士，**排名 3/68（前 5%）**，上海市优秀毕业生、一等奖学金。",
          "- **河北工业大学**（2016.09 – 2020.06）：工业设计工学学士，**排名 6/51（前 12%）**，三好学生、CET-6、计算机二级。",
          "",
          "**学术论文与教材**",
          "- 发表 **EI 国际会议论文 2 篇、北大核心论文 2 篇**（涵盖 LDA 情感挖掘、多用户需求预测、Kano/TRIZ、智慧农业机器人）。",
          "- 参编教材：**" + PROFILE.publicationsAndHonors.books.join("、") + "**。",
          "",
          "**知识产权与竞赛奖项**",
          "- **13 项专利与软著**：实用新型 4 项、外观专利 7 项、计算机软件著作权 2 项。",
          "- **250+ 国内外设计奖**：含 " + PROFILE.publicationsAndHonors.topAwards.slice(0, 5).join("、") + " 等。"
        ].join("\n"),
        mode: "local",
        sources: uniqueSources([
          makePaperSource(PAPERS[0]),
          makePaperSource(PAPERS[1]),
          makePaperSource(PAPERS[2]),
          makePaperSource(PAPERS[3])
        ], 4),
        followups: ["他的工业设计背景有什么稀缺价值？", "给我一份 1 分钟 HR 初筛评估"]
      };
    }

    // 13. 指定公司单独提问
    if (/搜狐|sohu/.test(q) && !/差旅|版权/.test(q)) return summarizeExperience("sohu", persona);
    if (/京东|jd\.|物流科技|jds/.test(q) && !/鲸益|证书|创作/.test(q)) return summarizeExperience("jd", persona);
    if (/蔚来|nio/.test(q) && !/大屏|虚拟人|能源云|考勤|社区|换电/.test(q)) return summarizeExperience("nio", persona);

    // 14. 加权检索：在 35 个项目 + 4 篇论文中寻找最佳匹配
    var tokens = q
      .replace(/[^\u4e00-\u9fa5a-z0-9+]+/gi, " ")
      .split(/\s+/)
      .filter(function (t) { return t.length >= 2 || /^[a-z0-9]+$/i.test(t); });

    // 同时补入中文双字切分以增强自由提问召回
    var bigrams = [];
    var zhChunks = q.match(/[\u4e00-\u9fa5]{2,}/g) || [];
    zhChunks.forEach(function (chunk) {
      for (var i = 0; i < chunk.length - 1; i++) {
        bigrams.push(chunk.slice(i, i + 2));
      }
    });
    var searchTerms = Array.from(new Set(tokens.concat(bigrams))).slice(0, 24);

    var scoredProjects = Object.keys(PROJECTS).map(function (slug) {
      var p = PROJECTS[slug];
      var hayTitle = (p.title + " " + p.category + " " + (p.skills || []).join(" ")).toLowerCase();
      var hayBody = (p.company + " " + p.summary + " " + p.challenge + " " + p.solution + " " + (p.metrics || []).join(" ")).toLowerCase();
      var score = 0;
      searchTerms.forEach(function (term) {
        if (hayTitle.indexOf(term) !== -1) score += 4;
        else if (hayBody.indexOf(term) !== -1) score += 1.5;
      });
      if (q.indexOf(p.slug) !== -1) score += 10;
      return { proj: p, score: score };
    }).sort(function (a, b) { return b.score - a.score; });

    var topMatches = scoredProjects.filter(function (x) { return x.score >= 3; }).slice(0, 3);

    if (topMatches.length === 1 || (topMatches.length > 0 && topMatches[0].score >= (topMatches[1] ? topMatches[1].score * 1.6 : 0))) {
      return summarizeProject(topMatches[0].proj.slug, persona);
    }

    if (topMatches.length > 0) {
      var summaryBullets = topMatches.map(function (m) {
        var topMetric = (m.proj.metrics && m.proj.metrics[0]) ? (" — *" + m.proj.metrics[0] + "*") : "";
        return "- **" + m.proj.title + "**（" + m.proj.company + "）：" + m.proj.summary + topMetric;
      }).join("\n");

      return {
        text: [
          "### 与「" + raw.slice(0, 32) + "」最相关的作品集记录",
          "为你检索到以下最直接相关的项目与实践证据：",
          "",
          summaryBullets,
          "",
          "点击下方 **可溯源引用卡片** 可直接打开对应作品详情页，或继续追问某个项目的背景痛点、核心取舍与指标拆解。",
          personaSuffix(persona)
        ].join("\n"),
        mode: "local",
        sources: uniqueSources(topMatches.map(function (m) { return makeProjectSource(m.proj.slug); }), 3),
        followups: [
          "总结「" + topMatches[0].proj.title + "」",
          "30 秒总结他的核心优势",
          "盘点他的 AI 大模型与 Agent 实战"
        ]
      };
    }

    // 15. 兜底友好回应（引导查看代表能力或联系）
    return {
      text: [
        "### 基于当前本地智库的回答说明",
        "我主要聚焦解答与 **B2light（贲亮亮）** 作品集、项目经历、AI/B 端能力、学历论文及岗位匹配相关的问题。当前问题在本地档案中没有直接命中原话，以下是你最可能想了解的方向：",
        "",
        "- **30 秒能力画像**：4 年大厂（搜狐年度优秀、京东 23 届 JDS、蔚来实习），擅长复杂 B 端重构 + AI Agent 落地 + 商业化增长。",
        "- **代表成果**：差旅 AI「狐务员」接入主 Agent、版权菜单 218→89（年避诉损 50 万+）、京东月销 +56% / 转化 +32%。",
        "- **直接交流**：如需讨论未公开的细节，可联系邮箱 `" + PROFILE.email + "` 或微信 `" + PROFILE.wechat + "`。"
      ].join("\n"),
      mode: "local",
      sources: uniqueSources([makeProjectSource("sohu-travel"), makeProjectSource("sohu-copyright"), makeProjectSource("jingyi-academy")], 3),
      followups: [
        "30 秒总结他的核心优势",
        "盘点他的 AI 大模型与 Agent 实战",
        "切换 JD 诊断：评估具体岗位"
      ]
    };
  }

  // 读取有效云端 Endpoint
  function getActiveEndpoint() {
    var cfg = window.B2LIGHT_AI_CONFIG || {};
    if (cfg.enableEndpointOverride) {
      try {
        var override = window.localStorage.getItem(cfg.storageKeyEndpoint || "b2light_ai_endpoint");
        if (override && override.trim()) return override.trim();
      } catch (_) {}
    }
    return (cfg.apiEndpoint || "").trim();
  }

  // 统一异步入口：有配置且非本地优先预设时调云端，异常静默降级至本地智库
  async function ask(query, options) {
    var opts = options || {};
    var cfg = window.B2LIGHT_AI_CONFIG || {};
    var endpoint = getActiveEndpoint();
    var isPreset = Boolean(opts.isPreset);
    var lang = opts.lang === "en" ? "en" : "zh";
    var toolCalls = Array.isArray(opts.toolCalls) ? opts.toolCalls : detectToolCalls(query, lang);

    if (!endpoint || (isPreset && cfg.preferLocalForPresets !== false)) {
      var localOnly = answerLocal(query, opts);
      if (toolCalls.length) localOnly.toolCalls = toolCalls;
      return localOnly;
    }

    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timeoutMs = Number(cfg.timeoutMs) > 0 ? Number(cfg.timeoutMs) : 20000;
    var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;

    var outboundMsg = String(query || "");
    if (lang === "en" && opts.taskType !== "hr_brief") {
      outboundMsg = "[Please reply in natural, crisp, executive-ready English for an international/global PM interview.]\n" + outboundMsg;
    }
    if (toolCalls.length) {
      var toolDesc = toolCalls.map(function (c) { return c.name; }).join(", ");
      outboundMsg += lang === "en"
        ? "\n(Note: Frontend UI tools were already executed for the user: " + toolDesc + ". Briefly acknowledge the action.)"
        : "\n（注：前端已替访客执行网页操控工具：" + toolDesc + "，请在回复中简短自然地确认已完成操作。）";
    }

    try {
      var resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          message: outboundMsg,
          persona: opts.persona || "general",
          lang: lang,
          taskType: opts.taskType || "chat",
          currentProject: opts.currentProject || "",
          history: Array.isArray(opts.history) ? opts.history.slice(-8) : []
        })
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      var data = await resp.json();
      if (!data || !data.reply) throw new Error("Invalid cloud response");

      var localFallbackRef = opts.fallbackResult || answerLocal(query, opts);
      var cloudSources = Array.isArray(data.sources) && data.sources.length
        ? data.sources.map(function (s) {
            var slug = resolveProjectSlug(s.slug || s.href || "");
            return slug ? makeProjectSource(slug) : s;
          }).filter(Boolean)
        : localFallbackRef.sources;

      return {
        text: data.reply,
        mode: "cloud",
        provider: data.provider || "cloud",
        sources: uniqueSources(cloudSources, 4),
        followups: Array.isArray(data.followups) && data.followups.length ? data.followups.slice(0, 3) : localFallbackRef.followups,
        jdReport: localFallbackRef.jdReport || null,
        skillCard: localFallbackRef.skillCard || null,
        briefCard: localFallbackRef.briefCard || null,
        toolCalls: toolCalls.length ? toolCalls : null
      };
    } catch (err) {
      var degraded = opts.fallbackResult ? Object.assign({}, opts.fallbackResult) : answerLocal(query, opts);
      degraded.fallback = true;
      degraded.fallbackReason = (err && err.name === "AbortError") ? (lang === "en" ? "Cloud timeout" : "云端响应超时") : (lang === "en" ? "Cloud unavailable" : "云端暂不可用");
      if (toolCalls.length) degraded.toolCalls = toolCalls;
      return degraded;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  window.B2LIGHT_AI_KB = {
    profile: PROFILE,
    capabilities: CAPABILITIES,
    capabilitiesEn: CAPABILITIES_EN,
    experiences: EXPERIENCES,
    projects: PROJECTS,
    idAliasMap: ID_ALIAS_MAP,
    slugToHomeId: SLUG_TO_HOME_ID,
    papers: PAPERS,
    personas: PERSONAS,
    personasEn: PERSONAS_EN,
    sampleJDs: SAMPLE_JDS,
    sampleJDsEn: SAMPLE_JDS_EN,
    hrBriefTracks: HR_BRIEF_TRACKS,
    jdDimensions: JD_DIMENSIONS
  };

  window.B2LIGHT_AI_ENGINE = {
    resolveProjectSlug: resolveProjectSlug,
    summarizeProject: summarizeProject,
    summarizeExperience: summarizeExperience,
    evaluateJD: evaluateJD,
    answerLocal: answerLocal,
    ask: ask,
    getActiveEndpoint: getActiveEndpoint,
    getPersonas: getPersonas,
    getSampleJDs: getSampleJDs,
    getCapabilities: getCapabilities,
    generateHrBrief: generateHrBrief,
    detectToolCalls: detectToolCalls,
    runTravelSandbox: runTravelSandbox
  };
})();

/**
 * 叶博文 (Bowen Ye) 个人学术与春招主页配置文件
 * ---------------------------------------------------------
 * 已接入全量中/英双语字段、arXiv 真实论文链接、论文原文截取的高清主图 (figures/*.png)
 * 以及论文原文 Main Table 真实实验数据。
 */

window.SITE_DATA = {
  profile: {
    nameZh: "叶博文",
    nameEn: "Bowen Ye",
    roleZh: "上海交通大学 · 控制科学与工程 硕士研究生",
    roleEn: "M.S. Student in Control Science & Engineering, Shanghai Jiao Tong University",
    taglineZh: "研究聚焦 LLM Agent 记忆与进化、具身智能与形式化规划（STL/LTL）、自动驾驶自回归决策",
    taglineEn: "Researching LLM Agent Memory & Evolution, Embodied AI & Formal Planning (STL/LTL), and Autoregressive Driving",
    advisor: {
      nameZh: "殷翔教授（自动化与感知学院副院长）",
      nameEn: "Prof. Xiang Yin (Vice Dean, School of Automation and Intelligent Sensing)",
      url: "https://xiangyin.sjtu.edu.cn/cn.html"
    },
    location: "Shanghai, China",
    statusBadgeZh: "2026-2027 春招求职中 · 算法研究 / LLM Agent / 具身智能",
    statusBadgeEn: "Seeking 2027 Full-Time / Research Roles · LLM Agent / Embodied AI",
    email: "yebowen1025@sjtu.edu.cn",
    phone: "+86 13625716432",
    wechat: "13625716432",
    github: "",
    scholar: "https://scholar.google.com/citations?user=4BQibEgAAAAJ&hl=zh-CN",
    resumeUrl: "#resume-placeholder",
    bioZh: [
      "我目前就读于上海交通大学控制科学与工程系攻读硕士学位（预计 2027.06 毕业），师从殷翔教授（自动化与感知学院副院长）；本科毕业于上海交通大学自动化（IEEE 试点班）与数学与应用数学理工双学位（排名 2/31，2025 届自感学院本科生毕业典礼学生代表发言）。",
      "我的研究横跨大语言模型智能体（LLM Agent Memory System、行为演化与多智能体协作）、形式化方法与机器人规划（Signal/Linear Temporal Logic）以及自动驾驶离散化自回归规划。在 Agent Memory System 方向拥有深入的研究与系统实践，主要负责 Memory 的结构化表征与组织、混合检索路由以及动态记忆更新机制设计。目前以第一作者（含共一）身份在 AAAI、ICLR、ICRA、IFAC、CASE 等国际顶会录用论文 8 篇（另有 3 篇一作预印本），并在 NeurIPS、ACM MM、IEEE TMM、NAHS 等顶级会议与期刊发表多篇合作论文。",
      "在工业界与顶尖研究机构方面，我先后在字节跳动（前沿技术领域人才计划，原筋斗云计划）、阿里云智能存储团队、上海期智研究院（PI：赵行）及中国电信人工智能研究院（TeleAI）担任研究实习生，深度负责 Agent Memory System 的表征、组织、检索与更新全链路研发，具备从前沿算法创新、FSDP/RLHF 分布式后训练到高并发线上系统落地的完整科研与工程经验。"
    ],
    bioEn: [
      "I am a Master's student in Control Science and Engineering at Shanghai Jiao Tong University (SJTU, expected graduation June 2027), advised by Prof. Xiang Yin (Vice Dean, School of Automation and Intelligent Sensing). Previously, I earned dual Bachelor's degrees in Automation (IEEE Honor Class) and Mathematics & Applied Mathematics at SJTU (Rank 2/31, Valedictorian Speaker of Class 2025).",
      "My research spans LLM Agent Memory Systems & Co-Evolution, Formal Methods for Robotics Planning (STL/LTL), and Discrete-token Autoregressive Planning for Autonomous Driving. I specialize in end-to-end Agent Memory Systems—covering structured memory representation & organization, hybrid retrieval routing, and dynamic memory updates. I have 12 papers accepted or published at AAAI, ICLR, NeurIPS, ICRA, ACM MM, IEEE TMM, IFAC, CASE, and NAHS (including 8 first/co-first-author papers), along with 3 first-author preprints.",
      "I have conducted research internships at ByteDance (Frontier Tech Talent Program, formerly Jindouyun Plan), Alibaba Cloud, Shanghai Qi Zhi Institute (PI: Hang Zhao), and China Telecom AI Research (TeleAI), leading memory system representation, retrieval, and update pipelines from RLHF/FSDP distributed post-training to high-concurrency production deployment."
    ]
  },

  metrics: [
    {
      value: "16",
      labelZh: "论文与预印本（11 篇一作/共一）",
      labelEn: "Papers & Preprints (11 First / Co-First)",
      subZh: "ICLR ×2 · CCF-A ×5 · ICRA · AAMAS · IFAC ×2",
      subEn: "ICLR ×2 · CCF-A ×5 · ICRA · AAMAS · IFAC ×2"
    },
    {
      value: "Top 10%",
      labelZh: "上交本硕学业成绩",
      labelEn: "SJTU B.S. & M.S. Ranking",
      subZh: "硕士 3.89/4.0 · 本科双学位 3.97/4.3 (2/31)",
      subEn: "M.S. 3.89/4.0 · Dual B.S. 3.97/4.3 (2/31)"
    },
    {
      value: "4",
      labelZh: "顶尖机构研究实习",
      labelEn: "Research Internships",
      subZh: "字节前沿人才计划 · 阿里云 · 期智 · TeleAI",
      subEn: "ByteDance · Alibaba Cloud · Qi Zhi · TeleAI"
    },
    {
      value: "10+",
      labelZh: "荣誉与专项奖学金",
      labelEn: "Honors & Scholarships",
      subZh: "国奖 · 校长奖 · ABB 杜曼 · 优秀毕业生",
      subEn: "National · President's Award · ABB Duman"
    }
  ],

  researchAreas: [
    {
      id: "agent",
      icon: "brain",
      titleZh: "LLM Agent 记忆与进化",
      titleEn: "LLM Agent Memory & Evolution",
      descZh: "探索基于 DAG 的多维记忆表征与组织、混合检索路由与记忆库协同优化（RLHF/FSDP 后训练），以及多时间尺度下的 LLM Agent 行为建模、策略迁移与多智能体协作演化机制。",
      descEn: "Designing DAG-based multi-relational memory representations, hybrid retrieval routing, RLHF/FSDP co-evolution, and multi-timescale LLM Agent behavioral modeling and strategy transfer.",
      tags: ["DAG Memory", "Hybrid Retrieval", "RLHF / FSDP", "Agent Behavior & Policy"]
    },
    {
      id: "robotics",
      icon: "cpu",
      titleZh: "机器人形式化规划与具身智能",
      titleEn: "Formal Planning (STL/LTL) & Embodied AI",
      descZh: "融合信号/线性时序逻辑（STL/LTL）、共形预测、超性质验证与自然语言推理，实现面向复杂长程任务的安全端到端感知-规划闭环。",
      descEn: "Bridging Signal/Linear Temporal Logic (STL/LTL), conformal prediction, hyperproperties, and natural language reasoning for safe end-to-end robotic perception and planning.",
      tags: ["Signal Temporal Logic", "LTL Planning", "Conformal Prediction", "Embodied AI"]
    },
    {
      id: "driving",
      icon: "layers",
      titleZh: "自动驾驶与多模态大模型",
      titleEn: "Autonomous Driving & MLLMs",
      descZh: "研究基于离散 Token 与离线强化学习的自回归轨迹规划器，以及视觉-语言模型在测试时自适应与空间-频域视觉锚定中的鲁棒性提升。",
      descEn: "Developing discrete-token autoregressive driving planners with offline RL, alongside spatial-spectral visual anchoring and test-time adaptation for robust MLLMs/VLMs.",
      tags: ["Autoregressive Planner", "Offline RL", "MLLM", "Test-Time Adaptation"]
    }
  ],

  publications: [
    {
      id: "coevo-mem",
      title: "CoEvo-Mem: Co-Evolving Retrieval Policy and Memory Bank for LLM Agents",
      authors: "<strong>Bowen Ye</strong>, Yongchao Xu, Zhijian Li, Xiang Yin, Junkai Ma, Wenzhao Li",
      venue: "AAAI 2027 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "CCF-A 人工智能顶会 · All 6 Benchmarks SOTA · LoCoMo 81.71",
      highlightEn: "CCF-A Top AI Conf. · All 6 Benchmarks SOTA · LoCoMo 81.71",
      tldrZh: "面向长程 LLM Agent 记忆系统的核心闭环难题，提出类型化关系记忆图（Dense/Sparse/Time）与先验引导残差路由器协同进化框架 CoEvo-Mem：通过交替优化 Agent 的检索路由策略与记忆库结构打破非平稳耦合，在 OS 交互、代码、多模态、科学问答、工具调用及长程对话记忆（LoCoMo 81.71）等 6 大 Agent 基准全面 SOTA。",
      tldrEn: "Addresses the core closed-loop challenge of long-horizon LLM Agent memory systems by co-evolving a typed relational memory graph (dense/sparse/temporal) with a prior-guided residual router via alternating updates—achieving SOTA across 6 agent benchmarks and 81.71 Overall on LoCoMo QA.",
      links: {
        paper: "https://arxiv.org/pdf/2608.01739.pdf",
        arxiv: "https://arxiv.org/abs/2608.01739"
      },
      mainFigure: {
        src: "figures/coevo-mem.png",
        caption: "Figure 2: Overview of CoEvo-Mem. Route-specialized retrieval and relational memory evolution form a closed feedback loop and are co-adapted through alternating training phases."
      },
      mainTable: {
        caption: "Table 1 (arXiv:2608.01739): Performance comparison across six diverse agent benchmarks (mean ± std). CoEvo-Mem achieves the highest score in all settings, plus 81.71 Overall on LoCoMo QA.",
        headers: ["Benchmark", "No Mem.", "RAG", "Mem0", "MemRL", "MemQ", "Ours"],
        rows: [
          ["LLAB (4o-mini)", "66.89", "68.89", "70.00", "74.44", "74.67", "76.00±0.82"],
          ["LiveCodeBench", "44.76", "50.48", "47.62", "45.71", "51.43", "55.24±1.34"],
          ["MMMU Pro", "48.46", "53.76", "49.90", "53.66", "54.43", "55.49±1.27"],
          ["GPQA Diamond", "47.50", "58.33", "58.33", "60.83", "60.83", "68.33±3.11"],
          ["BFCL (Non-Think)", "33.67", "35.33", "35.00", "39.00", "37.33", "45.33±2.05"],
          ["BFCL (Thinking)", "56.71", "55.45", "54.79", "60.07", "62.38", "64.69±0.93"]
        ],
        highlightRow: -1,
        highlightLastCol: true
      },
      bibtex: `@inproceedings{ye2027coevomem,
  title={CoEvo-Mem: Co-Evolving Retrieval Policy and Memory Bank for LLM Agents},
  author={Ye, Bowen and Xu, Yongchao and Li, Zhijian and Yin, Xiang and Ma, Junkai and Li, Wenzhao},
  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year={2027},
  eprint={2608.01739},
  archivePrefix={arXiv}
}`
    },
    {
      id: "trievo",
      title: "TriEvo: How Heredity, Experience and Culture Shape Evolution in LLM Agent Societies",
      authors: "<strong>Bowen Ye</strong>, et al.",
      venue: "AAAI 2027 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "CCF-A 人工智能顶会 · 多时间尺度 Agent 行为与策略演化 · 4 LLM Backends",
      highlightEn: "CCF-A Top AI Conf. · Multi-Timescale Agent Behavior & Policy Evolution · 4 LLM Backends",
      tldrZh: "提出面向 LLM Agent 的多时间尺度行为演化框架 TriEvo，在固定基座模型权重下显式解耦长期人格先验（Persona/Soul）、短期交互记忆（Memory）与跨任务可迁移自然语言策略（Strategy）；在 4 个主流大模型后端与 4,500 轮多智能体交互实验中，系统验证了三类信息载体的持久化机制与策略-先验耦合对 Agent 决策行为、协作效率与长期适应度的关键影响。",
      tldrEn: "Proposes TriEvo, a multi-timescale LLM Agent behavioral evolution framework decoupling persistent persona priors (Soul), short-term interaction Memory, and transferable natural-language Strategy rules under fixed LLM weights—systematically quantifying how information persistence and policy-prior coupling govern agent decision-making and cooperative fitness across 4 LLM backends.",
      links: {
        paper: "papers/trievo.pdf"
      },
      mainFigure: {
        src: "figures/trievo.png",
        caption: "Figure 2: Overview of the TriEvo framework — decoupling persistent persona priors, within-episode interaction Memory, and transferable Strategy rules to study LLM Agent behavioral evolution."
      },
      mainTable: {
        caption: "Table 2: Channel interventions (CF Loss %) and lineage shuffling (Openness change ΔO) in Stag Hunt across 4 LLM backends (n = 5 matched seeds each). Full exceeds Shuffle in 20/20 pairs (p = 1.91×10⁻⁶).",
        headers: ["Backend", "No Soul Loss", "No Mem. Loss", "No Strat. Loss", "Full ΔO", "Shuffle ΔO"],
        rows: [
          ["Qwen2.5-3B", "31.4 ± 5.8%", "33.9 ± 7.1%", "49.1 ± 6.4%", "+0.044 ± 0.115", "−0.122 ± 0.078"],
          ["GLM-5.2", "67.1 ± 8.3%", "17.1 ± 6.0%", "7.1 ± 3.2%", "+0.175 ± 0.180", "−0.265 ± 0.200"],
          ["Qwen3-4B", "28.0 ± 4.9%", "−34.7 ± 8.2%", "23.5 ± 5.5%", "+0.388 ± 0.220", "−0.161 ± 0.250"],
          ["DeepSeek-V4-Flash", "9.0 ± 3.1%", "−6.0 ± 2.4%", "32.7 ± 6.8%", "+0.210 ± 0.120", "+0.026 ± 0.100"]
        ],
        highlightRow: -1
      },
      bibtex: `@inproceedings{ye2027trievo,
  title={TriEvo: How Heredity, Experience and Culture Shape Evolution in LLM Agent Societies},
  author={Ye, Bowen and others},
  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year={2027}
}`
    },
    {
      id: "feedback-stl",
      title: "Feedback Makes Perfect: A Closed-Loop Framework for NL-to-STL Translation",
      authors: "<strong>Bowen Ye</strong>, Xiang Yin",
      venue: "ICLR 2027",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "机器学习顶会 · 用户零门槛 NL 闭环核验（虚拟 Agent & Physical AI）· Accuracy 89.0% → 99.2%",
      highlightEn: "Top ML Conf. · NL-Only Closed-Loop Recheck for Agents & Physical AI · 89.0% → 99.2%",
      tldrZh: "将模糊的自然语言用户输入精准形式化为可校验、可执行的信号时序逻辑（STL）规约，作为下游虚拟环境 Agent 与 Physical AI（具身机器人、自动驾驶等）的明确目标约束。框架的核心设计在于让用户始终停留在熟悉的自然语言（NL）领域（零 STL 语法门槛）：通过将生成的 STL 公式回译为自然语言进行闭环反馈修正——前置轻量核验（recheck）成本极低，却能把规约错误拦截在执行之前，避免昂贵的任务重跑（re-run）代价。在 500 条专家需求评测中，7 个模型准确率全面跃升，其中 Qwen3.7-Max 从 89.0% 提升至 99.2%。",
      tldrEn: "Formalizes ambiguous natural-language user instructions into verifiable, executable Signal Temporal Logic (STL) specifications for virtual-environment agents and safety-critical Physical AI systems. Keeping the user entirely within their familiar natural-language domain (zero formal-methods barrier), our closed-loop framework back-translates generated STL into NL for cheap upfront rechecking—catching specification errors before expensive execution and re-runs. On 500 expert requirements, accuracy improves across all 7 LLMs (Qwen3.7-Max: 89.0% → 99.2%).",
      links: {
        paper: "https://openreview.net/forum?id=gBN64ic4T3",
        arxiv: "https://arxiv.org/abs/2609.33287"
      },
      mainFigure: {
        src: "figures/feedback-stl.png",
        caption: "Figure 2: Overview of the closed-loop NL-to-STL framework. Users review a natural language description of the generated formula and provide feedback to refine it."
      },
      mainTable: {
        caption: "Table 1 (arXiv:2609.33287): Translation accuracy with simulated feedback on 500 requirements. Gains are in percentage points.",
        headers: ["Model", "Open loop", "Closed loop", "Gain (pp)"],
        rows: [
          ["Qwen2.5-0.5B-Instruct", "6.8%", "7.8%", "+1.0"],
          ["Qwen2.5-3B-Instruct", "17.6%", "48.0%", "+30.4"],
          ["Qwen2.5-7B-Instruct", "45.2%", "76.0%", "+30.8"],
          ["Qwen3.8-27B", "86.4%", "98.0%", "+11.6"],
          ["Qwen3.6-Flash", "81.4%", "99.0%", "+17.6"],
          ["Qwen3.7-Max", "89.0%", "99.2%", "+10.2"],
          ["Qwen3.8-Max", "88.6%", "99.2%", "+10.6"]
        ],
        highlightRow: 5
      },
      bibtex: `@inproceedings{ye2027feedback,
  title={Feedback Makes Perfect: A Closed-Loop Framework for NL-to-STL Translation},
  author={Ye, Bowen and Yin, Xiang},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2027},
  url={https://openreview.net/forum?id=gBN64ic4T3}
}`
    },
    {
      id: "bridging-stl",
      title: "Bridging Perception and Planning: Towards End-to-End Planning for Signal Temporal Logic Tasks",
      authors: "<strong>Bowen Ye</strong>, et al.",
      venue: "ICRA 2026 · CCF-B",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "robotics",
      featured: true,
      highlightZh: "CCF-B 机器人与控制领域顶会 · All (ID) 88.00% (+10.12pp)",
      highlightEn: "CCF-B Top Robotics Conf. · All (ID) 88.00% (+10.12pp)",
      tldrZh: "面向具身智能体（Embodied Agent）感知与规划割裂的痛点，提出结构感知混合专家架构 S-MSP：将复杂形式化任务目标（STL）解析为带时间区间的算子 Token 并路由至专家模块，让 Agent 直接从原始多视角视觉输入端到端生成安全可验证的执行轨迹，在 ID 场景达 88.00% 成功率（+10.12pp）并显著提升 OOD 泛化。",
      tldrEn: "Tackles the perception-planning gap in Embodied Agents with S-MSP, a structure-aware Mixture-of-Experts architecture that parses formal STL task specifications into operator tokens so agents generate verifiable, safe trajectories directly from raw multi-view observations (88.00% ID success, +10.12pp).",
      links: {
        paper: "https://arxiv.org/pdf/2509.12813.pdf",
        arxiv: "https://arxiv.org/abs/2509.12813"
      },
      mainFigure: {
        src: "figures/icra-stl.png",
        caption: "Fig. 1: The Overall Architecture of Model (S-MSP). Multi-view image tokens, pose/region context, and AST-encoded STL operator tokens guide an MoE autoregressive trajectory decoder."
      },
      mainTable: {
        caption: "Table I (arXiv:2509.12813): Success rate (%) on ID subsets and aggregated OOD scenes.",
        headers: ["Method", "single-F", "single-G", "only-AND", "only-OR", "All (ID)", "OOD-3"],
        rows: [
          ["Baseline (no-MoE)", "72.75", "60.75", "61.25", "64.88", "61.50", "12.62"],
          ["Ours (S-MSP)", "77.75", "77.00", "63.50", "79.00", "71.00", "14.00"],
          ["Baseline + TSP", "90.88", "79.00", "77.75", "82.25", "77.88", "19.25"],
          ["Ours (S-MSP) + TSP", "89.00", "90.00", "85.83", "93.00", "88.00", "23.00"]
        ],
        highlightRow: 3
      },
      bibtex: `@inproceedings{ye2026bridging,
  title={Bridging Perception and Planning: Towards End-to-End Planning for Signal Temporal Logic Tasks},
  author={Ye, Bowen and others},
  booktitle={IEEE International Conference on Robotics and Automation (ICRA)},
  year={2026},
  eprint={2509.12813},
  archivePrefix={arXiv}
}`
    },
    {
      id: "tasa-aamas",
      title: "TASA: Predicate-Validated Residual Allocation for Stateful Agent Teams",
      authors: "<strong>Bowen Ye</strong>, et al.",
      venue: "AAMAS 2027 Findings · CCF-B",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "Accept as AAMAS 2027 Findings (CCF-B，多智能体顶会) · 零未授权执行 · 谓词评估减少 46% · Live Service 12/12",
      highlightEn: "Accepted at AAMAS 2027 Findings (CCF-B, Top Multi-Agent Conf.) · 0 Unauthorized Starts · -46% Predicate Evals · 12/12 Live Service",
      tldrZh: "面向有状态多智能体团队（Stateful Agent Teams）提出谓词验证残差任务分配框架 TASA：通过类型化执行列、覆盖优先联合分配、持久化回执账本与依赖感知单次派发凭证，实现原子化资源预留与增量谓词重验；在 24 图并发评测中将谓词评估由 3,328 次降至 1,792 次且零未授权启动，在实时服务与故障恢复场景均达成 12/12 完成率（Token 消耗较 Two-call 降低 62%–64%）。",
      tldrEn: "Proposes TASA, a predicate-validated residual task allocation framework for stateful multi-agent teams combining typed execution columns, coverage-first joint selection, an append-only receipt ledger, and atomic single-use dispatch tickets—cutting predicate evaluations from 3,328 to 1,792 (-46%) with zero unauthorized starts and achieving 12/12 completion on both Base and Recovery live service cohorts at ~63% lower token cost.",
      links: {
        paper: "papers/tasa.pdf",
        project: "https://openreview.net/forum?id=0XlG2wCV4Z"
      },
      mainFigure: {
        src: "figures/tasa.png",
        caption: "Figure 1: Conceptual TASA interface — connecting LLM task/column proposals, typed admission boundaries, coverage-first joint allocation, predicate-validated single-use dispatch tickets, and an append-only receipt ledger."
      },
      mainTable: {
        caption: "Table 2 (AAMAS 2027 Findings): Live service cohorts (12 paired conditions per arm). TASA achieves 12/12 completion on both Base and Recovery cohorts while using 62%–64% fewer tokens than Two-call.",
        headers: ["Cohort", "Policy", "Complete", "Calls", "Tokens"],
        rows: [
          ["Base", "Two-call", "11/12", "242", "135,961"],
          ["Base", "Additive", "12/12", "112", "51,122"],
          ["Base", "TASA (Ours)", "12/12", "112", "51,151"],
          ["Recovery", "Two-call", "11/12", "347", "235,570"],
          ["Recovery", "Additive", "12/12", "154", "83,902"],
          ["Recovery", "TASA (Ours)", "12/12", "154", "84,127"]
        ],
        highlightRow: 5
      },
      bibtex: `@inproceedings{ye2027tasa,
  title={TASA: Predicate-Validated Residual Allocation for Stateful Agent Teams},
  author={Ye, Bowen and others},
  booktitle={Proceedings of the 26th International Conference on Autonomous Agents and Multiagent Systems (AAMAS Findings)},
  year={2027}
}`
    },
    {
      id: "ifac-stem",
      title: "STEM: Self-Triggered Predictive Monitoring for Dynamical Systems using Conformal Predictions",
      authors: "<strong>Bowen Ye</strong>, Jianing Zhao, Junyue Huang, Shaoyuan Li, Xiang Yin",
      venue: "IFAC World Congress 2026 · EI",
      venueTier: "conf",
      status: "Accepted",
      role: "First Author",
      category: "robotics",
      featured: false,
      highlightZh: "EI 会议 · 控制领域顶会（三年一届）· Model-Free Conformal Prediction",
      highlightEn: "EI Conf. · Triennial Flagship Control Congress · Conformal Prediction",
      tldrZh: "面向具身与物理智能体（Physical AI Agent）的运行时安全护栏问题，提出无模型自触发预测监控框架 STEM：不依赖精确环境动力学模型，利用共形预测为 Agent 在线行为提供 1−α 有限样本安全覆盖保证并引入 f-散度抗分布偏移，通过按需触发观测在毫秒级延迟下大幅降低 Agent 感知与监控开销。",
      tldrEn: "Builds STEM, a model-free self-triggered runtime safety guardrail for Physical AI and embodied agents—providing finite-sample (1−α) conformal safety guarantees robust to f-divergence distribution shifts while minimizing agent sensing overhead at millisecond latency.",
      links: {},
      bibtex: `@inproceedings{ye2026stem,
  title={STEM: Self-Triggered Predictive Monitoring for Dynamical Systems using Conformal Predictions},
  author={Ye, Bowen and Zhao, Jianing and Huang, Junyue and Li, Shaoyuan and Yin, Xiang},
  booktitle={23rd IFAC World Congress},
  year={2026}
}`
    },
    {
      id: "ifac-influential",
      title: "Let Others Help You: Influential Planning for Multi-Agent Systems under Temporal Logic Tasks",
      authors: "<strong>Bowen Ye</strong>, Yingzhu Wang, Jianing Zhao, Xiang Yin",
      venue: "IFAC World Congress 2026 · EI",
      venueTier: "conf",
      status: "Accepted",
      role: "First Author",
      category: "robotics",
      featured: false,
      highlightZh: "EI 会议 · 控制领域顶会（三年一届）· Multi-Agent scLTL",
      highlightEn: "EI Conf. · Triennial Flagship Control Congress · Multi-Agent scLTL",
      tldrZh: "面向非完全协作多智能体系统（Multi-Agent Systems）的战略协同问题，提出影响力规划框架：当主 Agent 无法直接控制其他自治 Agent 时，通过建模对方任务规约并预判其理性响应，主动规划自身行动轨迹来间接引导协作伙伴，自然达成系统级长程时序任务目标。",
      tldrEn: "Addresses strategic coordination in autonomous Multi-Agent Systems where a leader agent cannot directly control followers: by anticipating rational follower responses to their own task specs, the leader synthesizes actions that implicitly steer teammates toward system-level temporal logic goals.",
      links: {},
      bibtex: `@inproceedings{ye2026let,
  title={Let Others Help You: Influential Planning for Multi-Agent Systems under Temporal Logic Tasks},
  author={Ye, Bowen and Wang, Yingzhu and Zhao, Jianing and Yin, Xiang},
  booktitle={23rd IFAC World Congress},
  year={2026}
}`
    },
    {
      id: "case-2024",
      title: "Prioritize Team Actions: Multi-Agent Temporal Logic Task Planning with Ordering Constraints",
      authors: "<strong>Bowen Ye</strong>, Jianing Zhao, Shaoyuan Li, Xiang Yin",
      venue: "IEEE CASE 2024 · EI",
      venueTier: "conf",
      status: "Published",
      role: "First Author",
      category: "robotics",
      featured: false,
      highlightZh: "EI 会议 · IEEE RAS 三大旗舰会议之一",
      highlightEn: "EI Conf. · IEEE RAS Flagship Conference",
      tldrZh: "面向多智能体团队（Multi-Agent Teams）的复杂任务分配与优先级协调问题，提出带个体目标顺序约束的时序逻辑规划框架：在确保团队级复杂任务规范满足的同时，显式保障不同 Agent 之间的任务优先级与执行顺序约束，实现高效分层协作调度。",
      tldrEn: "Solves priority-aware task allocation and coordination for Multi-Agent Teams under temporal logic tasks, jointly enforcing team-level specifications and agent-level objective ordering constraints for scalable hierarchical scheduling.",
      links: {},
      bibtex: `@inproceedings{ye2024prioritize,
  title={Prioritize Team Actions: Multi-Agent Temporal Logic Task Planning with Ordering Constraints},
  author={Ye, Bowen and Zhao, Jianing and Li, Shaoyuan and Yin, Xiang},
  booktitle={IEEE International Conference on Automation Science and Engineering (CASE)},
  year={2024}
}`
    },
    {
      id: "videoevolve",
      title: "VideoEvolve: Co-Evolving Memory and Retrieval for Long Video Understanding",
      authors: "Yongchao Xu*, <strong>Bowen Ye*</strong> (Co-First Author), Jiefeng Gan, Junkai Ma, Wenzhao Li, Sen Tao, Yi Wei, Jiawei Liu",
      venue: "ICLR 2027",
      venueTier: "top-conf",
      status: "Accepted",
      role: "Co-First Author",
      category: "agent",
      featured: true,
      highlightZh: "机器学习顶会 · VideoEvolve-8B · LongVideoBench 70.2% · LVBench 58.9%",
      highlightEn: "Top ML Conf. · VideoEvolve-8B · LongVideoBench 70.2% · LVBench 58.9%",
      tldrZh: "面向多模态长程 Agent（长视频理解与主动检索）提出记忆构建与检索策略协同进化框架 VideoEvolve：通过交替 Agentic RL 让 Memory Evolver（决定记什么）与 Retrieval Evolver（决定怎么查）在瓶颈感知（BEF）与能力前沿反馈（CEF）下持续进化，以 8B 检索骨干在 VideoMME、LongVideoBench、LVBench、MLVU、MMVU 六大基准全面领先开源模型。",
      tldrEn: "Introduces VideoEvolve, an alternating Agentic RL framework for multimodal long-horizon agents that co-evolves a Memory Evolver (what to remember) and Retrieval Evolver (how to retrieve) under bottleneck- and capability-aware feedback, achieving SOTA across 6 long-video benchmarks with an 8B backbone.",
      links: {
        paper: "https://openreview.net/forum?id=x3rKKKW2Wg",
        arxiv: "https://arxiv.org/abs/2610.10183"
      },
      mainFigure: {
        src: "figures/videoevolve.png",
        caption: "Figure 2: Overview of VideoEvolve. Alternates between Memory Evolver (what to remember) and Retrieval Evolver (how to retrieve), guided by Bottleneck-Aware (BEF) and Capability-Aware Evolution Feedback (CEF)."
      },
      mainTable: {
        caption: "Table 1 (arXiv:2610.10183): Long video understanding accuracy (%) compared with open reasoning & agentic Video-MLLMs.",
        headers: ["Model", "VideoMME (w/o)", "VideoMME (w/)", "LongVideoBench", "LVBench", "MLVU", "MMVU"],
        rows: [
          ["Qwen3-VL-8B (Base)", "49.5", "52.7", "45.1", "30.3", "55.1", "60.4"],
          ["Video-R1-7B", "57.6", "66.0", "57.4", "36.9", "61.6", "61.3"],
          ["VideoZoomer-7B", "65.2", "—", "57.7", "41.5", "68.8", "61.6"],
          ["ParaVT-8B", "62.1", "69.4", "60.4", "39.8", "65.0", "68.6"],
          ["VideoEvolve-8B (Ours)", "68.4", "73.9", "70.2", "58.9", "72.4", "75.1"]
        ],
        highlightRow: 4
      },
      bibtex: `@inproceedings{xu2027videoevolve,
  title={VideoEvolve: Co-Evolving Memory and Retrieval for Long Video Understanding},
  author={Xu, Yongchao and Ye, Bowen and Gan, Jiefeng and Ma, Junkai and Li, Wenzhao and Tao, Sen and Wei, Yi and Liu, Jiawei},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2027},
  url={https://openreview.net/forum?id=x3rKKKW2Wg}
}`
    },
    {
      id: "neurips-ltl",
      title: "Coherence-Aware Transition-Intent Fusion for Co-Safe LTL Planning under Uncertain Semantic Maps",
      authors: "Junyue Huang, <strong>Bowen Ye</strong> (Second Author), Xiang Yin",
      venue: "NeurIPS 2027 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "Second Author",
      category: "robotics",
      featured: true,
      highlightZh: "CCF-A 人工智能顶会 · Success 97.5% vs TOAPP* 45.1% · Timeout 1.8%",
      highlightEn: "CCF-A Top AI Conf. · Success 97.5% vs TOAPP* 45.1% · Timeout 1.8%",
      tldrZh: "面向部分可观测不确定环境的具身导航与规划 Agent，提出一致性感知状态转移-意图融合在线规划器：避免 Agent 过早坍缩到单一错误的地图假设，利用有限 Top-K 意图抽象保留关键任务不确定性，并通过基于近期物理进展的 KL 正则化校准消解多意图冲突与停滞，将成功率提升至 97.5%（超时率压降至 1.8%）。",
      tldrEn: "Designs an online belief-to-intent planner for embodied agents operating under partial observability: instead of collapsing prematurely to a single MAP map, it preserves top-K transition intents and applies KL-regularized physical-coherence calibration to resolve multi-intent conflicts, reaching 97.5% success with only 1.8% timeouts.",
      links: {
        paper: "papers/coherence-ltl.pdf"
      },
      mainFigure: {
        src: "figures/coherence-ltl.png",
        caption: "Figure 1: Schematic of Coherence-Aware Transition-Intent Fusion — (A) static-view semantic belief, (B) feasible DFA transition intents, (C) risk-gated Dijkstra fields, and (D) KL-regularized coherence calibration."
      },
      mainTable: {
        caption: "Table 4: Base-observer main baseline comparison under static-view correlated sensing (437 feasible episodes). S: Success, V: Violation, T: Timeout.",
        headers: ["Method", "N", "Success (S)↑", "Violation (V)↓", "Timeout (T)↓", "Success Steps"],
        rows: [
          ["TOAPP*", "437", "0.451", "0.014", "0.535", "35.70"],
          ["Single (K = 1)", "437", "0.927", "0.018", "0.055", "57.48"],
          ["Raw Fusion (K = 4)", "437", "0.954", "0.002", "0.043", "58.97"],
          ["CoherenceAware Fusion (K = 4)", "437", "0.975", "0.007", "0.018", "57.15"]
        ],
        highlightRow: 3
      },
      bibtex: `@inproceedings{huang2027coherence,
  title={Coherence-Aware Transition-Intent Fusion for Co-Safe LTL Planning under Uncertain Semantic Maps},
  author={Huang, Junyue and Ye, Bowen and Yin, Xiang},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2027}
}`
    },
    {
      id: "acmmm-mllm",
      title: "Mitigating Visual Degradation in MLLMs via Spatial-Spectral Visual Anchor Learning",
      authors: "Qianlong Yang, <strong>Bowen Ye</strong> (Second Author), et al.",
      venue: "ACM MM 2026 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "Second Author",
      category: "driving",
      featured: true,
      highlightZh: "CCF-A 多模态顶会 · CV-Bench +6.47% · MMVP +7.86%",
      highlightEn: "CCF-A Top Multimodal Conf. · CV-Bench +6.47% · MMVP +7.86%",
      tldrZh: "面向多模态智能体（MLLM Agent）底层视觉感知退化与幻觉痛点，提出空间-频域视觉锚点学习（SSVAL）与视觉锚点提示注入（VAPI）：在多模态大模型中间层引入空间与频域（FFT）双重表示对齐，显著强化 Agent 在长上下文指令微调后的细粒度视觉理解与空间定位能力（CV-Bench +6.47%、MMVP +7.86%）。",
      tldrEn: "Strengthens the visual perception backbone of Multimodal LLM Agents against representation drift and hallucination via Spatial-Spectral Visual Anchor Learning (SSVAL) and prompt injection, aligning intermediate spatial and FFT frequency features for major gains on fine-grained perception (CV-Bench +6.47%, MMVP +7.86%).",
      links: {
        paper: "https://arxiv.org/pdf/2608.01635.pdf",
        arxiv: "https://arxiv.org/abs/2608.01635"
      },
      mainFigure: {
        src: "figures/ssval-acmmm.png",
        caption: "Figure 3: Overview of SSVAL framework. Visual prompts combined with stride-sampled VFM features inject visual prior knowledge, paired with spatial and frequency-domain alignment in intermediate LLM layers."
      },
      mainTable: {
        caption: "Table 1 (arXiv:2608.01635): Comparison on six multimodal benchmarks across CLIP & SigLIP2 + Qwen2.5-7B.",
        headers: ["Method (Backbone)", "CV-Bench²ᴰ", "MMVP", "MMStar", "MME", "POPE", "MM-Bench"],
        rows: [
          ["Baseline (CLIP+7B)", "58.97%", "33.47%", "39.20%", "1743.56", "85.88%", "78.54%"],
          ["SSVAL (CLIP+7B, Ours)", "65.44%", "41.33%", "40.93%", "1822.72", "86.10%", "79.65%"],
          ["Baseline (SigLIP2+7B)", "69.82%", "52.67%", "43.73%", "1924.64", "88.53%", "82.01%"],
          ["SSVAL (SigLIP2+7B, Ours)", "71.14%", "55.33%", "44.87%", "1950.21", "88.67%", "82.65%"]
        ],
        highlightRow: 3
      },
      bibtex: `@inproceedings{yang2026mitigating,
  title={Mitigating Visual Degradation in MLLMs via Spatial-Spectral Visual Anchor Learning},
  author={Yang, Qianlong and Ye, Bowen and others},
  booktitle={Proceedings of the ACM International Conference on Multimedia (ACM MM)},
  year={2026},
  eprint={2608.01635},
  archivePrefix={arXiv}
}`
    },
    {
      id: "nahs-hyper",
      title: "Task and Motion Planning of Dynamic Systems using Hyperproperties for Signal Temporal Logics",
      authors: "First Author, <strong>Bowen Ye</strong> (Second Author), et al.",
      venue: "NAHS · SCI (IF 4.3)",
      venueTier: "journal",
      status: "Published",
      role: "Second Author",
      category: "robotics",
      featured: false,
      highlightZh: "Nonlinear Analysis: Hybrid Systems · 控制领域权威期刊 · HyperSTL",
      highlightEn: "Nonlinear Analysis: Hybrid Systems · SCI Journal (IF 4.3) · HyperSTL",
      tldrZh: "面向高安全性与无歧义要求的智能体任务与运动联合规划（TAMP），引入信号时序逻辑超性质（HyperSTL）同时规划多条关联轨迹集合，赋能具身与物理 Agent 在信息流安全、意图可辨识性等高阶多轨迹约束下完成复杂长程决策。",
      tldrEn: "Extends agent task and motion planning (TAMP) to HyperSTL hyperproperties over sets of trajectories, enabling embodied and physical agents to satisfy higher-order security, information-flow, and ambiguity-free planning constraints.",
      links: {
        paper: "https://arxiv.org/pdf/2509.02184.pdf",
        arxiv: "https://arxiv.org/abs/2509.02184"
      },
      bibtex: `@article{ye2025hyperproperties,
  title={Task and Motion Planning of Dynamic Systems using Hyperproperties for Signal Temporal Logics},
  author={First Author and Ye, Bowen and others},
  journal={Nonlinear Analysis: Hybrid Systems},
  year={2026},
  eprint={2509.02184},
  archivePrefix={arXiv}
}`
    },
    {
      id: "tmm-vlm",
      title: "Bidirectional Prototype-Reward Co-Evolution for Test-Time Adaptation of Vision-Language Models",
      authors: "Co-authors, <strong>Bowen Ye</strong> (Fourth Author)",
      venue: "IEEE TMM · CCF-A / SCI Q1",
      venueTier: "journal",
      status: "Published",
      role: "Fourth Author",
      category: "driving",
      featured: true,
      highlightZh: "CCF-A 类期刊 · SCI 1 区 · ImageNet OOD Avg 65.08% (ViT-B/16)",
      highlightEn: "CCF-A Journal · SCI Q1 · ImageNet OOD Avg 65.08% (ViT-B/16)",
      tldrZh: "面向开放世界分布偏移下的视觉-语言智能体在线感知适应问题，提出双向原型-奖励协同进化框架（BPRE）：无需标注数据与重训，在测试时通过相似度、置信度与多样性三维质量奖励动态演化视觉原型，显著提升多模态 Agent 在真实开放环境中的零样本泛化与鲁棒识别能力（ImageNet OOD Avg 65.08%）。",
      tldrEn: "Equips vision-language agents with label-free online perception adaptation under open-world distribution shifts: BPRE co-evolves visual prototypes at test time using similarity, confidence, and diversity quality rewards, improving zero-shot OOD robustness to 65.08% on ImageNet benchmarks.",
      links: {
        paper: "https://arxiv.org/pdf/2503.09394.pdf",
        arxiv: "https://arxiv.org/abs/2503.09394"
      },
      mainFigure: {
        src: "figures/bpre-tmm.png",
        caption: "Fig. 3: Overview of the proposed BPRE framework. A multi-dimensional reward module (similarity, confidence, diversity) guides visual cache and prototype evolution for residual logit refinement."
      },
      mainTable: {
        caption: "Table I (arXiv:2503.09394): Top-1 accuracy (%) under natural distribution shifts using CLIP-ViT-B/16.",
        headers: ["Method", "ImageNet", "IN-A", "IN-V2", "IN-R", "IN-S", "OOD Avg"],
        rows: [
          ["CLIP-ViT-B/16 (ICML'21)", "66.73", "47.87", "60.86", "73.98", "46.09", "57.20"],
          ["TPT (NeurIPS'22)", "68.98", "54.77", "63.45", "77.06", "47.94", "60.81"],
          ["TDA (CVPR'24)", "69.51", "60.11", "64.67", "80.24", "50.54", "63.89"],
          ["DPE (NeurIPS'24)", "71.91", "59.63", "65.44", "80.40", "52.26", "64.43"],
          ["BPRE (Ours)", "72.22", "60.67", "65.50", "80.68", "53.45", "65.08"]
        ],
        highlightRow: 4
      },
      bibtex: `@article{bpre2025tmm,
  title={Bidirectional Prototype-Reward Co-Evolution for Test-Time Adaptation of Vision-Language Models},
  author={Others and Ye, Bowen},
  journal={IEEE Transactions on Multimedia},
  year={2026},
  eprint={2503.09394},
  archivePrefix={arXiv}
}`
    },
    {
      id: "saga",
      title: "Principles that Guide, Actions that Inform: Agent Evolution via Knowledge Abstraction",
      authors: "<strong>Bowen Ye</strong>, Yongchao Xu, Junkai Ma, Xiang Yin, Wenzhao Li",
      venue: "Preprint",
      venueTier: "preprint",
      status: "Preprint",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "SAGA · ScienceWorld Avg 67.0 (Prompt) / 66.9 (SFT+GRPO) · SOTA",
      highlightEn: "SAGA · ScienceWorld Avg 67.0 (Prompt) / 66.9 (SFT+GRPO) · SOTA",
      tldrZh: "面向 LLM Agent 持续自进化与经验复用，提出经验驱动的分层知识抽象框架 SAGA：将 Agent 原始交互轨迹逐层提炼为元描述、可复用策略与高层经验原则，构建「知识抽象构建—记忆检索指导—原则约束动作重采样」闭环，在 ScienceWorld（67.0 / 66.9）与 ALFWorld 上超越 GPT-5.1、Claude-4-Sonnet 及 StraTA 等强基线。",
      tldrEn: "Proposes SAGA, a closed-loop self-evolution framework for LLM Agents that hierarchically distills raw interaction trajectories into meta descriptions, reusable strategies, and regulating principles—guiding retrieval and resampling invalid actions to achieve SOTA on ScienceWorld (67.0 / 66.9) and ALFWorld.",
      links: {
        paper: "https://arxiv.org/pdf/2610.06964.pdf",
        arxiv: "https://arxiv.org/abs/2610.06964"
      },
      mainFigure: {
        src: "figures/saga.png",
        caption: "Figure 2: Overview of SAGA, illustrating the closed-loop evolving process from hierarchical experience abstraction (Trajectories → Meta Descriptions → Strategies → Principles) to knowledge-guided decision making and action regulation."
      },
      mainTable: {
        caption: "Table 1 (arXiv:2610.06964): Main results on ScienceWorld across prompt-based (†) and training-based (*) paradigms.",
        headers: ["Method", "Measure", "Test-Cond", "Find", "Chem-Mix", "Lifespan", "Avg. ↑"],
        rows: [
          ["GPT-5.1†", "32.1", "46.5", "41.8", "69.6", "38.3", "43.0"],
          ["Claude-4-Sonnet†", "45.4", "54.7", "60.3", "45.6", "90.0", "57.4"],
          ["Ours (Qwen3.8-Max)†", "55.9", "62.2", "68.0", "100.0", "100.0", "67.0"],
          ["AgentGym-RL*", "24.5", "59.0", "65.9", "0.0", "66.7", "50.5"],
          ["StraTA*", "55.7", "54.4", "78.6", "16.3", "100.0", "63.5"],
          ["Ours (SFT+GRPO)*", "46.2", "63.6", "74.5", "69.6", "100.0", "66.9"]
        ],
        highlightRow: 5
      },
      bibtex: `@article{ye2026saga,
  title={Principles that Guide, Actions that Inform: Agent Evolution via Knowledge Abstraction},
  author={Ye, Bowen and Xu, Yongchao and Ma, Junkai and Yin, Xiang and Li, Wenzhao},
  journal={arXiv preprint arXiv:2610.06964},
  year={2026}
}`
    },
    {
      id: "dap",
      title: "DAP: A Discrete-token Autoregressive Planner for Autonomous Driving",
      authors: "<strong>Bowen Ye</strong>, Bin Zhang, Qiao Sun, Hang Zhao",
      venue: "Under Review · Preprint",
      venueTier: "preprint",
      status: "Under Review",
      role: "First Author",
      category: "driving",
      featured: true,
      highlightZh: "Shanghai Qi Zhi Institute · NAVSIM PDMS 90.0 · 120M Compact MoE",
      highlightEn: "Shanghai Qi Zhi Institute · NAVSIM PDMS 90.0 · 120M Compact MoE",
      tldrZh: "面向自动驾驶具身智能体（Autonomous Driving Agent）的端到端决策与环境演化建模，提出 120M 轻量级离散 Token 自回归规划器 DAP：结合 VQ-VAE BEV 环境离散化、自车动作 Token 与稀疏 MoE 解码器实现“世界演化预测 + 自车策略生成”联合自回归，并引入离线 RL（SAC-BC）对齐安全与舒适度目标，在 NAVSIM 闭环评测达 90.0 PDMS（Comfort 100.0，EP 86.8）。",
      tldrEn: "Presents DAP, a compact 120M-parameter autoregressive decision-making agent for autonomous driving that unifies VQ-VAE BEV world forecasting and discrete ego action generation via sparse MoE, refined with offline RL (SAC-BC) for safety and comfort to achieve 90.0 PDMS (100.0 Comfort, 86.8 EP) on closed-loop NAVSIM.",
      links: {
        paper: "https://arxiv.org/pdf/2511.13306.pdf",
        arxiv: "https://arxiv.org/abs/2511.13306"
      },
      mainFigure: {
        src: "figures/dap.png",
        caption: "Fig. 2: Overall architecture of DAP. Historical multi-modal inputs are tokenized (VQ-VAE for BEV, κ-a discretization for trajectory), then a decoder-only autoregressive Transformer with sparse MoE jointly predicts future BEV and ego trajectory tokens."
      },
      mainTable: {
        caption: "Table 3 (arXiv:2511.13306): Closed-loop performance on NAVSIM v1 PDMS (↑). C: Camera-only, C+L: Camera+LiDAR.",
        headers: ["Method", "Sensors", "NC↑", "DAC↑", "TTC↑", "C.↑", "EP↑", "PDMS↑"],
        rows: [
          ["UniAD (CVPR'23)", "C", "97.8", "91.9", "92.9", "100.0", "78.8", "83.4"],
          ["DiffusionDrive (CVPR'25)", "C+L", "98.2", "96.2", "94.7", "100.0", "82.2", "88.1"],
          ["MeanFuser (CVPR'26)", "C", "98.6", "97.0", "95.0", "100.0", "82.8", "89.0"],
          ["AutoVLA (NeurIPS'25)", "C", "98.4", "95.6", "98.0", "99.9", "81.9", "89.1"],
          ["ReCogDrive (arXiv'25)", "C", "98.2", "97.8", "95.2", "99.8", "83.5", "89.6"],
          ["Ours (DAP)", "C", "98.1", "97.9", "97.7", "100.0", "86.8", "90.0"]
        ],
        highlightRow: 5
      },
      bibtex: `@article{ye2025dap,
  title={DAP: A Discrete-token Autoregressive Planner for Autonomous Driving},
  author={Ye, Bowen and Zhang, Bin and Sun, Qiao and Zhao, Hang},
  journal={arXiv preprint arXiv:2511.13306},
  year={2025}
}`
    },
    {
      id: "reasonstl",
      title: "ReasonSTL: Bridging Natural Language and Signal Temporal Logic via Tool-Augmented Process-Rewarded Learning",
      authors: "<strong>Bowen Ye</strong>, et al.",
      venue: "Under Review · Preprint",
      venueTier: "preprint",
      status: "Under Review",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "用户意图形式化（Agent & Physical AI）· 本地 4B 模型超越 GPT-5.4 & Claude-Opus-4.7",
      highlightEn: "Formalizing User Intent (Agent & Physical AI) · Local 4B Outperforms GPT-5.4 & Claude-Opus-4.7",
      tldrZh: "将开放自然语言需求转化为面向虚拟 Agent 与 Physical AI（机器人/信息物理系统）的精确可验证 STL 任务规约，打通「人类自然语言指令 → 形式化目标约束 → 下游 Agent 安全求解」链路。结合显式多步推理、确定性数值/单位工具调用与结果有界过程奖励学习（Outcome-Bounded PRM），在双语评测集 STL-Bench 上以本地 4B 模型大幅超越 GPT-5.4、DeepSeek-V4 与 Claude-Opus-4.7。",
      tldrEn: "Bridges natural-language user intent and verifiable Signal Temporal Logic (STL) specifications for virtual-environment agents and Physical AI / cyber-physical systems. Combines explicit multi-step reasoning, deterministic numerical/unit tool calls, and outcome-bounded process-rewarded learning so a compact local 4B model substantially outperforms GPT-5.4, DeepSeek-V4, and Claude-Opus-4.7 on STL-Bench.",
      links: {
        paper: "https://arxiv.org/pdf/2605.06483.pdf",
        arxiv: "https://arxiv.org/abs/2605.06483"
      },
      mainFigure: {
        src: "figures/reasonstl.png",
        caption: "Figure 2: Overview of REASONSTL. Converts natural-language requirements into structured STL specifications through interleaved reasoning, deterministic tool execution, and outcome-bounded process rewards."
      },
      mainTable: {
        caption: "Table 4 (arXiv:2605.06483): Automatic evaluation on STL-BENCH (Formula Accuracy / Format Accuracy).",
        headers: ["Method", "Think / Tool", "EN Form.", "EN Fmt.", "CN Form.", "CN Fmt."],
        rows: [
          ["Qwen3-4B (Base)", "✗ / ✗", "0.070", "0.110", "0.090", "0.130"],
          ["GPT-5.4", "—", "0.220", "0.240", "0.190", "0.200"],
          ["Claude-Opus-4.7", "—", "0.260", "0.280", "0.270", "0.280"],
          ["DeepSeek-V4", "—", "0.310", "0.330", "0.270", "0.350"],
          ["ReasonSTL-Direct", "✗ / ✗", "0.420", "0.500", "0.330", "0.410"],
          ["ReasonSTL (Ours)", "✓ / ✓", "0.510", "0.560", "0.470", "0.490"]
        ],
        highlightRow: 5
      },
      bibtex: `@article{ye2026reasonstl,
  title={ReasonSTL: Bridging Natural Language and Signal Temporal Logic via Tool-Augmented Process-Rewarded Learning},
  author={Ye, Bowen and others},
  journal={arXiv preprint arXiv:2605.06483},
  year={2026}
}`
    }
  ],

  experiences: [
    {
      orgZh: "字节跳动 · 前沿技术领域人才计划（原筋斗云计划）",
      orgEn: "ByteDance · Frontier Tech Talent Program",
      roleZh: "算法研究实习生 · AutoWorkflow Memory（基于智能体的工作流自进化系统）",
      roleEn: "Algorithm Research Intern · AutoWorkflow Memory (Agentic Self-Evolving Workflow)",
      periodZh: "2026.11 – 至今",
      periodEn: "2026.11 – Present",
      location: "Shanghai / Beijing",
      impactZh: ["Accuracy +4.45pp", "Reject Recall +9.73pp", "Reject Precision +4.73pp", "线上 Recall +2pp / Prec +4pp"],
      impactEn: ["Accuracy +4.45pp", "Reject Recall +9.73pp", "Reject Precision +4.73pp", "Online Recall +2pp / Prec +4pp"],
      bulletsZh: [
        "AutoWorkflow 经验记忆闭环系统：主导设计并落地面向智能体工作流自进化的经验记忆系统，打通经验检索、跨任务复用、效果评估与增量更新的完整闭环。",
        "双向量表征与双路分层召回：基于 RCA（根因分析）与 Modification 双向量表征，设计任务类别（Family）与错误机制（Mechanism）双路分层召回；融合语义相似度、历史反馈及证据完整度进行联合排序，实现高效的跨 Policy 经验迁移。",
        "Subagent 记忆演化与防回归保护：引入独立 Subagent 完成执行轨迹抽象、语义去重、冲突检测与增量合并；结合 Beam Search 多分支探索与 Anchor 晋升保护机制，显著降低工作流迭代过程中的性能回归风险。",
        "显著实验与线上业务收益：在两项同版本 Benchmark 对照实验中，仅积累一期经验即实现平均 Accuracy +4.45pp、Reject Precision +4.73pp、Reject Recall +9.73pp；面向电商内容审核线上链路接入 Memory 架构后，实现线上 Recall +2.0pp、Precision +4.0pp。"
      ],
      bulletsEn: [
        "AutoWorkflow Experience Memory System: Led the design and deployment of an agentic self-evolving workflow memory system closing the loop across experience retrieval, reuse, evaluation, and incremental updates.",
        "Dual-Vector Representation & Hierarchical Recall: Built dual RCA (Root Cause Analysis) and Modification vector representations with two-way hierarchical recall over Task Family and Error Mechanism, combining semantic similarity, historical feedback, and evidence completeness for joint ranking and cross-policy transfer.",
        "Subagent Memory Evolution & Anti-Regression Safeguards: Introduced a dedicated subagent for trajectory abstraction, semantic deduplication, conflict detection, and incremental merging, paired with Beam Search multi-branch exploration and Anchor promotion safeguards to prevent iteration regressions.",
        "Verified Benchmark & Production Gains: Across two controlled same-version benchmarks after a single experience cycle, improved average Accuracy by +4.45pp, Reject Precision by +4.73pp, and Reject Recall by +9.73pp; online e-commerce moderation integration delivered +2.0pp Recall and +4.0pp Precision."
      ]
    },
    {
      orgZh: "阿里云智能存储团队",
      orgEn: "Alibaba Cloud · Intelligent Storage",
      roleZh: "Agent 算法研究实习生 · Mentor: 李文兆 & 马俊凯",
      roleEn: "Agent Algorithm Research Intern · Mentors: Wenzhao Li & Junkai Ma",
      period: "2026.01 – 2026.09",
      location: "Hangzhou / Shanghai",
      impactZh: ["AAAI 2027 一作", "MTEB Recall +3.0pp", "7 Benchmarks SOTA", "FSDP + RLHF / GRPO"],
      impactEn: ["AAAI 2027 First Author", "MTEB Recall +3.0pp", "7 Benchmarks SOTA", "FSDP + RLHF / GRPO"],
      bulletsZh: [
        "多维 DAG Agent Memory System：主导设计面向长程智能体的结构化记忆系统，基于有向无环图（DAG）对记忆节点进行分层表征与组织，通过 event、time、dense、sparse 多类型关系边刻画跨事件、跨时间关联，支持高效多跳检索与动态估值更新。",
        "混合检索路由与策略-记忆协同进化（CoEvo-Mem）：提出 Dense + Sparse 双路查询改写与先验引导残差路由器（Prior-guided Residual Router），动态分配多路检索权重，并通过交替优化闭环协同进化检索策略与记忆库，有效克服联合训练中的非平稳耦合难题；该记忆系统在 LoCoMo（81.71 Overall）、BFCL、LiveCodeBench、GPQA Diamond、MMMU Pro 等 7 个开源基准上全面取得同类模型 SOTA。",
        "大规模分布式后训练（FSDP + RLHF）：基于 Qwen 小模型从零搭建 FSDP 分布式 RLHF / 过程奖励后训练管线，针对检索改写、Rerank 与多跳推理开展业务后训练优化；在 MTEB 评测中 Recall 较调用 Qwen-Plus API 提升 +3.0pp，NDCG 与 MRR 同步提升。",
        "密集顶级科研产出：实习期间以第一作者录用 AAAI 2027（CCF-A）论文《CoEvo-Mem》，以第一作者完成《SAGA》（分层知识抽象）与《ReasonSTL》（本地 4B 超越 GPT-5.4 / Claude-Opus-4.7），并以共同第一作者完成长视频记忆协同进化论文《VideoEvolve》（已录用 ICLR 2027）。"
      ],
      bulletsEn: [
        "Multi-Relational DAG Memory System: Architected a scalable DAG-structured memory bank with typed event, temporal, dense, and sparse edges, supporting hierarchical memory representation, multi-hop traversal, and TD-style dynamic valuation updates.",
        "Hybrid Retrieval Routing & Co-Evolution (CoEvo-Mem): Designed dense/sparse query rewriting with a prior-guided residual router, alternating router updates and memory graph evolution to resolve non-stationarity—achieving SOTA across 7 open-source benchmarks including LoCoMo (81.71 Overall), BFCL, LiveCodeBench, GPQA Diamond, and MMMU Pro.",
        "Distributed Post-Training (FSDP + RLHF): Built an FSDP-based RLHF and process-reward post-training pipeline for compact Qwen models targeting query rewriting, reranking, and multi-hop reasoning, outperforming Qwen-Plus API by +3.0pp Recall on MTEB (with simultaneous NDCG/MRR gains).",
        "High-Impact Publications: First-authored CoEvo-Mem (AAAI 2027, CCF-A), SAGA, and ReasonSTL (4B local model surpassing GPT-5.4 & Claude-Opus-4.7), and co-first-authored VideoEvolve (ICLR 2027)."
      ]
    },
    {
      orgZh: "上海期智研究院",
      orgEn: "Shanghai Qi Zhi Institute",
      roleZh: "研究实习生 · PI: 赵行",
      roleEn: "Research Intern · PI: Prof. Hang Zhao",
      period: "2025.05 – 2026.01",
      location: "Shanghai",
      impactZh: ["一作论文 DAP", "NAVSIM PDMS 90.0", "120M Sparse MoE", "Offline RL (SAC-BC)"],
      impactEn: ["First-Author DAP", "NAVSIM PDMS 90.0", "120M Sparse MoE", "Offline RL (SAC-BC)"],
      bulletsZh: [
        "离散化自回归自动驾驶规划范式：聚焦端到端自动驾驶中的多模态决策与环境演化建模难题，独立探索离散 Token 自回归规划范式，以第一作者完成论文《DAP: A Discrete-token Autoregressive Planner for Autonomous Driving》（arXiv:2511.13306）。",
        "BEV 与自车轨迹联合离散建模（VQ-VAE + Sparse MoE）：结合 VQ-VAE BEV 语义离散化与 κ-a 轨迹离散表示，搭建带稀疏混合专家（Sparse MoE）层的 Decoder-Only 自回归 Transformer，联合预测未来环境演化与自车轨迹，提供时空对齐的稠密监督信号。",
        "离线强化学习闭环对齐（SAC-BC）：设计两阶段训练框架，在行为克隆预训练基础上引入离线强化学习（SAC-BC）微调以对齐安全性与舒适度目标；以 120M 轻量纯视觉模型在 NAVSIM v1 闭环评测达 90.0 PDMS（Comfort 100.0，EP 86.8），并在 nuPlan 多项开环指标达 SOTA。"
      ],
      bulletsEn: [
        "Discrete-Token Autoregressive Driving Paradigm: Pioneered discrete tokenization and autoregressive decision-making for end-to-end autonomous driving, first-authoring DAP (arXiv:2511.13306).",
        "Joint BEV & Trajectory Forecasting (VQ-VAE + Sparse MoE): Built a compact 120M-parameter decoder-only Transformer with sparse MoE layers operating on VQ-VAE BEV tokens and discrete κ-a trajectory tokens, delivering dense spatio-temporally aligned supervision.",
        "Offline RL Closed-Loop Alignment (SAC-BC): Introduced a two-stage BC + offline SAC-BC fine-tuning pipeline to optimize safety and ride comfort—achieving 90.0 PDMS (100.0 Comfort, 86.8 Ego Progress) on camera-only NAVSIM v1 and SOTA open-loop results on nuPlan."
      ]
    },
    {
      orgZh: "中国电信人工智能研究院 (TeleAI)",
      orgEn: "China Telecom AI Research (TeleAI)",
      roleZh: "具身智能研究员实习生",
      roleEn: "Embodied AI Research Intern",
      period: "2024.07 – 2025.01",
      location: "Shanghai",
      impactZh: ["四足机器狗 & 机械臂", "3D 可迭代技能库", "语音-大模型-真机闭环"],
      impactEn: ["Quadruped & Manipulator", "3D Iterative Skill Library", "Voice-to-Robot Closed Loop"],
      bulletsZh: [
        "具身智能规划与真机控制研发：深入参与四足机器狗与机械臂的具身智能系统开发，打通自然语言高层语义理解、长程任务序列规划与底层运动原语执行的完整闭环。",
        "3D 场景下的 LLM 可迭代技能库：面向复杂 3D 物理交互环境，构建基于大语言模型的可扩展、可迭代动作技能库（Skill Library），将开放域语言指令自动分解并映射为可执行、可组合的机器人动作序列与底层接口调用。",
        "多模态语音-大模型-真机端到端集成：系统集成科大讯飞语音识别（ASR）与中国电信星辰大模型（TeleChat），串联实时语音输入、意图解析、任务编排与机器狗真机控制，落地低延迟自然语言驱动的具身交互系统。"
      ],
      bulletsEn: [
        "Embodied Planning & Real-Robot Control: Developed end-to-end embodied AI pipelines for quadruped robots and robotic manipulators, bridging high-level language understanding, task sequence planning, and low-level motion primitives.",
        "LLM-Driven Iterative 3D Skill Library: Architected an extensible, self-iterating skill library for 3D manipulation and navigation scenarios, decomposing open-ended instructions into executable robot action sequences and API calls.",
        "Voice-LLM-Robot System Integration: Integrated iFLYTEK ASR with China Telecom's TeleChat LLM to build a low-latency, voice-driven real-robot interaction pipeline from speech input to quadruped execution."
      ]
    }
  ],

  education: [
    {
      schoolZh: "上海交通大学 (Shanghai Jiao Tong University)",
      schoolEn: "Shanghai Jiao Tong University (SJTU)",
      degreeZh: "控制科学与工程 · 硕士研究生",
      degreeEn: "M.S. in Control Science and Engineering",
      periodZh: "2025.09 – 2027.06（预计）",
      periodEn: "2025.09 – 2027.06 (Expected)",
      detailZh: "导师：殷翔教授（自动化与感知学院副院长） · GPA: 3.89 / 4.0（排名前 10%）",
      detailEn: "Advisor: Prof. Xiang Yin (Vice Dean, School of Automation and Intelligent Sensing) · GPA: 3.89 / 4.0 (Top 10%)"
    },
    {
      schoolZh: "上海交通大学 (Shanghai Jiao Tong University)",
      schoolEn: "Shanghai Jiao Tong University (SJTU)",
      degreeZh: "自动化（IEEE 试点班）— 数学与应用数学 · 理工双学位本科",
      degreeEn: "Dual B.S. in Automation (IEEE Honor Class) & Mathematics and Applied Mathematics",
      periodZh: "2021.09 – 2025.06",
      periodEn: "2021.09 – 2025.06",
      detailZh: "GPA: 3.969 / 4.3（排名 2 / 31，前 10%）· 自感学院 2025 届本科生毕业典礼学生代表发言",
      detailEn: "GPA: 3.969 / 4.3 (Rank 2 / 31, Top 10%) · Valedictorian Speaker, Class of 2025"
    }
  ],

  honors: [
    {
      titleZh: "国家奖学金",
      titleEn: "National Scholarship",
      ratioZh: "Top 1%–2% · 国家级",
      ratioEn: "Top 1%–2% · National",
      year: "National Scholarship",
      tier: "gold"
    },
    {
      titleZh: "上海交通大学校长奖",
      titleEn: "SJTU President's Award",
      ratioZh: "校级荣誉",
      ratioEn: "University Honor",
      year: "SJTU President's Award",
      tier: "gold"
    },
    {
      titleZh: "自感学院 2025 届毕业典礼学生代表发言",
      titleEn: "Valedictorian Speaker, Class of 2025 Commencement",
      ratioZh: "1 / ~250（全院同届）",
      ratioEn: "1 / ~250 (School Cohort)",
      year: "Valedictorian",
      tier: "gold"
    },
    {
      titleZh: "ABB 杜曼奖学金",
      titleEn: "ABB Duman Scholarship",
      ratioZh: "约 5 / 4,000+（全校工科）",
      ratioEn: "~5 / 4,000+ (University-Wide)",
      year: "Corporate Fellowship",
      tier: "gold"
    },
    {
      titleZh: "上海交通大学优秀毕业生",
      titleEn: "Outstanding Graduate of SJTU",
      ratioZh: "Top 10% · 校级荣誉",
      ratioEn: "Top 10% · University",
      year: "Outstanding Graduate",
      tier: "accent"
    },
    {
      titleZh: "蒋氏奖学金",
      titleEn: "Chandler-Chi Family Scholarship",
      ratioZh: "少数名额 / ~1,600（原电院同届）",
      ratioEn: "Select Few / ~1,600 (SEIEE Cohort)",
      year: "Alumni Scholarship",
      tier: "accent"
    },
    {
      titleZh: "上海交大 B 类奖学金 ×2 · C 类奖学金 ×1",
      titleEn: "SJTU Academic Excellence Scholarship (Class B ×2, Class C ×1)",
      ratioZh: "校级学业优秀 · 多次获奖",
      ratioEn: "Multi-Year Merit Award",
      year: "Academic Excellence",
      tier: "silver"
    },
    {
      titleZh: "上海交通大学三好学生",
      titleEn: "SJTU Merit Student",
      ratioZh: "校级综合荣誉",
      ratioEn: "University Honor",
      year: "Merit Student",
      tier: "silver"
    },
    {
      titleZh: "上海交通大学优秀团员",
      titleEn: "SJTU Outstanding Youth League Member",
      ratioZh: "校级荣誉称号",
      ratioEn: "University Honor",
      year: "Leadership Honor",
      tier: "silver"
    },
    {
      titleZh: "汤臣倍健营养支教计划全国优秀团队 & 最佳视频奖",
      titleEn: "By-Health National Volunteer Teaching Program: Outstanding Team & Best Video",
      ratioZh: "全国级社会实践奖项",
      ratioEn: "National Award",
      year: "Social Practice",
      tier: "silver"
    }
  ],

  skills: {
    languages: ["Python", "C++", "MATLAB"],
    frameworks: ["PyTorch", "TensorFlow", "FSDP / RLHF", "vLLM / Transformers"],
    robotics: ["ROS / Gazebo", "RViz", "Signal Temporal Logic", "Linux", "LaTeX"]
  }
};

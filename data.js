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
      subZh: "CCF-A ×7（含 ICLR×2 / AAAI×2 / NeurIPS）· ICRA · AAMAS",
      subEn: "CCF-A ×7 (ICLR×2 / AAAI×2 / NeurIPS) · ICRA · AAMAS"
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
      tldrZh: "面向长程 LLM Agent 记忆系统中「检索策略优化」与「记忆库结构演化」长期割裂的痛点，提出闭环协同进化框架 CoEvo-Mem。在冻结主干回答模型的前提下，构建融合 Dense、Sparse 与时间关系的类型化关系记忆图，并设计先验引导残差路由器对混合查询进行动态加权；通过交替执行“固定记忆优化路由”与“固定路由演化记忆”有效打破联合训练的非平稳耦合，实现 Agent 记忆检索、经验估值与结构更新的端到端自优化。在 OS 交互（LLAB）、代码（LiveCodeBench）、多模态（MMMU Pro）、科学问答（GPQA Diamond）、工具调用（BFCL）及长程对话记忆（LoCoMo 81.71）等 6 大基准全面取得 SOTA。",
      tldrEn: "Addresses the longstanding disconnect between retrieval-policy optimization and memory-bank evolution in long-horizon LLM Agents via CoEvo-Mem, a closed-loop co-evolution framework. Keeping the answering LLM frozen, it pairs a typed relational memory graph (dense, sparse, and temporal edges) with a prior-guided residual router that dynamically weights hybrid query rewrites. By alternating router updates and trajectory-conditioned memory graph evolution, it mitigates non-stationarity and unifies retrieval, valuation, and structural updates—achieving SOTA across six diverse agent benchmarks (LLAB, LiveCodeBench, MMMU Pro, GPQA Diamond, BFCL) and 81.71 Overall on LoCoMo QA.",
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
      tldrZh: "面向固定基座大模型权重下的 LLM Agent 长期行为演化与多智能体协作难题，提出可控多时间尺度框架 TriEvo。框架将影响 Agent 决策的三类信息载体显式解耦：跨代持久化的性格先验（Soul/OCEAN）、单次生命周期内动态更新并重置的短期交互记忆（Memory），以及跨代重组与变异的自然语言策略规则（Strategy），从而能够在不改动模型参数的前提下精准拆解“信息持久化方式”与“先验-策略耦合”对 Agent 行为的影响。在 4 个主流大模型后端与 4,500 轮多智能体交互实验中，系统验证了三通道配置对群体累积适应度的显著增益，以及打乱策略-先验配对对 Agent 探索行为轨迹的稳定定向效应。",
      tldrEn: "Investigates long-horizon behavioral evolution and multi-agent coordination under fixed LLM weights through TriEvo, a controlled multi-timescale framework. It explicitly decouples three adaptive information carriers—heritable persona priors (Soul/OCEAN), resettable within-episode interaction Memory, and transferable natural-language Strategy rules—enabling controlled interventions on information persistence and prior-strategy coupling without parameter updates. Across 4 LLM backends and 4,500 simulated generations, TriEvo demonstrates how channel configurations drive cumulative cooperative fitness and how disrupting shared-parent Soul–Strategy pairing consistently alters agent exploration trajectories.",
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
      id: "videoevolve",
      title: "VideoEvolve: Co-Evolving Memory and Retrieval for Long Video Understanding",
      authors: "Yongchao Xu*, <strong>Bowen Ye*</strong> (Co-First Author), Jiefeng Gan, Junkai Ma, Wenzhao Li, Sen Tao, Yi Wei, Jiawei Liu",
      venue: "ICLR 2027 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "Co-First Author",
      category: "agent",
      featured: true,
      highlightZh: "CCF-A 顶会 · VideoEvolve-8B · LongVideoBench 70.2% · LVBench 58.9%",
      highlightEn: "CCF-A Top Conf. · VideoEvolve-8B · LongVideoBench 70.2% · LVBench 58.9%",
      tldrZh: "面向多模态长程 Agent 在长视频理解中“静态记忆构建与检索策略脱节、长上下文信息过载”的核心瓶颈，提出记忆与检索交替协同进化框架 VideoEvolve。框架通过交替 Agentic RL 联合训练 Memory Evolver（自主决定观察哪些片段、补充什么结构化记忆）与 Retrieval Evolver（自主决定何时检索、回看原始视频与推理作答），并引入瓶颈感知进化反馈（BEF）与能力前沿反馈（CEF）动态诊断下一轮演化重点。凭借仅 8B 检索骨干，VideoEvolve 在 VideoMME（68.4/73.9）、LongVideoBench（70.2）、LVBench（58.9/76.7）、MLVU（72.4）与 MMVU（75.1）六大长视频基准全面刷新开源 SOTA。",
      tldrEn: "Tackles the disconnect between static video memory construction and retrieval policies in multimodal long-horizon agents via VideoEvolve, an alternating Agentic RL framework. It co-evolves a Memory Evolver (learning what temporal regions to observe and remember) and a Retrieval Evolver (learning how to search, revisit raw frames, and reason), guided by Bottleneck-Aware (BEF) and Capability-Aware Evolution Feedback (CEF) to steer each cycle's focus. With an 8B retrieval backbone, VideoEvolve achieves open-source SOTA across all six long-video benchmarks (VideoMME 68.4/73.9, LongVideoBench 70.2, LVBench 58.9, MLVU 72.4, MMVU 75.1).",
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
      id: "feedback-stl",
      title: "Feedback Makes Perfect: A Closed-Loop Framework for NL-to-STL Translation",
      authors: "<strong>Bowen Ye</strong>, Xiang Yin",
      venue: "ICLR 2027 · CCF-A",
      venueTier: "top-conf",
      status: "Accepted",
      role: "First Author",
      category: "agent",
      featured: true,
      highlightZh: "CCF-A 顶会 · 用户零门槛 NL 闭环核验（虚拟 Agent & Physical AI）· Accuracy 89.0% → 99.2%",
      highlightEn: "CCF-A Top Conf. · NL-Only Closed-Loop Recheck for Agents & Physical AI · 89.0% → 99.2%",
      tldrZh: "面向虚拟环境 Agent 与强安全约束 Physical AI（具身机器人、自动驾驶等）落地时的“人类模糊指令难以直接转化为精确可执行目标”痛点，提出面向 NL-to-STL 的闭环反馈形式化框架。框架的核心设计在于让用户始终停留在熟悉的自然语言（NL）领域、实现零形式化语法门槛：系统先将需求翻译为可校验的信号时序逻辑（STL）公式，再回译为自然语言供用户核验与反馈修正——我们认为执行前的轻量核验（recheck）成本极低，而在昂贵的仿真或物理执行中途才发现目标偏差并重跑（re-run）代价极高。在 500 条专家需求评测中，闭环反馈使全部 7 个模型准确率显著跃升，其中 Qwen3.7-Max 从 89.0% 提升至 99.2%。",
      tldrEn: "Tackles the ambiguity gap between open-ended human instructions and verifiable goals for both virtual-environment agents and safety-critical Physical AI systems via a closed-loop NL-to-STL framework. Its core design keeps users entirely within their familiar natural-language domain (zero formal-methods barrier) by back-translating generated Signal Temporal Logic (STL) formulas into NL for interactive verification and refinement—leveraging the key systems insight that upfront rechecking is cheap whereas catching specification errors mid-execution and re-running is prohibitively expensive. On 500 expert requirements, simulated user feedback lifts accuracy across all 7 LLMs, pushing Qwen3.7-Max from 89.0% to 99.2%.",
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
      tldrZh: "面向具身智能体（Embodied Agent）中「感知模块」与「符号规划模块」长期割裂、导致误差累积与动态场景适应性差的痛点，提出端到端感知-规划架构 S-MSP。模型将复杂信号时序逻辑（STL）任务公式解析为带时间区间的抽象语法树（AST）算子 Token，并结合多视角视觉特征与位姿上下文，通过结构感知混合专家（Mixture-of-Experts）路由至不同逻辑算子专家，直接自回归生成满足时序逻辑与安全约束的可执行轨迹。该方法使具身 Agent 无需手工建图与离散化即可完成组合式复杂任务，在 ID 测试集达到 88.00% 成功率（较基线提升 +10.12pp），并在未见 OOD 场景展现出显著泛化优势。",
      tldrEn: "Bridges the traditional separation between perception and symbolic task planning in Embodied Agents via S-MSP, an end-to-end structure-aware Mixture-of-Experts planner. It parses complex Signal Temporal Logic (STL) task specifications into temporally anchored AST operator tokens and fuses them with multi-view visual features and pose context, routing tokens to operator-specific experts to autoregressively decode safe, STL-compliant trajectories directly from raw images. Eliminating manual map discretization, S-MSP boosts in-distribution success to 88.00% (+10.12pp over baseline) while improving generalization across unseen OOD layouts.",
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
      tldrZh: "面向有状态多智能体团队（Stateful Agent Teams）在动态并发执行中“规划时合法、派发时环境或预算已变更”的系统级难题，提出谓词验证残差任务分配框架 TASA。框架在 LLM 提案与真实工具调用之间建立显式执行契约：通过类型化执行列与覆盖优先两阶段分配确保必做任务零遗漏，借助只追加持久化回执账本严格区分历史证据与当前授权，并利用 8 个纯谓词的依赖版本缓存与原子化单次派发凭证（Single-Use Ticket）在临界区内完成增量重验与资源预留。在 24 图并发评测中将谓词评估从 3,328 次降至 1,792 次（-46%）且实现零未授权启动，在实时 API 服务与故障恢复场景均达成 12/12 满完成率且 Token 消耗较 Two-call 降低 62%–64%。",
      tldrEn: "Solves the state-drift and concurrency safety problem in Stateful Multi-Agent Teams—where plans valid at proposal time become stale before tool invocation—through TASA, a predicate-validated residual allocation contract. Between LLM proposals and real execution, TASA enforces coverage-first joint allocation over typed columns, separates historical evidence from current authorization via an append-only receipt ledger, and performs dependency-aware incremental predicate revalidation with atomic single-use dispatch tickets. Across 24-graph concurrent studies, caching cuts predicate evaluations from 3,328 to 1,792 (-46%) with zero unauthorized starts, while live-service Base and Recovery cohorts both achieve 12/12 completion at 62%–64% lower token cost than Two-call.",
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
      tldrZh: "面向具身智能体与物理世界 Agent（Physical AI）在动态未知环境中运行时安全监控开销高、且难以获取精确动力学模型的痛点，提出无模型自触发预测监控护栏 STEM。框架利用历史轨迹与场景语义训练神经预测器，结合共形预测（Conformal Prediction）构造具备 1−α 有限样本统计安全覆盖保证的未来可达集，并引入 f-散度模糊球抵御自触发采样引入的分布偏移，从而在每次决策时联合判断“继续执行还是安全停机”以及“下一次何时观测”。该方法在毫秒级延迟下显著降低 Agent 运行时感知与监控触发频率，同时保持与高频均匀监控相当的安全保障水平。",
      tldrEn: "Introduces STEM, a model-free self-triggered runtime safety guardrail for embodied and Physical AI agents operating without white-box dynamics models. Combining neural trajectory forecasting with Conformal Prediction, STEM constructs short-horizon reachable sets with finite-sample (1−α) safety coverage guarantees and robustifies them against non-exchangeable distribution shifts via f-divergence ambiguity balls. At each step, the agent jointly decides safety actions (continue vs. stop) and optimal next-observation timing, matching baseline safety at millisecond latency with drastically fewer monitoring triggers.",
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
      tldrZh: "面向非完全协作多智能体系统（Multi-Agent Systems）中“主 Agent 无法直接控制其他自治 Agent，但仍需达成系统级长程目标”的协同难题，提出影响力规划（Influential Planning）框架。区别于传统强中心化协作或纯对抗博弈假设，该方法面向遵循各自 co-safe LTL 任务规约的领导者与跟随者 Agent，通过显式建模跟随者的可行任务空间并预判其理性响应策略，为领导者合成既保留跟随者自身可行路径、又能通过环境与交互耦合间接引导其行为的规划方案，使“他者助力”自然且必然地保障整体复杂时序任务的完成。",
      tldrEn: "Addresses strategic coordination in autonomous Multi-Agent Systems where a leader agent lacks direct control over a rational follower, each governed by individual co-safe LTL task specifications. Moving beyond strictly cooperative or purely adversarial assumptions, Influential Planning anticipates the follower's rational responses and synthesizes a leader policy that preserves feasible pathways for the follower while implicitly steering its behavior so that any rational follower execution guarantees satisfaction of the leader's system-level temporal logic objective.",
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
      tldrZh: "面向多智能体团队（Multi-Agent Teams）在复杂任务编排中既要满足全局时序逻辑规范、又要兼顾成员间任务优先级与安全顺序约束的调度难题，提出带排序约束的多智能体时序逻辑任务规划方法。框架将团队级 LTL 协同目标与个体级目标函数相对排序约束统一纳入形式化规划问题，解决了多 Agent 并行执行中常见的资源争用、优先权冲突与隐式安全顺序违背问题，为异构多智能体团队提供高效、可验证的分层协作调度能力。",
      tldrEn: "Tackles priority-aware task allocation and coordination for Multi-Agent Teams operating under team-level LTL specifications alongside explicit relative ordering constraints across individual agents' objectives. By unifying global temporal logic synthesis with inter-agent priority and security-aware ordering requirements, the framework prevents priority inversions and enables scalable, verifiable hierarchical coordination.",
      links: {},
      bibtex: `@inproceedings{ye2024prioritize,
  title={Prioritize Team Actions: Multi-Agent Temporal Logic Task Planning with Ordering Constraints},
  author={Ye, Bowen and Zhao, Jianing and Li, Shaoyuan and Yin, Xiang},
  booktitle={IEEE International Conference on Automation Science and Engineering (CASE)},
  year={2024}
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
      tldrZh: "面向部分可观测不确定语义环境中具身规划 Agent 容易因“过早坍缩到单一错误 MAP 地图假设”而陷入死循环或超时失败的痛点，提出一致性感知状态转移-意图融合在线规划器。框架将语义后验概率保留在自动机状态转移层面，通过有限 Top-K 转移意图抽象同时维护多个可行任务分支并执行风险门控 Dijkstra 规划；当多意图拉扯导致探索停滞时，利用基于近期物理进展的 KL 正则化在线校准动态重分配意图权重，既避免草率承诺又高效消解冲突。在随机障碍与房间拓扑地图评测中，将任务成功率提升至 97.5%（远超 TOAPP* 的 45.1%），并将超时率压降至 1.8%。",
      tldrEn: "Resolves premature MAP-commitment failures in embodied agents executing co-safe LTL tasks under uncertain, static-view semantic maps via Coherence-Aware Transition-Intent Fusion. Instead of collapsing beliefs into a single point semantic map, the planner preserves automaton-relevant uncertainty through a finite top-K transition-intent abstraction with risk-gated Dijkstra fields, and applies a KL-regularized online calibration step driven by recent physical progress whenever competing intents cause stagnation. Across random-obstacle and room-grid benchmarks, it boosts task satisfaction to 97.5% (vs. 45.1% for TOAPP*) while cutting timeouts to 1.8%.",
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
      tldrZh: "面向多模态大模型智能体（MLLM Agent）在视觉指令微调与深层推理中普遍存在的“视觉特征漂移、细粒度感知退化与幻觉频发”痛点，提出空间-频域视觉锚点学习（SSVAL）与视觉锚点提示注入（VAPI）。该方法将视觉基础模型（VFM）的步长采样先验注入可学习视觉锚点提示中，并在 LLM 中间层同时施加多尺度空间对齐与基于 FFT 的高低频频域对齐约束，仅引入 5.25M 额外参数即显著稳固多模态 Agent 的底层视觉感知表征。在 CLIP 与 SigLIP2 + Qwen2.5-7B 底座上的六大权威多模态基准全面提升，其中 CV-Bench²ᴰ 提升 +6.47%、MMVP 提升 +7.86%。",
      tldrEn: "Addresses visual representation drift and perceptual degradation in Multimodal LLM Agents after instruction tuning through Spatial-Spectral Visual Anchor Learning (SSVAL) and Visual Anchor Prompt Injection (VAPI). By injecting stride-sampled Vision Foundation Model priors into learnable anchor prompts and imposing auxiliary multi-scale spatial plus FFT frequency-domain alignment in intermediate LLM layers (adding only 5.25M parameters), SSVAL strengthens fine-grained visual grounding across six multimodal benchmarks—delivering +6.47% on CV-Bench²ᴰ and +7.86% on MMVP for CLIP+Qwen2.5-7B.",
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
      tldrZh: "面向高安全性与强可解释性场景下智能体任务与运动联合规划（TAMP）无法仅凭单条轨迹刻画全局规范的局限，引入面向信号时序逻辑的超性质（HyperSTL）规划框架。该方法突破传统单轨迹满足性约束，支持智能体同时对多条执行轨迹集合之间的关联关系进行形式化建模与求解，从而赋能具身与物理智能体在信息流保密、抗观测混淆、无歧义意图表达等高阶系统级安全规范下完成复杂长程任务决策。",
      tldrEn: "Overcomes the single-trajectory limitation of conventional agent task and motion planning (TAMP) by introducing HyperSTL, extending Signal Temporal Logic to hyperproperties over sets of trajectories. By formalizing relational constraints across multiple execution paths simultaneously, the framework enables embodied and physical agents to synthesize complex long-horizon plans satisfying higher-order security, information-flow, and ambiguity-free specifications.",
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
      tldrZh: "面向视觉-语言智能体（VLM Agent）部署在开放动态环境中遭遇严重分布偏移、且无法获取源域数据或目标域标注的在线感知难题，提出双向原型-奖励协同进化测试时自适应框架 BPRE。框架设计了融合相似度、置信度与多样性三个维度的质量感知奖励模块（MQRM），在推理阶段动态评估无标注测试样本质量并驱动视觉缓存与类别原型双向协同进化，结合残差 Logit 细化有效缓解文本先验偏差。在 ImageNet 及其四大自然分布偏移基准上，以 CLIP-ViT-B/16 取得 65.08% OOD 平均准确率，显著增强多模态 Agent 的开放世界零样本鲁棒性。",
      tldrEn: "Equips Vision-Language Agents with label-free online perception adaptation under severe open-world distribution shifts via BPRE, a Bidirectional Prototype-Reward Co-Evolution framework. Combining a Multi-dimensional Quality-aware Reward Module (similarity, confidence, and diversity) with dynamic visual cache and prototype co-evolution plus residual logit refinement, BPRE mitigates text-prior bias without source data or target labels—achieving 65.08% OOD average accuracy on CLIP-ViT-B/16 across ImageNet distribution-shift benchmarks.",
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
      tldrZh: "面向 LLM Agent 在复杂长程交互任务中“仅靠堆叠原始轨迹上下文难以泛化、缺乏高层行为约束”的自进化瓶颈，提出经验驱动的分层知识抽象框架 SAGA。框架将 Agent 执行产生的原始交互轨迹逐层抽象为情景元描述、可复用过程策略与高层经验原则，构建「经验抽象构建—记忆检索指导—原则约束动作校验与重采样」的完整自进化闭环，在决策时若候选动作违背已习得原则即触发重采样纠偏。在 ScienceWorld 与 ALFWorld 两大交互式 Agent 基准上，Prompt 范式（67.0）与 SFT+GRPO 训练范式（66.9）均全面超越 GPT-5.1、Claude-4-Sonnet 与 StraTA 等强基线。",
      tldrEn: "Addresses the generalization bottleneck of raw-trajectory memory in self-evolving LLM Agents through SAGA, a closed-loop experience-grounded knowledge abstraction framework. SAGA hierarchically distills raw agent trajectories into episodic meta descriptions, reusable procedural strategies, and high-level regulating principles—guiding memory retrieval during execution while actively auditing candidate actions and resampling whenever acquired principles are violated. On ScienceWorld and ALFWorld, both prompt-based (67.0) and SFT+GRPO training-based (66.9) SAGA variants substantially outperform GPT-5.1, Claude-4-Sonnet, and StraTA.",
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
      tldrZh: "面向自动驾驶具身智能体（Autonomous Driving Agent）中纯轨迹回归监督稀疏、难以耦合环境动态演化的核心挑战，提出仅 120M 参数的紧凑型离散 Token 自回归规划器 DAP。框架利用 VQ-VAE 将鸟瞰图（BEV）语义与自车 κ-a 动作统一编码为离散 Token，通过带稀疏混合专家（Sparse MoE）层的 Decoder-Only 自回归 Transformer 联合预测未来环境演化与自车动作序列，提供时空对齐的稠密监督信号；并在行为克隆预训练之上引入离线强化学习（SAC-BC）微调对齐安全性与舒适度目标。在纯视觉 NAVSIM v1 闭环评测中以轻量参数取得 90.0 PDMS（Comfort 100.0，EP 86.8），并在 nuPlan 多项开环指标刷新 SOTA。",
      tldrEn: "Tackles sparse trajectory supervision and weak environment-dynamics coupling in Autonomous Driving Agents with DAP, a compact 120M-parameter discrete-token autoregressive planner. Unifying VQ-VAE BEV environment tokens and discrete κ-a ego action tokens inside a sparse-MoE decoder-only Transformer, DAP jointly forecasts future scene evolution and ego trajectories for dense spatio-temporally aligned supervision, followed by offline RL (SAC-BC) fine-tuning for safety and ride comfort. On camera-only closed-loop NAVSIM v1, DAP reaches 90.0 PDMS (100.0 Comfort, 86.8 Ego Progress) alongside SOTA open-loop nuPlan performance.",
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
      tldrZh: "面向虚拟 Agent 与 Physical AI（机器人及信息物理系统）中“将含数值计算、单位换算与嵌套时序约束的自然语言指令精准形式化为可执行 STL 规约”的落地难题，提出工具增强过程奖励学习框架 ReasonSTL。为摆脱商用大模型 API 的延迟、成本与数据隐私束缚，框架赋能本地轻量级开源模型执行显式多步推理并调用确定性工具（时长解析、单位换算、数学求值与时间差计算），将中间结果组装为结构化 JSON-Tree STL 公式，并引入结果有界过程奖励学习（Outcome-Bounded PRM）对合法推理前缀与工具调用轨迹施加细粒度监督。在自建双语基准 STL-Bench 上，本地 4B 模型（EN 0.510 / CN 0.470）大幅超越 GPT-5.4、DeepSeek-V4 与 Claude-Opus-4.7。",
      tldrEn: "Solves computation-heavy NL-to-STL intent formalization for virtual agents and Physical AI / cyber-physical systems without relying on costly, high-latency commercial APIs. ReasonSTL equips compact local open-source LLMs with explicit multi-step reasoning, deterministic tool calls (duration parsing, unit conversion, arithmetic evaluation, time-difference calculation), and structured JSON-tree STL synthesis, trained via Outcome-Bounded Process-Rewarded Learning to supervise valid reasoning prefixes and tool trajectories. On the bilingual STL-Bench, our local 4B model (0.510 EN / 0.470 CN) dramatically outperforms GPT-5.4, DeepSeek-V4, and Claude-Opus-4.7.",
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

/**
 * Shun Iwase
 * Central site configuration and 14 verified publications.
 */

export const SITE_CONFIG = {
  defaultTitle: "Shun Iwase",
  socials: {
    x: "https://x.com/s1wase",
    github: "https://github.com/sh8",
    scholar: "https://scholar.google.com/citations?user=XP3hIDUAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/shun-iwase-03139a151/",
  },
};

export const PUBLICATIONS = [
  {
    year: "2026",
    title: "UniFlow: A Unified Multi-Modal Policy for Robot Manipulation",
    authors:
      "Ge Yan, Shun Iwase, Yuzhi Fan, Dieter Fox, Sergey Zakharov, Katherine Liu",
    venue: "CoRL 2026",
    category: "robotics",
    links: [
      { label: "project", url: "https://geyan21.github.io/UniFlow/" },
      { label: "paper", url: "https://geyan21.github.io/works/uniflow/paper.pdf" },
      { label: "code", url: "https://github.com/geyan21/UniFlow" },
    ],
  },
  {
    year: "2026",
    title:
      "VLA Foundry: A Unified Framework for Training Vision-Language-Action Models",
    authors:
      "Jean Mercat, Sedrick Keh, Kushal Arora, Isabella Huang, Paarth Shah, Haruki Nishimura, Shun Iwase, Katherine Liu",
    venue: "arXiv",
    category: "robotics",
    links: [
      { label: "project", url: "https://tri-ml.github.io/vla_foundry/" },
      { label: "paper", url: "https://arxiv.org/abs/2604.19728" },
      { label: "code", url: "https://github.com/TRI-ML/vla_foundry" },
    ],
  },
  {
    year: "2026",
    title: "RAIDEN: A Toolkit for Policy Learning with YAM Bimanual Robot Arms",
    authors:
      "Shun Iwase, Patrick Miller, Jonathan Yao, Krishna Murthy Jatavallabhula, Sergey Zakharov",
    venue: "TRI-ML",
    category: "robotics",
    links: [
      { label: "project", url: "https://tri-ml.github.io/raiden/" },
      { label: "code", url: "https://github.com/TRI-ML/raiden" },
    ],
  },
  {
    year: "2026",
    title: "AnyView: Synthesizing Any Novel View in Dynamic Scenes",
    authors:
      "Basile Van Hoorick, Dian Chen, Shun Iwase, Pavel Tokmakov, Muhammad Zubair Irshad, Igor Vasiljevic, Swati Gupta, Fangzhou Cheng, Sergey Zakharov, Vitor Campagnolo Guizilini",
    venue: "ECCV 2026",
    category: "vision",
    links: [
      { label: "project", url: "https://tri-ml.github.io/AnyView/" },
      { label: "pdf", url: "https://tri-ml.github.io/AnyView/AnyView.pdf" },
    ],
  },
  {
    year: "2026",
    title:
      "A Careful Examination of Large Behavior Models for Multitask Dexterous Manipulation",
    authors: "TRI LBM Team",
    venue: "Science Robotics",
    category: "robotics",
    links: [
      { label: "project", url: "https://toyotaresearchinstitute.github.io/lbm1/" },
      { label: "paper", url: "https://arxiv.org/abs/2507.05331" },
    ],
  },
  {
    year: "2025",
    title: "Leveraging Geometric Priors for Robust Robotic Manipulation",
    subtitle: "(incl. GeoFlow)",
    authors: "Shun Iwase",
    venue: "CMU Ph.D. Thesis",
    category: "robotics",
    note: "CMU-RI-TR-25-97",
    links: [],
  },
  {
    year: "2025",
    title:
      "Steerable Scene Generation with Post Training and Inference-Time Search",
    authors:
      "Nicholas Pfaff, Hongkai Dai, Sergey Zakharov, Shun Iwase, Russ Tedrake",
    venue: "CoRL 2025",
    category: "robotics",
    links: [
      { label: "project", url: "https://steerable-scene-generation.github.io/" },
      { label: "paper", url: "https://arxiv.org/abs/2505.04831" },
      {
        label: "code",
        url: "https://github.com/nepfaff/steerable-scene-generation",
      },
    ],
  },
  {
    year: "2025",
    title: "ZeroGrasp: Zero-Shot Shape Reconstruction Enabled Robotic Grasping",
    authors:
      "Shun Iwase, Muhammad Zubair Irshad, Katherine Liu, Vitor Guizilini, Robert Lee, Takuya Ikeda, Ayako Amma, Koichi Nishiwaki, Kris Kitani, Rareș Ambruș, Sergey Zakharov",
    venue: "CVPR 2025",
    category: "robotics",
    legacyRoute: "zerograsp",
    links: [
      { label: "project", url: "#/zerograsp", internal: true },
      { label: "paper", url: "https://arxiv.org/abs/2504.10857" },
      { label: "code", url: "https://github.com/sh8/ZeroGrasp" },
    ],
  },
  {
    year: "2024",
    title: "OctMAE: Zero-Shot Multi-Object Scene Completion",
    authors:
      "Shun Iwase, Katherine Liu, Vitor Guizilini, Adrien Gaidon, Kris Kitani, Rareș Ambruș, Sergey Zakharov",
    venue: "ECCV 2024",
    category: "vision",
    legacyRoute: "oct_mae",
    links: [
      { label: "project", url: "#/oct_mae", internal: true },
      { label: "paper", url: "https://arxiv.org/abs/2403.14628" },
      { label: "code", url: "https://github.com/TRI-ML/OctMAE" },
      { label: "video", url: "https://youtu.be/DTEU3coeFlU" },
    ],
  },
  {
    year: "2023",
    title:
      "RelightableHands: Efficient Neural Relighting of Articulated Hand Models",
    authors:
      "Shun Iwase, Shunsuke Saito, Tomas Simon, Stephen Lombardi, Timur Bagautdinov, Rohan Joshi, Fabian Prada, Takaaki Shiratori, Yaser Sheikh, Jason Saragih",
    venue: "CVPR 2023",
    category: "vision",
    legacyRoute: "relightable_hands",
    links: [
      { label: "project", url: "#/relightable_hands", internal: true },
      { label: "paper", url: "https://arxiv.org/abs/2302.04866" },
      { label: "code", url: "https://github.com/facebookresearch/goliath" },
      { label: "video", url: "https://youtu.be/GGt0R6vn0g8" },
    ],
  },
  {
    year: "2022",
    title: "Embodied Scene-aware Human Pose Estimation",
    authors: "Zhengyi Luo*, Shun Iwase*, Ye Yuan, Kris M. Kitani",
    venue: "NeurIPS 2022",
    category: "vision",
    links: [
      {
        label: "project",
        url: "https://embodiedscene.github.io/embodiedpose/",
      },
      { label: "paper", url: "https://arxiv.org/abs/2206.09106" },
      { label: "code", url: "https://github.com/zhengyiluo/EmbodiedPose" },
    ],
  },
  {
    year: "2021",
    title: "RePOSE: Fast 6D Object Pose Refinement via Deep Texture Rendering",
    authors: "Shun Iwase, Xingyu Liu, Rawal Khirodkar, Rio Yokota, Kris Kitani",
    venue: "ICCV 2021",
    category: "vision",
    legacyRoute: "repose",
    links: [
      { label: "project", url: "#/repose", internal: true },
      { label: "paper", url: "https://arxiv.org/abs/2104.00633" },
      { label: "code", url: "https://github.com/sh8/RePOSE" },
    ],
  },
  {
    year: "2021",
    title:
      "StereOBJ-1M: Large-scale Stereo Image Dataset for 6D Object Pose Estimation",
    authors: "Xingyu Liu, Shun Iwase, Kris M. Kitani",
    venue: "ICCV 2021",
    category: "vision",
    links: [
      { label: "project", url: "https://sites.google.com/view/stereobj-1m" },
      { label: "paper", url: "https://arxiv.org/abs/2109.10115" },
      { label: "code", url: "https://github.com/xingyul/stereobj-1m" },
    ],
  },
  {
    year: "2021",
    title: "KDFNet: Learning Keypoint Distance Field for 6D Object Pose Estimation",
    authors: "Xingyu Liu, Shun Iwase, Kris M. Kitani",
    venue: "IROS 2021",
    category: "vision",
    links: [
      { label: "project", url: "https://sites.google.com/view/kdfnet" },
      { label: "paper", url: "https://arxiv.org/abs/2109.10127" },
    ],
  },
];

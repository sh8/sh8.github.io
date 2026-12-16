/**
 * Complete verbatim research project page data for Shun Iwase's 4 archived papers:
 *   #/zerograsp         — ZeroGrasp (CVPR 2025)
 *   #/oct_mae           — OctMAE (ECCV 2024)
 *   #/relightable_hands — RelightableHands (CVPR 2023)
 *   #/repose            — RePOSE (ICCV 2021)
 */

export const PROJECT_ORDER = [
  "zerograsp",
  "oct_mae",
  "relightable_hands",
  "repose",
];

export const PROJECT_PAGES = {
  zerograsp: {
    slug: "zerograsp",
    route: "#/zerograsp",
    shortTitle: "ZeroGrasp",
    title: "ZeroGrasp: Zero-Shot Shape Reconstruction Enabled Robotic Grasping",
    venue: "CVPR 2025",
    year: 2025,
    equalContributionNote: null,
    authors: [
      {
        name: "Shun Iwase",
        url: null,
        affiliations: ["1", "2"],
        equalContribution: false,
        isSelf: true,
      },
      {
        name: "Muhammad Zubair Irshad",
        url: "https://zubairirshad.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Katherine Liu",
        url: "https://www.thekatherineliu.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Vitor Guizilini",
        url: "https://vitorguizilini.weebly.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Robert Lee",
        url: "https://www.linkedin.com/in/robert-lee-a8a98922b",
        affiliations: ["3"],
        equalContribution: false,
      },
      {
        name: "Takuya Ikeda",
        url: "https://www.linkedin.com/in/takuya-ikeda-a66132190",
        affiliations: ["3"],
        equalContribution: false,
      },
      {
        name: "Ayako Amma",
        url: null,
        affiliations: ["3"],
        equalContribution: false,
      },
      {
        name: "Koichi Nishiwaki",
        url: "https://www.linkedin.com/in/knishiwaki/",
        affiliations: ["3"],
        equalContribution: false,
      },
      {
        name: "Kris Kitani",
        url: "https://kriskitani.github.io/",
        affiliations: ["1"],
        equalContribution: false,
      },
      {
        name: "Rareș Ambruș",
        url: "https://www.tri.global/about-us/dr-rares-ambrus",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Sergey Zakharov",
        url: "https://zakharos.github.io/",
        affiliations: ["2"],
        equalContribution: false,
      },
    ],
    affiliations: [
      { id: "1", name: "Carnegie Mellon University" },
      { id: "2", name: "Toyota Research Institute" },
      { id: "3", name: "Woven by Toyota" },
    ],
    buttons: [
      {
        label: "Paper",
        kind: "paper",
        url: "https://arxiv.org/abs/2504.10857",
      },
      {
        label: "Code & Dataset",
        kind: "code",
        url: "https://github.com/sh8/ZeroGrasp",
      },
    ],
    teaser: {
      media: {
        type: "image",
        src: "./assets/web/zerograsp-teaser.webp",
        alt: "ZeroGrasp overview showing single RGB-D input reconstructed into complete 3D object shapes and dense 6-DoF grasp poses",
        width: 1600,
        height: 382,
        needsLightSurface: true,
      },
      caption:
        "Overview: We propose ZeroGrasp, a framework for simultaneous reconstruction and grasp pose prediction of multiple unseen objects from a single RGB-D image in near real-time. ZeroGrasp achieves the state-of-the-art results across all splits on GraspNet-1B benchmark and demonstrates strong generalization and robustness in real-world scenarios.",
    },
    sections: [
      {
        id: "abstract",
        heading: "Abstract",
        blocks: [
          {
            type: "paragraph",
            text: "Robotic grasping is a cornerstone capability of embodied systems. Many methods directly output grasps from partial information without modeling the geometry of the scene, leading to suboptimal motion and even collisions. To address these issues, we introduce ZeroGrasp, a novel framework that simultaneously performs 3D reconstruction and grasp pose prediction in near real-time. A key insight of our method is that occlusion reasoning and modeling the spatial relationships between objects is beneficial for both accurate reconstruction and grasping. We couple our method with a novel large-scale synthetic dataset, which is an order of magnitude larger than existing datasets and comprises 1M photo-realistic images, high-resolution 3D reconstructions and 11.3B physically-valid grasp pose annotations for 12K objects from the Objaverse-LVIS dataset. We evaluate ZeroGrasp on the GraspNet-1B benchmark as well as through real-world robot experiments. ZeroGrasp achieves state-of-the-art performance and generalizes to novel real-world objects by leveraging synthetic data.",
          },
        ],
      },
      {
        id: "network-architecture",
        heading: "Network Architecture",
        blocks: [
          {
            type: "paragraph",
            text: "The overall architecture is quite similar to our previous work OctMAE since it uses the same backbone with Octree encoder and decoder, but we improved it for better shape reconstruction and grasp pose prediction with multi-object encoder and 3D occlusion fields.",
            inlineLinks: [
              {
                text: "OctMAE",
                href: "#/oct_mae",
                internal: true,
              },
            ],
          },
          {
            type: "image",
            src: "./assets/web/projects/zerograsp/overview.webp",
            alt: "ZeroGrasp network architecture diagram with multi-object octree encoder, 3D occlusion fields, and grasp pose decoder",
            caption: null,
            width: 1600,
            height: 601,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "reocs-dataset",
        heading: "ReOcS Dataset",
        blocks: [
          {
            type: "paragraph",
            text: "ReOcS dataset provides 3D shape and object pose annotations, with depth maps generated by learning-based stereo matching. It features 18 unseen objects and is divided into three splits based on the extent of occlusions.",
          },
          {
            type: "video",
            src: "./assets/web/projects/zerograsp/reocs.mp4",
            poster: "./assets/web/projects/zerograsp/reocs-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 576,
            caption: null,
            ariaLabel: "ReOcS dataset 3D shape and object pose annotations demonstration",
          },
        ],
      },
      {
        id: "zerograsp-11b-dataset",
        heading: "ZeroGrasp-11B Dataset",
        blocks: [
          {
            type: "paragraph",
            text: "We created the ZeroGrasp-11B dataset, a large-scale synthetic dataset containing 1 million images, 13K objects, and 11 billion grasps. We design this dataset to train our proposed model and improve its generalizability across a diverse range of objects.",
          },
          {
            type: "video",
            src: "./assets/web/zerograsp-11b.mp4",
            poster: "./assets/web/zerograsp-11b-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 576,
            caption: null,
            ariaLabel: "ZeroGrasp-11B synthetic 3D shapes and dense 6-DoF grasp annotations",
          },
        ],
      },
      {
        id: "graspnet-1b-benchmark",
        heading: "GraspNet-1B Benchmark",
        blocks: [
          {
            type: "paragraph",
            text: "Our method achieves the state-of-the-art performance on all three splits (seen, similar, and novel) on GraspNet-1B benchmark.",
          },
          {
            type: "video",
            src: "./assets/web/projects/zerograsp/graspnet-1b.mp4",
            poster: "./assets/web/projects/zerograsp/graspnet-1b-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "ZeroGrasp qualitative results across GraspNet-1B benchmark splits",
          },
        ],
      },
      {
        id: "real-robot-experiments",
        heading: "Real-robot Experiments",
        blocks: [
          {
            type: "paragraph",
            text: "ZeroGrasp achieves a success rate of 75%, which is 19% higher than the baseline method (OCNN) even though training is done only by synthetic data.",
          },
          {
            type: "video",
            src: "./assets/web/zerograsp-real-robot.mp4",
            poster: "./assets/web/zerograsp-real-robot-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "ZeroGrasp real-robot grasping experiments on cluttered unseen objects",
          },
        ],
      },
    ],
    bibtex: `@InProceedings{Iwase_CVPR_2025,
  author    = {Iwase, Shun and Irshad, Muhammad Zubair and Liu, Katherine and Guizilini, Vitor and Lee, Robert and Ikeda, Takuya and Amma, Ayako and Nishiwaki, Koichi and Kitani, Kris and Ambru\\c{s}, Rare\\c{s} and Zakharov, Sergey},
  title     = {ZeroGrasp: Zero-Shot Shape Reconstruction Enabled Robotic Grasping},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2025}
}`,
    acknowledgments: null,
  },

  oct_mae: {
    slug: "oct_mae",
    route: "#/oct_mae",
    shortTitle: "OctMAE",
    title: "Zero-Shot Multi-Object Scene Completion",
    venue: "ECCV 2024",
    year: 2024,
    equalContributionNote: null,
    authors: [
      {
        name: "Shun Iwase",
        url: null,
        affiliations: ["1", "2"],
        equalContribution: false,
        isSelf: true,
      },
      {
        name: "Katherine Liu",
        url: "https://www.thekatherineliu.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Vitor Guizilini",
        url: "https://vitorguizilini.weebly.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Adrien Gaidon",
        url: "https://adriengaidon.com/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Kris Kitani",
        url: "https://kriskitani.github.io/",
        affiliations: ["1"],
        equalContribution: false,
      },
      {
        name: "Rareș Ambruș",
        url: "https://www.tri.global/about-us/dr-rares-ambrus",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Sergey Zakharov",
        url: "https://zakharos.github.io/",
        affiliations: ["2"],
        equalContribution: false,
      },
    ],
    affiliations: [
      { id: "1", name: "Carnegie Mellon University" },
      { id: "2", name: "Toyota Research Institute" },
    ],
    buttons: [
      {
        label: "Paper",
        kind: "paper",
        url: "https://arxiv.org/abs/2403.14628",
      },
      {
        label: "Code & Dataset",
        kind: "code",
        url: "https://github.com/TRI-ML/OctMAE",
      },
      {
        label: "Full Presentation",
        kind: "video",
        url: "https://youtu.be/DTEU3coeFlU",
      },
    ],
    teaser: null,
    sections: [
      {
        id: "abstract",
        heading: "Abstract",
        blocks: [
          {
            type: "paragraph",
            text: "We present a 3D scene completion method that recovers the complete geometry of multiple unseen objects in complex scenes from a single RGB-D image. Despite notable advancements in single-object 3D shape completion, high-quality reconstructions in highly cluttered real-world multi-object scenes remains a challenge. To address this issue, we propose OctMAE, an architecture that leverages an Octree U-Net and a latent 3D MAE to achieve high-quality and near real-time multi-object scene completion through both local and global geometric reasoning. Because a naive 3D MAE can be computationally intractable and memory intensive even in the latent space, we introduce a novel occlusion masking strategy and adopt 3D rotary embeddings, which significantly improves the runtime and scene completion quality. To generalize to a wide range of objects in diverse scenes, we create a large-scale photorealistic dataset, featuring a diverse set of 12K 3D object models from the Objaverse dataset which are rendered in multi-object scenes with physics-based positioning. Our method outperforms the current state-of-the-art on both synthetic and real-world datasets and demonstrates a strong zero-shot capability.",
          },
        ],
      },
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "Our goal is to reconstruct multiple novel objects from a single RGB-D image fast and accurately without time-consuming test-time optimization. Toward this goal, we aim to develop a shape completion framework which can better approximate the shape distribution of diverse and large-scale 3D objects.",
          },
          {
            type: "image",
            src: "./assets/web/octmae-overview.webp",
            alt: "OctMAE high-level overview reconstructing multiple novel objects from a single RGB-D image",
            caption: null,
            width: 1600,
            height: 661,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "network-architecture",
        heading: "Network Architecture",
        blocks: [
          {
            type: "paragraph",
            text: "To this end, we propose OctMAE, a hybrid architecture of Octree U-Net and masked autoencoders (MAE). This figure illustrates the network architecture of our proposed method. Our key insight is latent 3D MAE can capture global structures better than CNNs. We are going to demonstrate the strong performance and generalization of our methods through 3D visualizations after describing each component step by step. Octree feature aggregation is fairly simple. First, a given RGB image is encoded by the pre-trained image encoder E such as ResNext. Next, the octree feature F is obtained by lifting up 2D image features from the 2D to 3D space using a depth map D and camera intrinsics. In OctMAE, the latent octree feature of the visible surfaces is computed by Octree encoder and latent 3D MAE encoder. Next, the mask tokens are added to the encoded latent feature and they are decoded together using the latent 3D MAE decoder. The key idea is that we only place the tokens in occluded regions. Although it’s a simple modification, the proposed occlusion masking significantly boost the performance and runtime of the latent 3D MAE, compared to dense masking. Finally, the Octree decoder predicts the completed 3D shape at each LoD. For memory and computational efficiency, we get rid of voxels predicted as empty while upsampling the features.",
          },
          {
            type: "image",
            src: "./assets/web/projects/oct_mae/network-architecture.webp",
            alt: "OctMAE hybrid Octree U-Net and latent 3D masked autoencoder architecture diagram",
            caption: null,
            width: 1600,
            height: 522,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "dataset",
        heading: "Dataset",
        blocks: [
          {
            type: "paragraph",
            text: "To train the baselines and the proposed network, we create a new diverse and large-scale synthetic dataset with 1M RGB-D images rendered by BlenderProc. The objects are selected from 601 LVIS categories in Objaverse dataset.",
          },
          {
            type: "image",
            src: "./assets/web/projects/oct_mae/dataset.webp",
            alt: "OctMAE large-scale synthetic dataset of 1M RGB-D images rendered from Objaverse-LVIS",
            caption: null,
            width: 1600,
            height: 407,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "results",
        heading: "Results",
        blocks: [
          {
            type: "paragraph",
            text: "We show the results on real-world datasets. Unlike the synthetic dataset, the real-world depth measurements are more noisy and erroneous, however, we observe that our method can generate faithful and consistent 3D shapes on different types of objects. Moreover, you can find that our method shows a strong zero-shot capability even for unique shape objects.",
          },
          {
            type: "image",
            src: "./assets/web/projects/oct_mae/results-hb.webp",
            alt: "OctMAE real-world 3D scene completion results on HomebrewedDB",
            caption: null,
            width: 1600,
            height: 840,
            needsLightSurface: true,
          },
          {
            type: "image",
            src: "./assets/web/projects/oct_mae/results-hope.webp",
            alt: "OctMAE real-world 3D scene completion results on HOPE dataset",
            caption: null,
            width: 1600,
            height: 772,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "full-presentation",
        heading: "Full Presentation",
        blocks: [
          {
            type: "youtube",
            videoId: "DTEU3coeFlU",
            embedUrl: "https://www.youtube.com/embed/DTEU3coeFlU",
            watchUrl: "https://youtu.be/DTEU3coeFlU",
            title: "OctMAE — Zero-Shot Multi-Object Scene Completion (ECCV 2024)",
          },
        ],
      },
    ],
    bibtex: `@InProceedings{Iwase_ECCV_2024,
  author    = {Iwase, Shun and Liu, Katherine and Guizilini, Vitor and Gaidon, Adrien and Kitani, Kris and Ambru\\c{s}, Rare\\c{s} and Zakharov, Sergey},
  title     = {Zero-Shot Multi-Object Scene Completion},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2024}
}`,
    acknowledgments: null,
  },

  relightable_hands: {
    slug: "relightable_hands",
    route: "#/relightable_hands",
    shortTitle: "RelightableHands",
    title:
      "RelightableHands: Efficient Neural Relighting of Articulated Hand Models",
    venue: "CVPR 2023",
    year: 2023,
    equalContributionNote: null,
    authors: [
      {
        name: "Shun Iwase",
        url: null,
        affiliations: ["1", "2"],
        equalContribution: false,
        isSelf: true,
      },
      {
        name: "Shunsuke Saito",
        url: "https://shunsukesaito.github.io/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Tomas Simon",
        url: "http://www.cs.cmu.edu/~tsimon/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Stephen Lombardi",
        url: "https://stephenlombardi.github.io/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Timur Bagautdinov",
        url: "https://scholar.google.ch/citations?user=oLi7xJ0AAAAJ&hl=en",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Rohan Joshi",
        url: "https://www.linkedin.com/in/rohan-m-joshi/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Fabian Prada",
        url: "https://www.cs.jhu.edu/~fpradan1/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Takaaki Shiratori",
        url: "https://sites.google.com/view/takaaki-shiratori/home",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Yaser Sheikh",
        url: "http://www.cs.cmu.edu/~yaser/",
        affiliations: ["2"],
        equalContribution: false,
      },
      {
        name: "Jason Saragih",
        url: "https://scholar.google.com/citations?user=ss-IvjMAAAAJ&hl=en",
        affiliations: ["2"],
        equalContribution: false,
      },
    ],
    affiliations: [
      { id: "1", name: "Carnegie Mellon University" },
      { id: "2", name: "Reality Labs Research at Meta" },
    ],
    buttons: [
      {
        label: "Paper",
        kind: "paper",
        url: "https://arxiv.org/abs/2302.04866",
      },
      {
        label: "Code (Goliath)",
        kind: "code",
        url: "https://github.com/facebookresearch/goliath",
      },
      {
        label: "Full Presentation",
        kind: "video",
        url: "https://youtu.be/GGt0R6vn0g8",
      },
    ],
    teaser: null,
    sections: [
      {
        id: "abstract",
        heading: "Abstract",
        blocks: [
          {
            type: "paragraph",
            text: "We present the first neural relighting approach for rendering high-fidelity personalized hands that can be animated in real-time under novel illumination. Our approach adopts a teacher-student framework, where the teacher learns appearance under a single point light from images captured in a light-stage, allowing us to synthesize hands in arbitrary illuminations but with heavy compute. Using images rendered by the teacher model as training data, an efficient student model directly predicts appearance under natural illuminations in real-time. To achieve generalization, we condition the student model with physics-inspired illumination features such as visibility, diffuse shading, and specular reflections computed on a coarse proxy geometry, maintaining a small computational overhead. Our key insight is that these features have strong correlation with subsequent global light transport effects, which proves sufficient as conditioning data for the neural relighting network. Moreover, in contrast to bottleneck illumination conditioning, these features are spatially aligned based on underlying geometry, leading to better generalization to unseen illuminations and poses. In our experiments, we demonstrate the efficacy of our illumination feature representations, outperforming baseline approaches. We also show that our approach can photorealistically relight two interacting hands at real-time speeds.",
          },
        ],
      },
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "Our method adopts a teacher-student framework. First, the teacher model learns appearance under a single point light from images captured in a light-stage. The teacher model is generalizable to arbitrary illuminations, however, the rendering speed is slow because of OLAT-based relighting for 512 lights. In contrast, the student model directly leverages whole environment map information to extract spatially-aligned visibility-aware illumination features via ray tracing for real-time rendering.",
          },
          {
            type: "image",
            src: "./assets/web/relightable-hands-teaser.webp",
            alt: "RelightableHands teacher-student framework comparing 30s offline OLAT teacher with 21ms real-time student",
            caption: null,
            width: 1600,
            height: 721,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "teacher-model",
        heading: "Teacher Model",
        blocks: [
          {
            type: "paragraph",
            text: "We adopt OLAT-based relighting for the teacher model to achieve generalizable rendering. First, OLAT textures for all the lights are decoded with the U-Net from the joint and local light/view direction features. Then, the weighted sum based on the light intensities is computed, and a final prediction is rendered via differentiable ray marching.",
          },
          {
            type: "image",
            src: "./assets/web/projects/relightable_hands/teacher-overview.webp",
            alt: "RelightableHands teacher model OLAT relighting architecture",
            caption: null,
            width: 1600,
            height: 553,
            needsLightSurface: true,
          },
          {
            type: "paragraph",
            text: "The teacher model videos below demonstrate high-fidelity photorealistic rendering under various lighting conditions such as directional light, near-field light, and environment map.",
          },
          {
            type: "video",
            src: "./assets/web/relightable-hands-demo.mp4",
            poster: "./assets/web/relightable-hands-demo-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "RelightableHands teacher model rendering under diverse lighting conditions",
          },
          {
            type: "paragraph",
            text: "Here, we compare our method against the physically-based rendering method, GGX. This flip test shows the parameterization of GGX is unable to represent complex transmissive effects faithfully. (Full-screen gives better visibility of differences.)",
          },
          {
            type: "video",
            src: "./assets/web/projects/relightable_hands/teacher-ggx.mp4",
            poster: "./assets/web/projects/relightable_hands/teacher-ggx-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "Flip test comparison between RelightableHands teacher model and GGX physically-based rendering",
          },
          {
            type: "paragraph",
            text: "Further, we ablate our method with and without a visibility map. This video shows that the visibility information helps generate physically-valid hard shadows accurately.",
          },
          {
            type: "video",
            src: "./assets/web/projects/relightable_hands/teacher-visibility.mp4",
            poster: "./assets/web/projects/relightable_hands/teacher-visibility-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "Ablation comparing RelightableHands with and without visibility map",
          },
          {
            type: "paragraph",
            text: "However, the runtime of the teacher model under natural illumination is slow (30s). Toward real-time rendering with high-quality images, we train the student model with the images generated by the teacher model.",
          },
        ],
      },
      {
        id: "student-model",
        heading: "Student Model",
        blocks: [
          {
            type: "paragraph",
            text: "The figure below gives an overview architecture of the student model. Similar to the teacher model, the joint feature and MVP geometry are first obtained. Next, given a skinned coarse hand mesh and environment map, ray tracing is performed to obtain visibility-aware diffuse and specular features. Finally, the joint feature and visibility-aware diffuse and specular features are given to the texture decoder to predict the final rendering. As mentioned in the teacher model section, the student network is trained to match its output with the corresponding teacher target.",
          },
          {
            type: "image",
            src: "./assets/web/projects/relightable_hands/student-overview.webp",
            alt: "RelightableHands real-time student model architecture overview",
            caption: null,
            width: 1600,
            height: 593,
            needsLightSurface: true,
          },
          {
            type: "paragraph",
            text: "For real-time rendering, efficient computation of spatially-aligned visibility-aware diffuse/specular features is crucial. To this end, we present a fast illumination feature extraction algorithm (2.7ms) that leverages real-time ray tracing from each vertex on the coarse mesh. If the rays do not hit the other parts of the hand (e.g., green arrows), we sample the light from the corresponding environment map location. Otherwise, the contribution of the ray is regarded as 0. By projecting the sampled lights into the UV space, the spatially aligned diffuse and specular features with visibility are obtained.",
          },
          {
            type: "image",
            src: "./assets/web/projects/relightable_hands/student-feature-computation.webp",
            alt: "Fast visibility-aware illumination feature extraction via ray tracing from coarse hand mesh",
            caption: null,
            width: 1600,
            height: 611,
            needsLightSurface: true,
          },
          {
            type: "paragraph",
            text: "The results of our experiments and ablation study of the student model below clearly illustrates that spatially-aligned representation significantly improves the fidelity of reconstruction while achieving real-time rendering. In contrast to our method, the state-of-the-art model-based relighting method, DRAM, fails to match its overall intensity to the teacher image.",
          },
          {
            type: "video",
            src: "./assets/web/projects/relightable_hands/student-video.mp4",
            poster: "./assets/web/projects/relightable_hands/student-video-poster.webp",
            controls: true,
            autoplay: true,
            loop: true,
            width: 1280,
            height: 720,
            caption: null,
            ariaLabel: "RelightableHands student model results and ablation against DRAM",
          },
        ],
      },
      {
        id: "full-presentation",
        heading: "Full Presentation",
        blocks: [
          {
            type: "youtube",
            videoId: "GGt0R6vn0g8",
            embedUrl: "https://www.youtube.com/embed/GGt0R6vn0g8",
            watchUrl: "https://youtu.be/GGt0R6vn0g8",
            title:
              "RelightableHands: Efficient Neural Relighting of Articulated Hand Models (CVPR 2023)",
          },
        ],
      },
    ],
    bibtex: `@InProceedings{Iwase_CVPR_2023,
  author    = {Iwase, Shun and Saito, Shunsuke and Simon, Tomas and Lombardi, Stephen and Bagautdinov, Timur and Joshi, Rohan and Prada, Fabian and Shiratori, Takaaki and Sheikh, Yaser and Saragih, Jason},
  title     = {RelightableHands: Efficient Neural Relighting of Articulated Hand Models},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2023}
}`,
    acknowledgments: null,
  },

  repose: {
    slug: "repose",
    route: "#/repose",
    shortTitle: "RePOSE",
    title: "RePOSE: Fast 6D Object Pose Refinement via Deep Texture Rendering",
    venue: "ICCV 2021",
    year: 2021,
    equalContributionNote: null,
    authors: [
      {
        name: "Shun Iwase",
        url: null,
        affiliations: [],
        equalContribution: false,
        isSelf: true,
      },
      {
        name: "Xingyu Liu",
        url: "https://xingyul.github.io/",
        affiliations: [],
        equalContribution: false,
      },
      {
        name: "Rawal Khirodkar",
        url: "https://rawalkhirodkar.github.io/",
        affiliations: [],
        equalContribution: false,
      },
      {
        name: "Rio Yokota",
        url: "https://www.rio.gsic.titech.ac.jp/en/index.html",
        affiliations: [],
        equalContribution: false,
      },
      {
        name: "Kris Kitani",
        url: "http://www.cs.cmu.edu/~kkitani/",
        affiliations: [],
        equalContribution: false,
      },
    ],
    affiliations: [{ id: null, name: "Carnegie Mellon University" }],
    buttons: [
      {
        label: "Paper",
        kind: "paper",
        url: "https://arxiv.org/abs/2104.00633",
      },
      {
        label: "Code",
        kind: "code",
        url: "https://github.com/sh8/RePOSE",
      },
    ],
    teaser: null,
    sections: [
      {
        id: "abstract",
        heading: "Abstract",
        blocks: [
          {
            type: "paragraph",
            text: "We present RePOSE, a fast iterative refinement method for 6D object pose estimation. Prior methods perform refinement by feeding zoomed-in input and rendered RGB images into a CNN and directly regressing an update of a refined pose. Their runtime is slow due to the computational cost of CNN, which is especially prominent in multiple-object pose refinement. To overcome this problem, RePOSE leverages image rendering for fast feature extraction using a 3D model with a learnable texture. We call this deep texture rendering, which uses a shallow multi-layer perceptron to directly regress a view-invariant image representation of an object. Furthermore, we utilize differentiable Levenberg-Marquardt (LM) optimization to refine a pose fast and accurately by minimizing the feature-metric error between the input and rendered image representations without the need of zooming in. These image representations are trained such that differentiable LM optimization converges within few iterations. Consequently, RePOSE runs at 92 FPS and achieves state-of-the-art accuracy of 51.6% on the Occlusion LineMOD dataset - a 4.1% absolute improvement over the prior art, and comparable result on the YCB-Video dataset with a much faster runtime.",
          },
        ],
      },
      {
        id: "proposed-method",
        heading: "Proposed Method",
        blocks: [
          {
            type: "image",
            src: "./assets/web/repose-teaser.webp",
            alt: "RePOSE method diagram showing deep texture rendering and differentiable Levenberg-Marquardt optimization",
            caption: null,
            width: 1600,
            height: 860,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "quantitative-result",
        heading: "Quantitative Result",
        blocks: [
          {
            type: "image",
            src: "./assets/web/projects/repose/linemod.webp",
            alt: "RePOSE quantitative benchmark results on the LineMOD dataset",
            caption: "Result on the LineMOD dataset",
            width: 620,
            height: 388,
            needsLightSurface: true,
          },
          {
            type: "image",
            src: "./assets/web/projects/repose/occ-linemod.webp",
            alt: "RePOSE quantitative benchmark results on the Occlusion LineMOD dataset",
            caption: "Result on the Occlusion LineMOD dataset",
            width: 670,
            height: 368,
            needsLightSurface: true,
          },
          {
            type: "image",
            src: "./assets/web/projects/repose/ycb-video.webp",
            alt: "RePOSE quantitative benchmark results on the YCB-Video dataset",
            caption: "Result on the YCB-Video dataset",
            width: 1600,
            height: 259,
            needsLightSurface: true,
          },
        ],
      },
      {
        id: "qualitative-result",
        heading: "Qualitative Result",
        blocks: [
          {
            type: "image",
            src: "./assets/web/repose-qualitative.webp",
            alt: "RePOSE qualitative 6D pose estimation bounding-box overlays on occluded scenes",
            caption: null,
            width: 882,
            height: 380,
            needsLightSurface: true,
          },
        ],
      },
    ],
    bibtex: `@InProceedings{Iwase_2021_ICCV,
  author    = {Iwase, Shun and Liu, Xingyu and Khirodkar, Rawal and Yokota, Rio and Kitani, Kris M.},
  title     = {RePOSE: Fast 6D Object Pose Refinement via Deep Texture Rendering},
  booktitle = {Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2021}
}`,
    acknowledgments: null,
  },
};

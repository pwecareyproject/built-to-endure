export const SCENIC_SEED = 2026;

export const SCENIC_FRAMES = [
  "assets/scenic/scenic-supermimic-grove.jpg",
  "assets/scenic/scenic-supermimic-hero.jpg",
  "assets/scenic/scenic-so100.jpg",
  "assets/scenic/scenic-umi.jpg",
  "assets/scenic/scenic-spot.jpg"
];

export const TERM_DEFINITIONS = {
  "open-source": {
    "term": "Open-Source",
    "definition": "The system should be open source such that it is <strong>end to end reproducible</strong> (see <button type=\"button\" class=\"term-inline-link\" data-term=\"reproducible\">reproducibility</button>). The model code should be open source. The model weights should be open source. The hardware design, if any, should be open source. The data used in training should be open source."
  },
  "reproducible": {
    "term": "Reproducible",
    "definition": "Each paper’s claims should stand the test of end-to-end reproducibility, which is to say, if other researchers are given the same compute and hardware resources, they should be able to reproduce your results precisely end-to-end. For projects that might be infeasible (cost, time, compute, etc.) to reproduce fully, the authors should be responsible for demonstrating their project publicly, and there are great venues such as demonstration tracks at conferences to do so. A great metric for reproducibility is star count on the project GitHub, or citation count in Google Scholar."
  },
  "adopted": {
    "term": "Adopted",
    "definition": "Impactful academic research should challenge the status quo: they should motivate other researchers to rethink how they're approaching their own problems and redesign their systems."
  }
};

export const CURATED_WORKS = [
  {
    "id": "opentac",
    "plate": "PLATE 01",
    "title": "OpenTac",
    "subtitle": "OpenTac is an  open ecosystem for customizable, scalable, and transferable 3D tactile sensing. (Proudly a JHU paper)",
    "year": 2026,
    "venue": "arXiv / Open Hardware Ecosystem",
    "institution": "OpenTac Contributors",
    "category": "Hardware & Sensing",
    "image": "assets/plate-opentac.jpg",
    "imageCaption": "Fig. 1.1 — OpenTac 3D tactile skins mounted on robot grippers alongside fabricated flex-PCBs (opentac.github.io).",
    "tagline": "[Brief one-line summary to be added]",
    "links": {
      "paper": "https://arxiv.org/abs/2610.31661",
      "code": "https://github.com/opentac/opentac",
      "website": "https://opentac.github.io/"
    },
    "badges": [
      "Open Hardware & CAD",
      "MuJoCo Sim (OpenTac-Sim)",
      "Cross-Sensor Transfer",
      "Full Fabrication Files"
    ],
    "metrics": {
      "stars": 111,
      "starsLabel": "111",
      "citations": 3,
      "citationsLabel": "3",
      "reproductions": 11,
      "reproductionsLabel": "11",
      "enduranceScore": 94,
      "breakdown": {
        "reproducibility": 96,
        "openHardware": 98,
        "documentation": 92,
        "communityForks": 84,
        "longevityPotential": 95
      }
    },
    "whyItEndures": "OpenTac is a project from JHU and MIT that is motivated by the paradigm of open-source and accessible hardware, in particular tactile sensing for robots. Tactile sensing is becoming increasingly popular in the robot learning community but has always been  incredibly difficult to integrate into existing projects due to high costs, large lead times on custom orders, and frequent quality-related failures. OpenTac addresses these problems as an open-source and low-cost hardware setup that takes as input your robot's morphology and directly outputs sensors that can be printed by cheap printed-circuit-board vendors and attached to one's robot. The sensor also does not compromise quality for price - the team behind OpenTac demoed their sensor at the 2026 Conference on Robot Learning  in front of live audience and also gave away free sensors for the community to try on their projects.",
    "benchmarkContrast": "",
    "communityVoices": [
      {
        "author": "Zhengtong Xu",
        "handle": "@XuZhengtong",
        "url": "https://x.com/XuZhengtong/status/2113027251176395042",
        "quote": "This is so cool!!! Can't wait to try it myself! I really believe that whole-body tactile sensing (e.g., across the entire hand) will be a key enabler of the next generation of manipulation and physical interaction paradigms!"
      },
      {
        "author": "Eric Rosen",
        "handle": "@_ericrosen",
        "url": "https://x.com/_ericrosen/status/2113621771362402365",
        "quote": "Making it easy to shape tactile sensors for arbitrary surface geometries is really important for making these kind of sensors as ubiquitous as cameras! Where you mount sensors plays a pivotal role in how useful they are for a robot. It is even more true for tactile sensors…"
      },
      {
        "author": "Kelin Yu",
        "handle": "@ColinYu14116982",
        "url": "https://x.com/ColinYu14116982/status/2113046846419661196",
        "quote": "Whole-body tactile skin with shear force is amazing! Can't wait to try this!"
      },
      {
        "author": "Boris Belousov",
        "handle": "@_bbelousov",
        "url": "https://x.com/_bbelousov/status/2113444545773892003",
        "quote": "Touch sensing for any part of the robot, not just the fingertips. OpenTac designs a tactile skin from a 2D outline or a 3D model and gives you the PCB files plus 3D-printed bumps. They built and tested 31 designs this way. The interesting finding is shear. For plug insertion…"
      },
      {
        "author": "Emerson S",
        "handle": "@Em_Nomadic",
        "url": "https://x.com/Em_Nomadic/status/2113105861782700502",
        "quote": "We're getting better at teaching robots where things are. The next challenge is teaching them what to do when they make contact. Projects like OpenTac are helping make that feedback more accessible."
      },
      {
        "author": "Yixuan Wang",
        "handle": "@YXWangBot",
        "url": "https://x.com/YXWangBot/status/2112979697772712240",
        "quote": "Wow! This is quite awesome! The all in one tactile sensor with quite elegant design!"
      }
    ],
    "derivatives": [
      {
        "name": "OpenTac-CAD",
        "note": "Automated 2D/3D surface-to-flex-PCB layout generator"
      },
      {
        "name": "OpenTac-Sim",
        "note": "MuJoCo tactile simulation module"
      },
      {
        "name": "OpenTac-Xampling",
        "note": "Adaptive high-rate tactile readout pipeline"
      }
    ]
  },
  {
    "id": "supermimic",
    "plate": "PLATE 02",
    "title": "SuperMimic",
    "subtitle": "Scaling Humanoid Whole-Body Control with One Differentiable World Model",
    "year": 2026,
    "venue": "CoRL / UC Berkeley Hybrid Robotics",
    "institution": "UC Berkeley Hybrid Robotics Lab",
    "category": "Whole-Body Control",
    "image": "assets/plate-supermimic.jpg",
    "imageCaption": "Fig. 2.1 — Real-world Unitree G1 humanoid deployment in UC Berkeley’s eucalyptus grove (supermimic.github.io).",
    "tagline": "[Brief one-line summary to be added]",
    "links": {
      "paper": "https://arxiv.org/abs/2610.28480",
      "code": "https://github.com/HybridRobotics/supermimic",
      "website": "https://supermimic.github.io/"
    },
    "badges": [
      "Open Source (mjlab)",
      "Independent Reproductions",
      "Clean Training Stack",
      "Sim-to-Real Humanoid"
    ],
    "metrics": {
      "stars": 2299,
      "starsLabel": "2,299",
      "citations": 57,
      "citationsLabel": "57",
      "reproductions": 203,
      "reproductionsLabel": "203",
      "enduranceScore": 91,
      "breakdown": {
        "reproducibility": 92,
        "openHardware": 74,
        "documentation": 89,
        "communityForks": 96,
        "longevityPotential": 92
      }
    },
    "whyItEndures": "",
    "benchmarkContrast": "",
    "communityVoices": [],
    "derivatives": [
      {
        "name": "lucidrains/supermimic-pytorch",
        "note": "Independent PyTorch implementation"
      },
      {
        "name": "Motphys/Uni-SuperMimic",
        "note": "Community reproduction on UniLab"
      },
      {
        "name": "zita-ch/supermimic_vibed",
        "note": "Independent port for Isaac Lab & MuJoCo Warp"
      }
    ]
  },
  {
    "id": "sam3d",
    "plate": "PLATE 03",
    "title": "SAM 3D",
    "subtitle": "Promptable 3D Object Reconstruction & Full-Body Spatial Recovery from Single Images",
    "year": 2025,
    "venue": "Meta AI · Open Foundation Release",
    "institution": "Meta AI (FAIR)",
    "category": "3D Perception",
    "image": "assets/plate-sam3d.jpg",
    "imageCaption": "Fig. 3.1 — SAM 3D Objects single-image 3D scene and object reconstruction (facebookresearch/sam-3d-objects).",
    "tagline": "[Brief one-line summary to be added]",
    "links": {
      "paper": "https://arxiv.org/abs/2511.16624",
      "code": "https://github.com/facebookresearch/sam-3d-objects",
      "website": "https://github.com/facebookresearch/sam-3d-body"
    },
    "badges": [
      "Open Weights & Code",
      "Objects + Body Suite",
      "Plug-and-Play Perception",
      "Cross-Domain Utility"
    ],
    "metrics": {
      "stars": 11630,
      "starsLabel": "11,630",
      "citations": 539,
      "citationsLabel": "539",
      "reproductions": 1377,
      "reproductionsLabel": "1,377",
      "enduranceScore": 95,
      "breakdown": {
        "reproducibility": 94,
        "openHardware": 70,
        "documentation": 95,
        "communityForks": 98,
        "longevityPotential": 96
      }
    },
    "whyItEndures": "",
    "benchmarkContrast": "",
    "communityVoices": [],
    "derivatives": [
      {
        "name": "facebookresearch/sam-3d-objects",
        "note": "Single-image 3D object shape, texture, and layout recovery"
      },
      {
        "name": "facebookresearch/sam-3d-body",
        "note": "Promptable 3D full-body human mesh & pose estimation"
      }
    ]
  },
  {
    "id": "lerobot",
    "plate": "PLATE 04",
    "title": "LeRobot",
    "subtitle": "End-to-End Open-Source Robot Learning Stack, Standardized Datasets, and Accessible Hardware",
    "year": 2024,
    "venue": "Hugging Face · Living Open Ecosystem",
    "institution": "Hugging Face & Community",
    "category": "Open Ecosystems",
    "image": "assets/plate-lerobot.jpg",
    "imageCaption": "Fig. 4.1 — SO-ARM100 Leader & Follower 3D-printed open-source arms (TheRobotStudio/SO-ARM100).",
    "tagline": "[Brief one-line summary to be added]",
    "links": {
      "paper": "https://arxiv.org/abs/2602.22818",
      "code": "https://github.com/huggingface/lerobot",
      "website": "https://huggingface.co/lerobot"
    },
    "badges": [
      "Open Hardware (SO-100/101)",
      "Standardized Datasets",
      "Unified Policy Zoo",
      "Global Community PRs"
    ],
    "metrics": {
      "stars": 29316,
      "starsLabel": "29,316",
      "citations": 180,
      "citationsLabel": "180",
      "reproductions": 6213,
      "reproductionsLabel": "6,213",
      "enduranceScore": 98,
      "breakdown": {
        "reproducibility": 98,
        "openHardware": 97,
        "documentation": 97,
        "communityForks": 99,
        "longevityPotential": 99
      }
    },
    "whyItEndures": "",
    "benchmarkContrast": "",
    "communityVoices": [],
    "derivatives": [
      {
        "name": "SO-100 / SO-101 Arms",
        "note": "Low-cost 3D-printed open-source desktop arms"
      },
      {
        "name": "LeRobotDataset",
        "note": "Standardized Parquet + MP4 dataset format on Hugging Face Hub"
      }
    ]
  }
];

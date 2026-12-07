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
    "subtitle": "An Open Ecosystem for Customizable, Scalable, and Transferable 3D Tactile Sensing. Also proudly a JHU paper.",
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
      "stars": 840,
      "starsLabel": "840+",
      "citations": 18,
      "citationsLabel": "18",
      "reproductions": 14,
      "reproductionsLabel": "14",
      "enduranceScore": 94,
      "breakdown": {
        "reproducibility": 96,
        "openHardware": 98,
        "documentation": 92,
        "communityForks": 84,
        "longevityPotential": 95
      }
    },
    "whyItEndures": "OpenTac is a project from JHU and MIT that is motivated by the paradigm of open-source and accessible hardware, in particular tactile sensing for robots. Tactile sensing is becoming increasingly popular in the robot learning community as people are starting to realize that we need to feed our networks more input modalities to achieve finer/faster/safer control. A downside of tactile",
    "benchmarkContrast": "",
    "communityVoices": [],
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
      "paper": "https://github.com/HybridRobotics/supermimic",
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
      "stars": 2100,
      "starsLabel": "2.1k",
      "citations": 42,
      "citationsLabel": "42",
      "reproductions": 28,
      "reproductionsLabel": "28+",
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
      "paper": "https://github.com/facebookresearch/sam-3d-objects",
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
      "stars": 7700,
      "starsLabel": "7.7k",
      "citations": 165,
      "citationsLabel": "165+",
      "reproductions": 95,
      "reproductionsLabel": "95+",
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
      "paper": "https://github.com/huggingface/lerobot",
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
      "stars": 14500,
      "starsLabel": "14.5k+",
      "citations": 290,
      "citationsLabel": "290+",
      "reproductions": 400,
      "reproductionsLabel": "400+",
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

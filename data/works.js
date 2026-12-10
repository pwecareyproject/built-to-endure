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
    "subtitle": "Making 3D tactile sensing  customizable, scalable, and transferable. (Proudly a JHU paper)",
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
    "whyItEndures": "SuperMimic (Best Paper Award, Conference on Robot Learning 2026) is a novel approach to humanoid whole-body control and retargetting. Previously, training a whole-body controller for a humanoid took days on multiple GPUs. SuperMimic reduces training GPU hours by >1000x by making the learning process differentiable through a learned world model that acts as a proxy for physics simulator. SuperMimic was an instant hit when it came out on October 10, 2026. A funny annecdote (and testament to its success) was that even though the code for SuperMimic was released by the authors in November, the community was so eager to see it work on their humanoid setups that there had already been hundreds of public repositories of working SuperMimic code circulating before then.",
    "benchmarkContrast": "",
    "communityVoices": [
      {
        "author": "Pieter Abbeel",
        "handle": "@pabbeel",
        "url": "https://x.com/pabbeel/status/2112950889808097708",
        "quote": "Game changer for humanoid full-body control training.  Now it's superfast (and cheap, just one GPU) to train a single policy on *all* the motions.  How come:(1) World model much faster than regular sim(2) Backprop through time collects way more signal than policy gradients"
      },
      {
        "author": "Frank Dellaert",
        "handle": "@fdellaert",
        "url": "https://x.com/fdellaert/status/2118917717075869802",
        "quote": "Everyone wants a SuperMimic!"
      },
      {
        "author": "Ziming Liu",
        "handle": "@ZimingLiu11",
        "url": "https://x.com/ZimingLiu11/status/2126339609324109845",
        "quote": "Announcing SuperMimic Speedrun 🚀🚀🚀We @MetaCircle_AI achieve 7x speedup (3 hours to 26.6 minutes) by simply changing SuperMimic's architecture. The \"GPT\" for world models isn't there yet. Let's make it happen faster!"
      },
      {
        "author": "Bo Dai",
        "handle": "@daibond_alpha",
        "url": "https://x.com/daibond_alpha/status/2119977836002058462",
        "quote": "SuperMimic trains a humanoid tracker in 3 hours on a single GPU, surpassing a SoTA baseline trained for 7 days on 128 GPUs.What's the secret? Together with @fei_yang_wu, we dug in.Spoiler: it's differentiable planning with stable and effective gradients. 🧵 (1/5)Blog:…"
      },
      {
        "author": "Lain",
        "handle": "@Lain_Ego0",
        "url": "https://x.com/Lain_Ego0/status/2127294406781022567",
        "quote": "Built a CPU-only MuJoCo digital twin for the ROBOCON 2027 cargo mission. Here's a full autonomous run: 8 boxes delivered, 4 zones stacked two high500 Hz physics and a 50 Hz control stack running with zero ground-truth access:Locomotion: SuperMimic blind velocity policy (ONNX)…"
      },
      {
        "author": "Berkeley AI Research",
        "handle": "@berkeley_ai",
        "url": "https://x.com/berkeley_ai/status/2121011370929909886",
        "quote": "Congratulations to BAIR Researchers fromRoberto Horowitz, @pabbeel and @KoushilSreenath labs whose paper \"SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model,\" was awarded the Best Conference Paper at @corl_conf yesterday in Austin!  #CoRL2026…"
      }
    ],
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
    "whyItEndures": "Previously, reconstructing object meshes and location in the frame from just one monocular image was incredibly difficult and required complex and expensive hardware/software. SAM 3D is one large learned network that takes as input a single camera capture of a scene, plus the mask of the object whose mesh in the scene we want to obtain, and outputs a simulator-ready mesh along with its spatial transformation relative to the camera. This is a game changer for research in animation, real2sim, and many many other tangential fields where it previously took enormous people power and hours to convert simple real world objects into meshes. SAM 3D also comes from an incredible lineage of Meta FAIR research projects on promptable 2D segmentation (Segment-Anything-Model).",
    "benchmarkContrast": "",
    "communityVoices": [
      {
        "author": "AI at Meta",
        "handle": "@AIatMeta",
        "url": "https://x.com/AIatMeta/status/2062920724944507095",
        "quote": "Big congrats to our SAM 3D team for receiving a Best Paper Honorable Mention at #CVPR26! This prestigious recognition underscores their incredible work pushing the boundaries of computer vision.Read the paper here: https://t.co/jr59xlzwlX"
      },
      {
        "author": "ComfyUI",
        "handle": "@ComfyUI",
        "url": "https://x.com/ComfyUI/status/2094457017620693232",
        "quote": "SAM 3D Body is open-source, so it can be run locally or on Comfy Cloud.Extract motion from a recording → bring it into Blender → control the camera → use the result with Seedance 2.5More control over body motion and camera movement.To try this workflows, links below 👇"
      },
      {
        "author": "Mickmumpitz",
        "handle": "@mickmumpitz",
        "url": "https://x.com/mickmumpitz/status/2100976491496358121",
        "quote": "Changing the camera with MiniMax H3 and SAM 3D Body while keeping the environment consistent. If I'd known I'd get it working this fast, I would have said something smart...  More examples below!"
      },
      {
        "author": "atharva ☆",
        "handle": "@k7agar",
        "url": "https://x.com/k7agar/status/1991594389706277358",
        "quote": "sam3d can reconstruct a full human mesh just from hand pos (!!!) https://t.co/NbG5zvakF7"
      },
      {
        "author": "DEXTUNE",
        "handle": "@dextune",
        "url": "https://x.com/dextune/status/2125590328983912518",
        "quote": "SAM 3D ObjectsReconstruct object shape, texture, and layout from a single imageDeveloped by Meta Superintelligence Labs, SAM 3D Objects reconstructs full 3D objects, including their pose.It handles small objects, occlusions, unusual poses, and cluttered scenes.Code, model…"
      }
    ],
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
    "whyItEndures": "LeRobot is a cheap and open-source robotics platform that can be acquired by anyone who is interested in starting robotics research.  LeRobot comprises of 3D printed linkages and off-the-shelve servo motors available for anyone to purchase, and it has become the staple of robot learning courses (such as Prof. Krishna Murthy's Hands-on Robot Learning at JHU), hobbyist projects, and even some research projects (where it might serve as an initialization platform). LeRobot's other successful trait as an open research project, which is less discussed in the manifesto, is building community. Even though LeRobot was certainly not the first publicly available open-source robot learning stack, it was able to build a large following thanks to targeted media campaign from its creator Huggingface, which snowballed into a constantly evolving codebase that kept the project fueling.",
    "benchmarkContrast": "",
    "communityVoices": [
      {
        "author": "NVIDIA Robotics",
        "handle": "@NVIDIARobotics",
        "url": "https://x.com/NVIDIARobotics/status/2008636752651522152",
        "quote": "Accelerating open-source physical AI. 🤖NVIDIA is collaborating with @huggingface to bring open-source NVIDIA Isaac technologies into the @LeRobotHF framework, making end-to-end robot development faster and more accessible.🔹 Connecting 2M+ NVIDIA robotics developers with 13M…"
      },
      {
        "author": "Stone Tao",
        "handle": "@Stone_Tao",
        "url": "https://x.com/Stone_Tao/status/1910101218241978537",
        "quote": "as someone who started in rl, I check if manipulation robots are modelled well and run fine in sim by checking if they can learn to pick up objects via RL. Slowly adding these test scripts for robot arms in ManiSkill, including SO100 here!"
      },
      {
        "author": "Pranay Joshi",
        "handle": "@pranayjoshi_4",
        "url": "https://x.com/pranayjoshi_4/status/2092669089454153944",
        "quote": "Robot data bugs are expensive.Physlint catches them before training:✓ NaNs✓ Broken episodes✓ Timestamp gaps✓ Bad schemas✓ Frozen cameras✓ Corrupt videoLocal-first. Deterministic. CI-ready.Public alpha for LeRobot v3.x. More formats coming.pip install…"
      },
      {
        "author": "jade",
        "handle": "@jadechoghari",
        "url": "https://x.com/jadechoghari/status/2010734924714697063",
        "quote": "⭐️ π₀-FAST is now in LeRobot ⭐️I’m excited to share my latest work in @LeRobotHF: bringing π₀-FAST fully into the stack.The original Pi-FAST implementation was only available in JAX, so we rebuilt it in PyTorch, starting from π₀, including the cross entropy loss objective,…"
      },
      {
        "author": "Lysandre",
        "handle": "@LysandreJik",
        "url": "https://x.com/LysandreJik/status/2118628496419311723",
        "quote": "LeRobot v0.7.0 is out, and this is a very big one 🦾You can now talk/steer a robot while it’s running; change its task:`/subtask pick up the red cube`Ask what it sees:`/vqa how many cubes are left?`Or give it a higher-level goal:`/autosteer clear the table`and let…"
      },
      {
        "author": "Remi Cadene",
        "handle": "@RemiCadene",
        "url": "https://x.com/RemiCadene/status/1886823939856589296",
        "quote": "⭐ The first foundational model available on @LeRobotHF ⭐Pi0 is the most advanced Vision Language Action model. It takes natural language commands as input and directly output autonomous behavior.It was trained by @physical_int and ported to pytorch by @m_olbap👇🧵"
      }
    ],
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

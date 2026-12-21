# Kalle Huhta-Koivisto — Technical Engineering Portfolio

Static GitHub Pages portfolio showcasing robotics, control systems, industrial automation, full-stack software & databases, parallel computing (C++/SIMD/OpenMP/CUDA), Unity game systems, AI/ML workflows, and large-scale scouting leadership.

**Live Site (once GitHub Pages is enabled):** https://kalle-hk.github.io/github-potrfolio/  
**Integration & Media Review Tracker:** [PORTFOLIO_TODO.md](./PORTFOLIO_TODO.md)

## Enabling GitHub Pages

1. Open **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then click **Save**.

## Site Architecture

```text
.
├── .nojekyll
├── PORTFOLIO_TODO.md                           # Master tracker for assets, cuts/GIFs, and missing items
├── index.html                                  # Home: V1 Flagship Showcase + Supporting/Bundled cards + Leadership teaser
├── about.html                                  # Profile, Core Stack, Kimara 2024 & Toimen Pojat Leadership highlights
├── assets/
│   ├── css/style.css                           # Precision engineering design system (light + dark mode)
│   ├── js/main.js                              # Theme toggle, category filtering, progressive asset loader
│   ├── docs/                                   # Approved downloadable PDF reports (Piirtobotti & Junction Traffic ML)
│   └── media/<project-slug>/                   # Per-project screenshots, trimmed ≤20s MP4 clips, ≤5 MB GIFs & cover stills
└── projects/
    ├── index.html                              # Filterable catalog of all 19 project pages (23 technical projects)
    │
    │   # Flagship Projects (7)
    ├── river-rush.html                         # River Rush (2D Indie Game)
    ├── llm-soft-plc-robotic-arm.html           # Pick-and-Place 3-Cylinder Manipulator Control (IEC 61499 & LLM-Assisted)
    ├── piirtobotti.html                        # Piirtobotti (Tic-Tac-Toe Drawing Robot)
    ├── minseg-balancing-robot.html             # Self-Balancing Robot (MinSeg) — Digital & Optimal Control
    ├── handwriting-recognition-cnn.html        # Handwriting Recognition CNN
    ├── job-search-automation-pipeline.html     # Job Scout — Automated AI Job Discovery & Application Pipeline
    ├── fullstack-course-qa-webapp.html         # Full-Stack Course & Q&A Web App
    │
    │   # Supporting Projects (10)
    ├── robotic-assembly-welding-cell.html      # Robotic Assembly & Welding Cell (Visual Components 4.9)
    ├── autonomous-robot-ekf-localization.html  # Autonomous Robot Sensor Fusion & EKF Localization
    ├── decentralized-elevator-iec61499.html    # Decentralized Modular Elevator Control System (IEC 61499)
    ├── bsc-thesis-object-search.html           # B.Sc. Thesis: Object Search in Cluttered & Constrained Spaces
    ├── hsl-transit-database.html               # HSL Public Transit Relational Database
    ├── hourly-junction-traffic-ml.html         # Hourly Junction Traffic Prediction
    ├── parallel-computing-cpp-cuda.html        # Parallel Computing & GPU Optimization (C++ / SIMD / OpenMP / CUDA)
    ├── cpp-city-traffic-sim.html               # C++ City Traffic Simulation
    ├── industrial-hot-water-tank-plc.html      # Industrial Hot Water Tank PLC Control
    ├── control-estimation-sysid-labs.html      # Control, Estimation & System ID Labs
    │
    │   # Bundled Showcases (2 Pages Covering 6 Projects)
    ├── unity-systems-prototypes.html           # MergeTest + Scroondendeerus + HexCityBuilder
    └── google-workspace-automation.html        # Newsletter Sync + Meeting Reminder + Event Lifecycle Automation
```

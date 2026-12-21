# Kalle Huhta-Koivisto — Technical Engineering Portfolio

Static GitHub Pages portfolio showcasing robotics, control systems, industrial automation, full-stack software & databases, Unity game systems, AI/ML workflows, and large-scale scouting leadership.

**Live Site (once GitHub Pages is enabled):** https://kalle-hk.github.io/github-potrfolio/

## Enabling GitHub Pages

1. Open **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then click **Save**.

## Site Architecture

```text
.
├── .nojekyll
├── index.html                                  # Home: V1 Flagship Showcase + Supporting/Bundled cards + Leadership teaser
├── about.html                                  # Profile, Core Stack, Kimara 2024 & Toimen Pojat Leadership highlights
├── assets/
│   ├── css/style.css                           # Precision engineering design system (light + dark mode)
│   ├── js/main.js                              # Theme toggle, category filtering, automatic asset image loader
│   └── images/                                 # Drop project GIFs, PNGs, diagrams & photos here (see images/README.md)
└── projects/
    ├── index.html                              # Filterable catalog of all 16 project pages
    │
    │   # Flagship Projects (V1 Showcase)
    ├── river-rush.html                         # River Rush (2D Indie Game)
    ├── llm-soft-plc-robotic-arm.html           # LLM-Driven Soft-PLC Robotic Arm
    ├── piirtobotti.html                        # Piirtobotti (Tic-Tac-Toe Drawing Robot)
    ├── minseg-balancing-robot.html             # MinSeg Self-Balancing Robot (LQR)
    ├── handwriting-recognition-cnn.html        # Handwriting Recognition CNN
    ├── job-search-automation-pipeline.html     # Automated Job-Search & Application Pipeline
    ├── fullstack-course-qa-webapp.html         # Full-Stack Course & Q&A Web App
    │
    │   # Supporting Projects (V1 & Optional)
    ├── bsc-thesis-object-search.html           # B.Sc. Thesis: Object Search in Cluttered & Constrained Spaces
    ├── hsl-transit-database.html               # HSL Public Transit Relational Database
    ├── hourly-junction-traffic-ml.html         # Hourly Junction Traffic Prediction
    ├── parallel-computing-cpp-cuda.html        # Parallel Computing & GPU Optimization (C++ / SIMD / OpenMP / CUDA)
    ├── industrial-hot-water-tank-plc.html      # Industrial Hot Water Tank PLC Control
    ├── control-estimation-sysid-labs.html      # Control, Estimation & System ID Labs
    ├── cpp-city-traffic-sim.html               # C++ City Traffic Simulation
    │
    │   # Bundled Showcases
    ├── unity-systems-prototypes.html           # MergeTest + Scroondendeerus + HexCityBuilder
    └── google-workspace-automation.html        # Scout Newsletter Sync + Automated Meeting Agendas (JH x/2026)
```

## How Visual Assets Work

Every project page and card thumbnail has a styled blueprint placeholder linked via `data-asset-src` to its target filename in `assets/images/` (listed in `assets/images/README.md`). As soon as you drop the matching image/GIF into `assets/images/`, the site automatically replaces the placeholder with the real media.

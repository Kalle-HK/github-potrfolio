# PORTFOLIO_TODO.md — Master Portfolio Integration Tracker

**Raw materials source (read-only, untouched):** `C:\Users\kalle\Downloads\Portfolio preparation dump`  
**Portfolio workspace:** `c:\Users\kalle\Documents\Työhaku\Portfolio`  
**Media convention:** Per-project folders under `assets/media/<project-slug>/`; approved downloadable PDFs in `assets/docs/` (`piirtobotti-report.pdf` & `hourly-junction-traffic-prediction-report.pdf` only).  
**Media rules:** Videos >20s trimmed with cuts only (no effects/grading/speed/overlays); GIFs ≤800px, 10–12 fps, <5 MB; video still frames extracted for heading covers when no dedicated cover exists.

---

## A. Projects With Raw Materials in Dump (16 Projects)

### 1. Pick-and-Place 3-Cylinder Manipulator Control (IEC 61499 & LLM-Assisted Engineering) *(Existing — Renamed)*
- **Page:** `projects/llm-soft-plc-robotic-arm.html` | **Media:** `assets/media/pick-and-place-iec61499/`
- [x] Folder & assets copied (`pnp-stop-interlock-demo.mp4` — 9s, 2.86 MB)
- [x] Media processed (`pnp-stop-interlock-demo.gif` 1.04 MB, `cover-hmi-demo.png` frame at `00:04`)
- [x] Content/code updated (renamed title verbatim; added tray queue table, safety interlocks R8/R43/R60–R63, hybrid LLM Controller0→Controller3 table)
- [ ] Missing materials / Open questions: Optional Drive link to full HMI verification runs / traceability matrix

### 2. Self-Balancing Robot (MinSeg) *(Existing)*
- **Page:** `projects/minseg-balancing-robot.html` | **Media:** `assets/media/minseg-balancing-robot/`
- [x] Folder & assets copied
- [x] Media processed (`minseg-full-observer-cut.mp4` 00:02–00:22 / 6.98 MB, `minseg-full-observer-preview.gif` 4.02 MB, `minseg-lqr-kalman-cut.mp4` 00:02–00:22 / 6.37 MB, `minseg-lqr-kalman-preview.gif` 3.89 MB, `cover-minseg-balancing.jpg` at `00:18`)
- [x] Content/code updated (full summary, architecture comparison table, 44–72 Hz physical sampling-rate bounds, sim-to-real table)
- [ ] Missing materials / Open questions: Optional MATLAB/Simulink plots, GitHub/Drive links for uncut 45s/38s runs

### 3. Piirtobotti (Tic-Tac-Toe Drawing Robot) *(Existing — Finnish Translated)*
- **Page:** `projects/piirtobotti.html` | **Media:** `assets/media/piirtobotti/` | **Download:** `assets/docs/piirtobotti-report.pdf`
- [x] Folder & assets copied (downloadable `piirtobotti-report.pdf`, `wiring-diagram.jpg`, + 8 extracted DOCX photos/CAD/block diagram; `Arduino koodi.docx` read for specs only, not published)
- [x] Media processed (extracted all clean photos, OnShape CAD render, wiring & block diagrams with web-safe names)
- [x] Content/code updated (translated Finnish report to English, corrected CAD tool to OnShape + live OnShape URL, added TCS34725/DRV8825/610×890 workspace firmware details)
- [ ] Missing materials / Open questions: Optional short video/GIF of robot drawing if archived separately

### 4. B.Sc. Thesis: Object Search in Cluttered & Constrained Spaces *(Existing)*
- **Page:** `projects/bsc-thesis-object-search.html` | **Media:** `assets/media/bsc-thesis-object-search/` *(PDF NOT hosted directly)*
- [x] Folder & assets copied (extracted 6 high-res thesis figures from PDF; PDF kept out of repo per rules)
- [x] Media processed (6 clean figures labeled & integrated into visual hook + taxonomy gallery)
- [x] Content/code updated (full summary, 4-pillar taxonomy & quantitative benchmark table across 20 studies, research gaps)
- [ ] Missing materials / Open questions: Add external Aaltodoc or Google Drive link to thesis PDF

### 5. Robotic Assembly & Welding Cell (Visual Components 4.9) *(NEW — Supporting)*
- **Page:** `projects/robotic-assembly-welding-cell.html` | **Media:** `assets/media/robotic-assembly-welding-cell/`
- [x] Folder & assets copied (`project (1).vcmx` inspected only, not published)
- [x] Media processed (3 trimmed 18s clips from 2:55 simulation: `welding-cell-closeup-cut.mp4` 00:38–00:56, `welding-cell-handling-cut.mp4` 00:10–00:28, `welding-cell-dispatch-cut.mp4` 02:36–02:54; `welding-cell-preview.gif` 2.81 MB; `cover-welding-cell.jpg` at 00:50 + `cell-layout-overview.jpg` at 00:04)
- [x] Content/code updated (new Supporting page created with cell architecture & engineering challenges tables)
- [ ] Missing materials / Open questions: Optional Drive/YouTube link for full 2:55 walkthrough; review & prune the 3 cuts if desired

### 6. Decentralized Modular Elevator Control System (IEC 61499) *(NEW — Supporting)*
- **Page:** `projects/decentralized-elevator-iec61499.html` | **Media:** `assets/media/decentralized-elevator-iec61499/`
- [x] Folder & assets copied (text-only summary in dump; folder created)
- [x] Media processed (N/A — no visual assets provided in dump)
- [x] Content/code updated (new Supporting page created with `Btn_Lock`/`CabinControl`/`DoorControl` ECC table, Hard PLC vs. softPLC partitioning, and trade-offs)
- [ ] Missing materials / Open questions: **Missing cover image** (`cover-elevator-architecture.png` — EAE `ControlSBA` diagram, ECC screenshot, or HMI clip)

### 7. Autonomous Robot Sensor Fusion & EKF Localization *(NEW — Supporting)*
- **Page:** `projects/autonomous-robot-ekf-localization.html` | **Media:** `assets/media/autonomous-robot-ekf-localization/`
- [x] Folder & assets copied (text-only summary in dump; folder created)
- [x] Media processed (N/A — no visual assets provided in dump)
- [x] Content/code updated (new Supporting page created with full TurtleBot 4 Lite calibration, analytical Jacobians, EKF results & 1.41 m recovery test; cross-linked from `control-estimation-sysid-labs.html`)
- [ ] Missing materials / Open questions: **Missing cover plot** (`cover-ekf-trajectory.png` — Matplotlib EKF vs. dead-reckoning trajectory / perturbation recovery plot) + optional repo link

### 8. River Rush (2D Indie Game) *(Existing — Flagship)*
- **Page:** `projects/river-rush.html` | **Media:** `assets/media/river-rush/`
- [x] Folder & assets copied (8 extracted DOCX screenshots copied; `River Rush Code Progress.xlsx` used for telemetry table only, not published)
- [x] Media processed (5 trimmed ≤20s gameplay cuts, `river-rush-rapids-preview.gif` 4.73 MB, `cover-river-rapids.jpg` at `Cut2.mp4 00:02:20`)
- [x] Content/code updated (full systems breakdown, updated 48,601 LOC / 312 files / 95 asmdefs / 227 items / 51 recipes telemetry table, gallery, video reel)
- [ ] Missing materials / Open questions: Review & prune the 5 gameplay cuts; optional YouTube/Drive links for uncut Day 1 & Day 2 runs and future Steam page URL

### 9. Unity Systems & Prototypes *(Existing Bundle: MergeTest, Scroondendeerus, HexCityBuilder)*
- **Page:** `projects/unity-systems-prototypes.html` | **Media:** `assets/media/unity-systems-prototypes/`
- [x] Folder & assets copied (all 11 DOCX screenshots extracted & renamed cleanly across all 3 prototypes)
- [x] Media processed (3 MergeTest + 4 Scroondendeerus + 4 HexCityBuilder PNGs wired into galleries & Home bundle thumbnail)
- [x] Content/code updated (full verbatim prototype descriptions preserved across `#mergetest`, `#scroondendeerus`, `#hexcitybuilder`)
- [ ] Missing materials / Open questions: None required (optional repo/playable links)

### 10. Job Scout — Automated AI Job Discovery & Application Pipeline *(Existing — Renamed)*
- **Page:** `projects/job-search-automation-pipeline.html` | **Media:** `assets/media/job-scout/`
- [x] Folder & assets copied (text-only summary in dump; folder created)
- [x] Media processed (N/A — no images/videos included in dump)
- [x] Content/code updated (renamed title verbatim; added 3-layer architecture table, challenges table, and v0.1→v1.0 telemetry table)
- [ ] Missing materials / Open questions: **Missing cover visual** (`cover-job-scout-flow.png` — 3-stage pipeline flowchart / anonymized Gmail digest) + sanitized GitHub repo URL

### 11. Hourly Junction Traffic Prediction *(Existing)*
- **Page:** `projects/hourly-junction-traffic-ml.html` | **Media:** `assets/media/hourly-junction-traffic-ml/` | **Download:** `assets/docs/hourly-junction-traffic-prediction-report.pdf`
- [x] Folder & assets copied (downloadable PDF report + 4 extracted figures from PDF)
- [x] Media processed (`hourly-predictions-fig6.jpg`, `daily-averages-fig7.jpg`, `dataset-distributions.png`, `all-junctions-comparison.jpg`)
- [x] Content/code updated (full methodology, MSE comparison table across 3 junctions, chronological drift vs. K-fold CV analysis, direct PDF download)
- [ ] Missing materials / Open questions: Optional GitHub link to Jupyter notebook

### 12. Full-Stack Course & Q&A Web App *(Existing)*
- **Page:** `projects/fullstack-course-qa-webapp.html` | **Media:** `assets/media/fullstack-course-qa-webapp/`
- [x] Folder & assets copied (3 project-structure screenshots extracted from `Web Development.docx`)
- [x] Media processed (`sveltekit-routes-structure.png`, `migrations-docker-structure.png`, `deno-server-structure.png`)
- [x] Content/code updated (merged extracted screenshots with verified 5-service Svelte 5 / Deno / Hono / PostgreSQL 17 / Flyway 10 WSL architecture)
- [ ] Missing materials / Open questions: Live browser UI screenshots (running app), clean up stray scratch/zip files in source repo & move `JWT_SECRET` to env before publishing GitHub URL

### 13. HSL Public Transit Relational Database *(Existing — Finnish Translated)*
- **Page:** `projects/hsl-transit-database.html` | **Media:** `assets/media/hsl-transit-database/` *(PDF/ZIP NOT hosted directly)*
- [x] Folder & assets copied (extracted crisp 1784×932 UML diagram PNG; PDF & SQL zip read for facts/snippets only, not hosted per rules)
- [x] Media processed (`hsl-bcnf-uml-schema.png` integrated as hero visual & catalog thumbnail)
- [x] Content/code updated (translated English summary from 40-page Finnish report, all 22 BCNF relations, 3 indexes, analytics view, real SQL substitute-driver & CHECK constraint excerpts)
- [ ] Missing materials / Open questions: Optional external Google Drive link for the full Finnish PDF documentation

### 14. C++ City Traffic Simulation *(Existing)*
- **Page:** `projects/cpp-city-traffic-sim.html` | **Media:** `assets/media/cpp-city-traffic-sim/`
- [x] Folder & assets copied (3 PNGs extracted from `C++ Traffic Simulator.docx`)
- [x] Media processed (`uml-class-diagram.png`, `junction-queue-analysis.png`, `cumulative-traffic-flow.png`)
- [x] Content/code updated (merged Digiroad GeoJSON extensibility, Gaussian schedules & smart traffic light overview with verified WSL C++17 contributions)
- [ ] Missing materials / Open questions: Verify Aalto repo public policy; optional running SFML GUI screenshot

### 15. Google Workspace Automation *(Existing Bundle — Expanded to 3 Pipelines)*
- **Page:** `projects/google-workspace-automation.html` | **Media:** `assets/media/google-workspace-automation/`
- [x] Folder & assets copied (text-only summaries for Meeting Reminder & Tapahtuma Kalenteri in dump; folder created)
- [x] Media processed (N/A — no images/videos included in dump)
- [x] Content/code updated (full **Meeting Reminder** technical architecture + added **Pipeline #3: Tapahtuma Kalenteri Automaatti Muistutukset** with 40+ events/yr production telemetry)
- [ ] Missing materials / Open questions: **Missing visuals** (workflow diagrams / anonymized email or sheet screenshots for all 3 pipelines), full summary for Pipeline #1 (Scout Newsletter Sync), sanitized script repo & live Toimen Pojat site URL

### 16. Kimara 2024 Summer Camp — Wilderness Valley Master *(Existing on About Page — Finnish Translated)*
- **Page:** `about.html#kimara-2024` | **Media:** `assets/media/kimara-2024/`
- [x] Folder & assets copied (web-optimized copy of `20240726_114107.jpg` → `kimara-2024-camp-photo.jpg`, plus extracted `eramaalaakso-badge.png`)
- [x] Media processed (EXIF-corrected & resized 6.23 MB photo to 1200×1600 web JPEG; badge integrated cleanly)
- [x] Content/code updated (translated Finnish `Kimara Kesäleiri.docx` faithfully into English: 26.7.–3.8.2024, 5,500 attendees, 2,500+ youth across 20 stations, 4-tier hierarchy, 12 station leads & 50–80 concurrent volunteers)
- [ ] Missing materials / Open questions: None required!

---

## B. Existing Projects Without New Materials in This Dump (Tracked for Completeness)

### 17. Handwriting Recognition CNN
- **Page:** `projects/handwriting-recognition-cnn.html`
- [ ] Missing materials: Training curves, confusion matrix, sample prediction grid, GitHub URL, detailed architecture/regularization notes.

### 18. Parallel Computing & GPU Optimization (C++ / SIMD / OpenMP / CUDA)
- **Page:** `projects/parallel-computing-cpp-cuda.html` *(Core writeup populated from WSL)*
- [ ] Missing materials: Benchmark timings / speedup chart (`parallel-computing-benchmarks.png`).

### 19. Industrial Hot Water Tank PLC Control
- **Page:** `projects/industrial-hot-water-tank-plc.html`
- [ ] Missing materials: CODESYS logic overview, alarm state/interlock table, HMI/simulation screenshots, SCL snippet.

### 20. Control, Estimation & System ID Labs
- **Page:** `projects/control-estimation-sysid-labs.html` *(EKF TurtleBot project split into #7 above; remaining scope: MPC/QP, Lyapunov, ARX, SINDy)*
- [ ] Missing materials: Combined trajectory/error plots (`control-estimation-plots.png`), per-lab quantitative summaries.

### 21. Scout Newsletter-to-Website Sync Pipeline *(Pipeline #1 inside Google Workspace Automation)*
- **Page:** `projects/google-workspace-automation.html#scout-newsletter-sync`
- [ ] Missing materials: Detailed summary doc, before/after workflow diagram, sanitized repo URL, live site URL.

### 22. Toimen Pojat Troop Leadership & Event Operations *(About Page)*
- **Page:** `about.html#toimen-pojat`
- [ ] Missing materials: Troop photo (`toimen-pojat.jpg`), troop size, annual budget scale, and event headcounts.

---

## C. Visual Review Log (Generated Cuts, GIFs & Cover Screenshots)

| Project | Generated Asset | Source & Exact Timestamps | Size | Review Status |
|---|---|---|---|---|
| Pick-and-Place IEC 61499 | `pnp-stop-interlock-demo.mp4` | Copied verbatim (`00:00–00:09`, ≤20s) | 2.86 MB | [ ] Approve |
| Pick-and-Place IEC 61499 | `pnp-stop-interlock-demo.gif` | Full 9s loop (800px, 10 fps) | 1.04 MB | [ ] Approve |
| Pick-and-Place IEC 61499 | `cover-hmi-demo.png` | Still frame at `00:04` | 685 KB | [ ] Approve cover |
| MinSeg Balancing Robot | `minseg-full-observer-cut.mp4` | `full_observer (2).mp4` (`00:02–00:22`, 20s) | 6.98 MB | [ ] Approve / prune |
| MinSeg Balancing Robot | `minseg-full-observer-preview.gif` | `full_observer (2).mp4` (`00:05–00:11`, 6s, 10 fps) | 4.02 MB | [ ] Approve |
| MinSeg Balancing Robot | `minseg-lqr-kalman-cut.mp4` | `30 sec balancing video (1).mp4` (`00:02–00:22`, 20s) | 6.37 MB | [ ] Approve / prune |
| MinSeg Balancing Robot | `minseg-lqr-kalman-preview.gif` | `30 sec balancing video (1).mp4` (`00:04–00:10`, 6s, 10 fps) | 3.89 MB | [ ] Approve |
| MinSeg Balancing Robot | `cover-minseg-balancing.jpg` | `full_observer (2).mp4` still at `00:18` | 204 KB | [ ] Approve cover |
| Robotic Welding Cell | `welding-cell-closeup-cut.mp4` | `Robot Simulation.mp4` (`00:38–00:56`, 18s) | 5.60 MB | [ ] Approve / prune |
| Robotic Welding Cell | `welding-cell-handling-cut.mp4` | `Robot Simulation.mp4` (`00:10–00:28`, 18s) | 3.45 MB | [ ] Approve / prune |
| Robotic Welding Cell | `welding-cell-dispatch-cut.mp4` | `Robot Simulation.mp4` (`02:36–02:54`, 18s) | 3.41 MB | [ ] Approve / prune |
| Robotic Welding Cell | `welding-cell-preview.gif` | `Robot Simulation.mp4` (`00:44–00:54`, 10s, 760px, 10 fps) | 2.81 MB | [ ] Approve |
| Robotic Welding Cell | `cover-welding-cell.jpg` & `cell-layout-overview.jpg` | `Robot Simulation.mp4` stills at `00:50` & `00:04` | 132 KB / 167 KB | [ ] Approve covers |
| River Rush | `river-rapids-hydrodynamics-cut.mp4` | `Cut2.mp4` (`00:02:05–00:02:25`, 20s) | 20.36 MB | [ ] Approve / prune |
| River Rush | `town-foraging-inventory-cut.mp4` | `Cut1.mp4` (`00:00:22–00:00:40`, 18s) | 3.21 MB | [ ] Approve / prune |
| River Rush | `downstream-town-dialogue-cut.mp4` | `Cut3.mp4` (`00:00:10–00:00:28`, 18s) | 5.10 MB | [ ] Approve / prune |
| River Rush | `character-customization-cut.mp4` | `River Rush Full Run Day 1.mp4` (`00:00:05–00:00:25`, 20s) | 2.52 MB | [ ] Approve / prune |
| River Rush | `weather-rapids-exploration-cut.mp4` | `River Rush Full Run Day 2.mp4` (`00:07:30–00:07:48`, 18s) | 14.25 MB | [ ] Approve / prune |
| River Rush | `river-rush-rapids-preview.gif` | `Cut2.mp4` (`00:02:14–00:02:20`, 6s, 600px, 10 fps) | 4.73 MB | [ ] Approve |
| River Rush | `cover-river-rapids.jpg` | `Cut2.mp4` still at `00:02:20` | 370 KB | [ ] Approve cover |

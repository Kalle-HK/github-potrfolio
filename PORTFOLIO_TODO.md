# PORTFOLIO_TODO.md — Master Portfolio Integration Tracker

**Raw materials sources (read-only, untouched):**
- Dump #1: `C:\Users\kalle\Downloads\Portfolio preparation dump` (37 files)
- Dump #2: `C:\Users\kalle\Downloads\Portfolio additional information` (34 files)
- Dump #3: `C:\Users\kalle\Downloads\Portfoli third 3 information` (7 files)  
**Portfolio workspace:** `c:\Users\kalle\Documents\Työhaku\Portfolio`  
**Media convention:** Per-project folders under `assets/media/<project-slug>/`; approved downloadable PDFs in `assets/docs/` (`piirtobotti-report.pdf` & `hourly-junction-traffic-prediction-report.pdf` only); raw `.csv`/`.xlsx`/`.json`/`.vcmx`/`.zip`/`.docx` excluded from repo.  
**Media rules:** Videos >20s trimmed with cuts only (no effects/grading/speed/overlays); GIFs ≤800px, 10–12 fps, <5 MB; video still frames extracted for heading covers when no dedicated cover exists.

---

## A. Projects With Raw Materials in Dump (16 Projects)

### 1. Pick-and-Place 3-Cylinder Manipulator Control (IEC 61499 & LLM-Assisted Engineering) *(Existing — Renamed + Dump #3 Video)*
- **Page:** `projects/llm-soft-plc-robotic-arm.html` | **Media:** `assets/media/pick-and-place-iec61499/`
- [x] Folder & assets copied (`pnp-stop-interlock-demo.mp4` — 9s, 2.86 MB; Dump #3 2:00 video trimmed to `pnp-multi-queue-cut.mp4` — 20s, 0.34 MB)
- [x] Media processed (replaced rejected GIF with cropped HMI loop `pnp-multi-queue-preview.gif` — 01:07–01:15, 8s, 628×486, 308 KB; `cover-hmi-demo.png` frame at `00:04`)
- [x] Content/code updated (renamed title verbatim; added tray queue table, safety interlocks R8/R43/R60–R63, hybrid LLM Controller0→Controller3 table; wired both multi-queue 20s clip and 9s stop-interlock clip + new cropped HMI GIF)
- [ ] Missing materials / Open questions: Review new `pnp-multi-queue-preview.gif` & `pnp-multi-queue-cut.mp4` in Section C; optional Drive link to full HMI verification runs / traceability matrix

### 2. Self-Balancing Robot (MinSeg) *(Existing)*
- **Page:** `projects/minseg-balancing-robot.html` | **Media:** `assets/media/minseg-balancing-robot/`
- [x] Folder & assets copied
- [x] Media processed (`minseg-full-observer-cut.mp4` 00:02–00:22 / 6.98 MB, `minseg-full-observer-preview.gif` 4.02 MB, `minseg-lqr-kalman-cut.mp4` 00:02–00:22 / 6.37 MB, `minseg-lqr-kalman-preview.gif` 3.89 MB, `cover-minseg-balancing.jpg` at `00:18`)
- [x] Content/code updated (full summary, architecture comparison table, 44–72 Hz physical sampling-rate bounds, sim-to-real table)
- [ ] Missing materials / Open questions: Optional MATLAB/Simulink plots, GitHub/Drive links for uncut 45s/38s runs

### 3. Piirtobotti (Tic-Tac-Toe Drawing Robot) *(Existing — Finnish Translated + Dump #2 Match Video)*
- **Page:** `projects/piirtobotti.html` | **Media:** `assets/media/piirtobotti/` | **Download:** `assets/docs/piirtobotti-report.pdf`
- [x] Folder & assets copied (downloadable `piirtobotti-report.pdf`, `wiring-diagram.jpg`, + 8 extracted DOCX photos/CAD/block diagram; `Arduino koodi.docx` read for specs only, not published)
- [x] Media processed (extracted all clean photos, OnShape CAD render, wiring & block diagrams; Dump #2 4K match video trimmed into 3 cuts `piirtobotti-drawing-grid-cut.mp4` 18s / 12.99 MB, `piirtobotti-human-move-scan-cut.mp4` 18s / 12.70 MB, `piirtobotti-winning-move-serial-cut.mp4` 20s / 13.31 MB; looping GIF `piirtobotti-gameplay-preview.gif` 3.60 MB; match stills `completed-game-board.jpg` at `04:26` & `serial-monitor-win-state.jpg` at `04:32`; Dump #3 rotated `tic-tac-toe-gameplay.jpg`, `cardboard-prototype.jpg`, and `printed-stepper-mount.jpg` 90° CW upright)
- [x] Content/code updated (translated Finnish report to English, corrected CAD tool to OnShape + live OnShape URL, added TCS34725/DRV8825/610×890 workspace firmware details; wired 3 match clips + both stills into project page and upgraded Home card to live drawing GIF)
- [ ] Missing materials / Open questions: Review new Piirtobotti cuts/GIF/stills in Section C; optional external link to full uncut 04:34 match video

### 4. B.Sc. Thesis: Object Search in Cluttered & Constrained Spaces *(Existing + Dump #3 Copyright Clean)*
- **Page:** `projects/bsc-thesis-object-search.html` | **Media:** `assets/media/bsc-thesis-object-search/` *(PDF NOT hosted directly; 6 third-party paper figures removed)*
- [x] Folder & assets copied (`thesis-cover-title.png` from Dump #3; authored original `thesis-four-pillar-benchmark.svg` from own synthesis table; all 6 third-party paper figures removed)
- [x] Media processed (clean title cover wired into hero & Home card; original 4-pillar SVG benchmark chart wired into Section 3)
- [x] Content/code updated (full summary, 4-pillar taxonomy & quantitative benchmark table across 20 studies, research gaps; removed supervisor & advisor names for privacy)
- [ ] Missing materials / Open questions: Add external Aaltodoc or Google Drive link to thesis PDF

### 5. Robotic Assembly & Welding Cell (Visual Components 4.9) *(NEW — Supporting)*
- **Page:** `projects/robotic-assembly-welding-cell.html` | **Media:** `assets/media/robotic-assembly-welding-cell/`
- [x] Folder & assets copied (`project (1).vcmx` inspected only, not published)
- [x] Media processed (3 trimmed 18s clips from 2:55 simulation: `welding-cell-closeup-cut.mp4` 00:38–00:56, `welding-cell-handling-cut.mp4` 00:10–00:28, `welding-cell-dispatch-cut.mp4` 02:36–02:54; `welding-cell-preview.gif` 2.81 MB; `cover-welding-cell.jpg` at 00:50 + `cell-layout-overview.jpg` at 00:04)
- [x] Content/code updated (new Supporting page created with cell architecture & engineering challenges tables)
- [ ] Missing materials / Open questions: Optional Drive/YouTube link for full 2:55 walkthrough; review & prune the 3 cuts if desired

### 6. Decentralized Modular Elevator Control System (IEC 61499) *(NEW — Supporting + Dump #2 HMI)*
- **Page:** `projects/decentralized-elevator-iec61499.html` | **Media:** `assets/media/decentralized-elevator-iec61499/`
- [x] Folder & assets copied (`cover-elevator-hmi.png` — 114 KB HMI visualization copied from Dump #2)
- [x] Media processed (web-safe filename `cover-elevator-hmi.png` verified and integrated as hero cover & card thumbnail)
- [x] Content/code updated (new Supporting page created with `Btn_Lock`/`CabinControl`/`DoorControl` ECC table, Hard PLC vs. softPLC partitioning, trade-offs, and HMI visual integrated on project, Home, and Catalog pages)
- [ ] Missing materials / Open questions: Optional EAE `ControlSBA` / ECC block diagram screenshot or short HMI simulation clip

### 7. Autonomous Robot Sensor Fusion & EKF Localization *(NEW — Supporting + Dump #2 Plots)*
- **Page:** `projects/autonomous-robot-ekf-localization.html` | **Media:** `assets/media/autonomous-robot-ekf-localization/`
- [x] Folder & assets copied (7 Matplotlib plots copied from Dump #2: `task7-ekf-nominal.png`, `task7-ekf-offset.png`, `task5-localization.png`, `task6-trajectory.png`, `task6-heading.png`, `task6-velocity.png`, `grid-search-example.png`)
- [x] Media processed (all 7 PNG plots renamed cleanly and wired into hero visual, gallery, and Home card thumbnail)
- [x] Content/code updated (new Supporting page created with full TurtleBot 4 Lite calibration, analytical Jacobians, EKF results & 1.41 m recovery test, full 7-plot visual showcase; cross-linked from `control-estimation-sysid-labs.html`)
- [ ] Missing materials / Open questions: Optional GitHub repository link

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

### 10. Job Scout — Automated AI Job Discovery Pipeline *(Existing — Pruned to Discovery Only, Supporting)*
- **Page:** `projects/job-search-automation-pipeline.html` | **Media:** `assets/media/job-scout/`
- [x] Folder & assets copied (`gmail-digest-output.png` 62 KB & `apps-script-modules.png` 27 KB copied from Dump #2)
- [x] Media processed (privacy-redacted `gmail-digest-output.png` with solid black bar over personal email address; visually verified zero text bleed)
- [x] Content/code updated (pruned application/cover-letter/Web App drafting per user request; focused purely on bilingual EN/FI discovery, URL verification, scoring, deduplication & telemetry; wired both visuals into project page & card)
- [ ] Missing materials / Open questions: Review redacted `gmail-digest-output.png` in Section C; optional 3-stage pipeline flowchart & sanitized GitHub repo URL

### 11. Hourly Junction Traffic Prediction *(Existing)*
- **Page:** `projects/hourly-junction-traffic-ml.html` | **Media:** `assets/media/hourly-junction-traffic-ml/` | **Download:** `assets/docs/hourly-junction-traffic-prediction-report.pdf`
- [x] Folder & assets copied (downloadable PDF report + 4 extracted figures from PDF)
- [x] Media processed (`hourly-predictions-fig6.jpg`, `daily-averages-fig7.jpg`, `dataset-distributions.png`, `all-junctions-comparison.jpg`)
- [x] Content/code updated (full methodology, MSE comparison table across 3 junctions, chronological drift vs. K-fold CV analysis, direct PDF download)
- [ ] Missing materials / Open questions: Optional GitHub link to Jupyter notebook

### 12. Full-Stack Course & Q&A Web App *(Existing + Dump #3 Live UI)*
- **Page:** `projects/fullstack-course-qa-webapp.html` | **Media:** `assets/media/fullstack-course-qa-webapp/`
- [x] Folder & assets copied (3 project-structure screenshots from `Web Development.docx` + 5 live UI screenshots from Dump #3: `ui-course-questions-upvotes.png`, `ui-login-page.png`, `ui-courses-browse-create.png`, `ui-home-landing.png`, `ui-register-validation.png`)
- [x] Media processed (`ui-course-questions-upvotes.png` set as Hero cover & Home card thumbnail; `ui-login-page.png` + 3 architecture PNGs in primary gallery; remaining 3 UI views tucked in collapsible secondary gallery)
- [x] Content/code updated (merged live UI screenshots with verified 5-service Svelte 5 / Deno / Hono / PostgreSQL 17 / Flyway 10 WSL architecture)
- [ ] Missing materials / Open questions: Clean up stray scratch/zip files in source repo & move `JWT_SECRET` to env if publishing repo externally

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

### 15. Google Workspace Automation *(Existing Bundle — Expanded to 3 Pipelines + Dump #2 Visuals)*
- **Page:** `projects/google-workspace-automation.html` | **Media:** `assets/media/google-workspace-automation/`
- [x] Folder & assets copied (`meeting-reminder-gmail.png` 36 KB & `event-attendance-reminder-gmail.png` 30 KB copied from Dump #2)
- [x] Media processed (privacy-redacted both Gmail outputs with solid black bars over personal email address and Google Drive folder ID; visually verified zero text bleed)
- [x] Content/code updated (full **Meeting Reminder** technical architecture + **Pipeline #3: Tapahtuma Kalenteri Automaatti Muistutukset** with 40+ events/yr production telemetry + both redacted Gmail outputs wired into Pipelines #2 & #3 and Home card)
- [ ] Missing materials / Open questions: Review redacted Gmail screenshots in Section C; full summary & diagram for Pipeline #1 (Scout Newsletter Sync), sanitized script repo & live Toimen Pojat site URL

### 16. Kimara 2024 Summer Camp — Wilderness Valley Master *(Existing on About Page — Finnish Translated)*
- **Page:** `about.html#kimara-2024` | **Media:** `assets/media/kimara-2024/`
- [x] Folder & assets copied (web-optimized copy of `20240726_114107.jpg` → `kimara-2024-camp-photo.jpg`, plus extracted `eramaalaakso-badge.png`)
- [x] Media processed (EXIF-corrected & resized 6.23 MB photo to 1200×1600 web JPEG; badge integrated cleanly)
- [x] Content/code updated (translated Finnish `Kimara Kesäleiri.docx` faithfully into English: 26.7.–3.8.2024, 2,500+ youth across 20 stations, 4-tier hierarchy, 12 station leads & 50–80 concurrent volunteers; removed inaccurate 5,500 attendee count)
- [ ] Missing materials / Open questions: None required!

---

## B. Additional Projects (Updated in Dump #2 or Waiting on Materials)

### 17. Handwriting Recognition CNN *(Updated in Dump #2)*
- **Page:** `projects/handwriting-recognition-cnn.html` | **Media:** `assets/media/handwriting-recognition-cnn/`
- [x] Folder & assets copied (`prediction-grid.png` 432 KB, `dataset-alphabet-az.jpg` 83 KB, `dataset-letter-f-grid.jpg` 222 KB from Dump #2)
- [x] Media processed (cropped `dataset-alphabet-az.jpg` to `a–z` alphabet grid only at 1600×359; resized `dataset-letter-f-grid.jpg` to 1600×608; verified clean crops)
- [x] Content/code updated (wired prediction grid showing 81.25% on displayed subset alongside overall ~85% claim + both custom dataset visuals into project page, Home card, and Catalog card)
- [ ] Missing materials / Open questions: Review cropped `dataset-alphabet-az.jpg` in Section C; optional training/validation curves, confusion matrix, GitHub repo URL, and architecture/regularization notes

### 18. Parallel Computing & GPU Optimization (C++ / SIMD / OpenMP / CUDA) *(Updated in Dump #2)*
- **Page:** `projects/parallel-computing-cpp-cuda.html` | **Media:** `assets/media/parallel-computing-cpp-cuda/` *(Raw `.csv`/`.xlsx`/`.json` excluded per rules)*
- [x] Folder & assets copied (6 benchmark PNG plots copied from Dump #2: `01-course-overview-dashboard.png`, `02-cp-progression.png`, `03-cp-scaling-by-size.png`, `04-is-progression.png`, `05-mf-so-comparison.png`, `06-thread-scaling-efficiency.png`; `BENCHMARK_SUMMARY.md` used for HTML tables only; no `.csv`/`.xlsx`/`.json` committed)
- [x] Media processed (all 6 benchmark plots renamed cleanly and wired into hero dashboard, gallery, Home card, and Catalog card)
- [x] Content/code updated (added verified hardware benchmark tables: 426.2× CP / 1.82 TOPS, 124.4× IS / 330 Grect/s, 17.8× MF, 4.2× SO across CPU/SIMD/OpenMP/CUDA)
- [ ] Missing materials / Open questions: Optional GitHub repo link (if Aalto course policy permits)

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
| Pick-and-Place IEC 61499 | `pnp-stop-interlock-demo.mp4` | Copied verbatim (`00:00–00:09`, ≤20s) | 2.86 MB | [x] Approve |
| Pick-and-Place IEC 61499 *(Dump #3)* | `pnp-multi-queue-preview.gif` | `Pick-and-Place ... new video.mp4` (`00:01:07–00:01:15`, 8s, cropped 628×486 HMI, 10 fps) | 308 KB | [ ] Approve replacement GIF |
| Pick-and-Place IEC 61499 *(Dump #3)* | `pnp-multi-queue-cut.mp4` | `Pick-and-Place ... new video.mp4` (`00:01:04–00:01:24`, 20s uncropped multi-queue) | 0.34 MB | [ ] Approve clip |
| Pick-and-Place IEC 61499 | `cover-hmi-demo.png` | Still frame at `00:04` | 685 KB | [x] Approve cover |
| MinSeg Balancing Robot | `minseg-full-observer-cut.mp4` | `full_observer (2).mp4` (`00:02–00:22`, 20s) | 6.98 MB | [x] Approve  |
| MinSeg Balancing Robot | `minseg-full-observer-preview.gif` | `full_observer (2).mp4` (`00:05–00:11`, 6s, 10 fps) | 4.02 MB | [x] Approve |
| MinSeg Balancing Robot | `minseg-lqr-kalman-cut.mp4` | `30 sec balancing video (1).mp4` (`00:02–00:22`, 20s) | 6.37 MB | [x] Approve  |
| MinSeg Balancing Robot | `minseg-lqr-kalman-preview.gif` | `30 sec balancing video (1).mp4` (`00:04–00:10`, 6s, 10 fps) | 3.89 MB | [x] Approve |
| MinSeg Balancing Robot | `cover-minseg-balancing.jpg` | `full_observer (2).mp4` still at `00:18` | 204 KB | [x] Approve cover |
| Robotic Welding Cell | `welding-cell-closeup-cut.mp4` | `Robot Simulation.mp4` (`00:38–00:56`, 18s) | 5.60 MB | [x] Approve  |
| Robotic Welding Cell | `welding-cell-handling-cut.mp4` | `Robot Simulation.mp4` (`00:10–00:28`, 18s) | 3.45 MB | [x] Approve  |
| Robotic Welding Cell | `welding-cell-dispatch-cut.mp4` | `Robot Simulation.mp4` (`02:36–02:54`, 18s) | 3.41 MB | [x] Approve  |
| Robotic Welding Cell | `welding-cell-preview.gif` | `Robot Simulation.mp4` (`00:44–00:54`, 10s, 760px, 10 fps) | 2.81 MB | [x] Approve |
| Robotic Welding Cell | `cover-welding-cell.jpg` & `cell-layout-overview.jpg` | `Robot Simulation.mp4` stills at `00:50` & `00:04` | 132 KB / 167 KB | [x] Approve covers |
| River Rush | `river-rapids-hydrodynamics-cut.mp4` | `Cut2.mp4` (`00:02:05–00:02:25`, 20s) | 20.36 MB | [x] Approve  |
| River Rush | `town-foraging-inventory-cut.mp4` | `Cut1.mp4` (`00:00:22–00:00:40`, 18s) | 3.21 MB | [x] Approve  |
| River Rush | `downstream-town-dialogue-cut.mp4` | `Cut3.mp4` (`00:00:10–00:00:28`, 18s) | 5.10 MB | [x] Approve  |
| River Rush | `character-customization-cut.mp4` | `River Rush Full Run Day 1.mp4` (`00:00:05–00:00:25`, 20s) | 2.52 MB | [x] Approve  |
| River Rush | `weather-rapids-exploration-cut.mp4` | `River Rush Full Run Day 2.mp4` (`00:07:30–00:07:48`, 18s) | 14.25 MB | [x] Approve |
| River Rush | `river-rush-rapids-preview.gif` | `Cut2.mp4` (`00:02:14–00:02:20`, 6s, 600px, 10 fps) | 4.73 MB | [x] Approve |
| River Rush | `cover-river-rapids.jpg` | `Cut2.mp4` still at `00:02:20` | 370 KB | [x] Approve cover |
| Piirtobotti *(Dump #2)* | `piirtobotti-drawing-grid-cut.mp4` | `Piirtobotti a full game.mp4` (`00:00:06–00:00:24`, 18s) | 12.99 MB | [ ] Approve / prune |
| Piirtobotti *(Dump #2)* | `piirtobotti-human-move-scan-cut.mp4` | `Piirtobotti a full game.mp4` (`00:02:58–00:03:16`, 18s) | 12.70 MB | [ ] Approve / prune |
| Piirtobotti *(Dump #2)* | `piirtobotti-winning-move-serial-cut.mp4` | `Piirtobotti a full game.mp4` (`00:04:14–00:04:34`, 20s) | 13.31 MB | [ ] Approve / prune |
| Piirtobotti *(Dump #2)* | `piirtobotti-gameplay-preview.gif` | `Piirtobotti a full game.mp4` (`00:00:10–00:00:17`, 7s, 300px, 10 fps) | 3.60 MB | [ ] Approve |
| Piirtobotti *(Dump #2)* | `completed-game-board.jpg` & `serial-monitor-win-state.jpg` | `Piirtobotti a full game.mp4` stills at `00:04:26` & `00:04:32` | 302 KB / 264 KB | [ ] Approve stills |
| Job Scout *(Dump #2)* | `gmail-digest-output.png` | Redacted black bar over personal email | 62 KB | [ ] Approve redaction |
| Google Workspace Automation *(Dump #2)* | `meeting-reminder-gmail.png` & `event-attendance-reminder-gmail.png` | Redacted black bars over email & Drive folder ID | 36 KB / 30 KB | [ ] Approve redactions |
| Handwriting CNN *(Dump #2)* | `dataset-alphabet-az.jpg` | Cropped to `a–z` alphabet grid only (1600×359) | 83 KB | [ ] Approve crop |
| Piirtobotti *(Dump #3)* | `tic-tac-toe-gameplay.jpg`, `cardboard-prototype.jpg`, `printed-stepper-mount.jpg` | Rotated 90° clockwise upright | — | [ ] Approve rotations |
| B.Sc. Thesis *(Dump #3)* | `thesis-cover-title.png` & `thesis-four-pillar-benchmark.svg` | Title cover + original 4-pillar synthesis SVG chart | 17 KB / 6 KB | [ ] Approve visuals |

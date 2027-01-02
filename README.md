# AIS Mod — Official Releases

Public release hub for **AIS Mod** (formerly *Atharv Mod*), an independent student study companion Android app for **Atharv International School**.

> Source code stays private; this repository hosts public APK releases, SHA-256 digests, and changelogs only.

## Download Latest Release

- **[Download Latest APK (Releases Page)](https://github.com/waguri-paglu/ais-mod-releases/releases/latest)**
- **Current Published Release (`v1.7.5`, Build 22 — Release):** [`AISMod-v1.7.5.apk`](https://github.com/waguri-paglu/ais-mod-releases/releases/download/v1.7.5/AISMod-v1.7.5.apk) *(~12 MB • SHA-256: `2000d3460d8c80e2cce9e8a0672b67756f2d89ded287dcf806c9809668068712`)*

> **Note:** Starting with **`v1.7.5`**, official downloads ship as a **signed, R8-minified Release APK** (`com.waguripaglu.aismod`, ~12 MB) with the permanent signing key, liquid-glass **"A"** emblem, live instant FCM push, and compulsory in-app auto-updates directly from this repository. If you previously installed a *debug* build (`com.waguripaglu.aismod.debug` or pre-1.7 *Atharv Mod*), uninstall it once after installing this Release APK — every future update installs cleanly in-place.

## How to Install (Android 8.0+)

1. Open the **[Latest Release](https://github.com/waguri-paglu/ais-mod-releases/releases/latest)** page and tap the `.apk` asset.
2. Open the downloaded `.apk` from your notifications or **Downloads** folder.
3. If prompted, allow **Install unknown apps** for your browser or file manager, then tap **Install**.
4. Open **AIS Mod** and sign in with your Student ERP **Username** and **Password**.

## Key Features & Content Library

### 📚 Study Material Library (`747+` Files • `71` Subfolders • **`10.41 GB`**)
Recursive Google Drive browser with header **Search** button, frosted cross-folder Material Search overlay (symbol-agnostic fuzzy matching — `HC` = `H.C.` = `hc`, typo tolerant — with folder-path breadcrumbs and direct jump to CPT/PPT Results or JEE PYQs), Drive PDF viewing, and **permanent offline caching** for interactive `.json` assignment/Q&A docs:
- **Chemistry (JEE) — `263` files** (UC Notes, Handwritten, Inorganic, Organic, Physical, Modules, Reference Books, Varun Adv Revision)
- **Maths (JEE) — `257` files** (Allen Class 12 Modules, Extra/UC Notes, Handwritten, Rajeev Rastogi Sir, Vikas Gupta Sir, Modules, Reference Books, Varun Adv Revision)
- **Physics (JEE) — `205` files** (Extra/UC Notes, Handwritten, Nithin Sachan Sir incl. `INPHO`, Modules, Reference Books, Varun Adv Revision)
- **School Homework & Assignments — `22` files** (Diwali HW, SA-1 & SA-2 Assignments + interactive JSON Q&A docs)

### 🎬 Video Lectures Hub
- Nested folders & breadcrumbs synced live from Supabase with **linked Batch Notes & Class PPTs** jumping straight into the matching Docs folder.
- **100% zero-WebView VLC-style Media3 ExoPlayer** (`TextureView`) streaming directly from Google Drive with fullscreen landscape, Hold-to-2x, double-tap ±10s seek, brightness/volume swipes, lock, Fit/Fill/Zoom, minimal Liquid Glass loader, thin VLC scrubber, `Auto / 480p / 720p / 1080p` quality switching, Picture-in-Picture, Skip Intro, clickable Chapters, and Timestamp Bookmarks.
- Built-in **4-part parallel HTTP Range resumable downloader** saving offline MP4s into `Downloads/AISMod/` with Pause / Resume / Cancel, live MB/s + ETA, MP4 header verification, and `403` Drive fallback.

### 💬 Support Tickets & 11-Category Alerts *(new in `v1.7.5`)*
- **Private 2-Way Support Tickets (`More → About → Support Tickets`):** Open anonymous `AIS-XXXX` threads with optional contact info and screenshots, reply back-and-forth with admin directly in-app, and keep **closed threads permanently saved in history**.
- **11 Dedicated Notification Channels (`More → Alerts`):** Per-category toggles for *Answer Keys*, *Exam Results*, *School Notices*, *Exam Reminders*, *Support Ticket Replies*, *AIS Mod Announcements*, *New Papers & Lectures*, *App Updates*, *Maintenance & Status*, *Focus Timer*, and *Downloads* with 15-min polling, deduplication, and zero-update runtime FCM support.

### 🗂 JEE PYQ Vault (`213` Papers • **`18,123`** Questions)
- **`173` JEE Main (`2002–2025`)** + **`40` JEE Advanced (`2007–2026`)** — `6,041` Physics, `6,041` Chemistry, `6,041` Maths.
- **`4,511` inline vector SVGs** + `33` image diagrams — **`0` missing diagram flags**.
- **Class 11 sub-topic overlay:** **`7,961` tagged questions** across **`188` exact topics** (auto-updated OTA with SHA-256 cache refresh).
- **`2026/27 In-Syllabus Only` toggle**, offline downloads, bookmarks, practice mode, and official **`BONUS` / Marks to All** scoring (`52` questions).

### 📝 Institute Paper Solutions (`22` Papers • **`1,200`** Questions • `109` SVGs)
- **CPT (9 papers):** `CPT-02` to `CPT-10` (`75 Qs` each)
- **MCPT (3 papers):** `MCPT-01` to `MCPT-03` (`75 Qs` each)
- **PPT (10 papers):** `PPT-01`, `PPT-02`, `PPT-04`, `PPT-05`, `PPT-07`, `PPT-09` to `PPT-13` (`30 Qs` each)
- **Verified `.json` Answer Key Priority:** Once a paper's `.json` solution is uploaded, Check Your Marks & Solutions grade by the `.json` answer and display an amber warning directly beneath the solution whenever the school notice key disagrees.

### 🧪 Smart CBT Mock Test Engine (`Study → Mock Drill`)
- **6 Mock Modes:** Next CPT Prep (`75 Qs`), Next PPT Prep (`30 Qs`), Full Syllabus CPT (`75 Qs`), Full Syllabus PPT (`30 Qs`), Custom Mock Drill (3 independent P/C/M search boxes across 45 Class 11 chapters / 188 topics), and Whole JEE Exam Paper.
- **Home Mock Drill Tracker:** Cloud-synced `Completed`, `Quit Mid-Way`, and `Last Score`.

### ✨ Core Tech
- **100% Zero-WebView UI:** Native `JLatexMathDrawable` inline typesetting + synchronous `AndroidSVG` diagrams + native Media3 `ExoPlayer`.
- **Home & Planner Dashboard:** Attendance/schedule summary, live announcements, exam countdown, 3-day answer key result watch, and performance trend chart.
- **Exams & Toppers Analysis:** Competitive & Regular/Board breakdowns, toppers leaderboard, OMR review, What-If simulator, and automatic Mistake Notebook sync.

## Report a Bug or Content Removal Request

- **Inside the app:** **More → About → Report issue or content removal** (attach a screenshot and select **`Content Removal`**).
- **On GitHub:** Open an issue in the [Issues](https://github.com/waguri-paglu/ais-mod-releases/issues) tab of this repository.

## Developer

- **Yash Daive** (`waguri-paglu`) — Class 11 Science, Atharv International School
- Instagram: [@_ur_yashu_](https://instagram.com/_ur_yashu_)
- Email: `yashdaive@hotmail.com`

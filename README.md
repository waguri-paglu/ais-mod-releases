# Atharv Mod — Official Releases

Public release hub for **Atharv Mod**, the custom student companion Android app for **Atharv International School**.

> Source code stays private; this repository hosts public APK releases and changelogs only.

## Download Latest Release

- **[Download Latest APK (Releases Page)](https://github.com/waguri-paglu/atharv-mod-releases/releases/latest)**
- **Direct APK (`v1.7.1`):** [`AtharvMod-v1.7.1-debug.apk`](https://github.com/waguri-paglu/atharv-mod-releases/releases/download/v1.7.1/AtharvMod-v1.7.1-debug.apk)

## How to Install (Android 8.0+)

1. Open the **[Latest Release](https://github.com/waguri-paglu/atharv-mod-releases/releases/latest)** page and tap the `.apk` file under **Assets**.
2. Once downloaded, tap the `.apk` file in your notifications or **Downloads** folder.
3. If Android asks, allow **Install unknown apps** for your browser or file manager, then tap **Install**.
4. Open **Atharv Mod** and sign in with your Student ERP **Username** and **Password**.

## Key Features & Content Library

### 📚 Study Material Library (`747` Files • `71` Subfolders • **`10.41 GB`**)
Recursive Google Drive browser with header Search button, frosted cross-folder Material Search overlay (folder-path breadcrumbs & direct folder jump), Drive link viewing for PDFs, and **permanent offline caching** for interactive `.json` assignment/Q&A documents:
- **Chemistry (JEE) — `263` files:** UC Notes (42), Handwritten Notes (27), Inorganic Notes (51 — Amitabh Sharma Sir & Vishal Joshi Sir), Organic Notes (51 — Pankaj Sir EaJEE, Rohit Agarwal Sir & Surendra K Mishra Sir), Physical Notes (30 — Akhilesh Kumar Kanther Sir & Dr. Gopal Chaturvedi Sir), PW Arjuna/Lakshya/Prayas Modules (13), Reference Books (6), Varun Adv Revision (42).
- **Maths (JEE) — `257` files:** Allen Class 12 JEE Modules (12), Extra/UC Notes (45), Handwritten Notes (24), Rajeev Rastogi Sir (62), Vikas Gupta Sir (71), PW Arjuna/Lakshya/Prayas Modules (13), Reference Books (10), Varun Adv Revision (19).
- **Physics (JEE) — `205` files:** Extra/UC Notes (43), Handwritten Notes (36), Nithin Sachan Sir (77 incl. `INPHO`), PW Arjuna/Lakshya/Prayas Modules (14), Reference Books (10), Varun Adv Revision (22).
- **School Homework & Assignments — `22` files:** Diwali Homework 11th (15), SA-1 Assignments (3), SA-2 Assignments (2 PDFs + 2 interactive JSON Q&A docs).

### 🗂 JEE PYQ Vault (`213` Papers • **`18,123`** Questions)
- **`173` JEE Main (`2002–2025`)** + **`40` JEE Advanced (`2007–2026`)** — `6,041` Physics, `6,041` Chemistry, `6,041` Maths.
- **`4,511` inline vector SVGs** (incl. `127` restored missing-in-question + `1,918` helpful visual diagrams) + `33` image diagrams — **`0` missing diagram flags**.
- **Exact Class 11 sub-topic overlay:** **`7,961` tagged questions** across **`188` exact topics** (auto-updated over the air with SHA-256 cache refresh, zero APK update required).
- **`2026/27 In-Syllabus Only` toggle**, offline batch downloads, bookmarks, practice mode, and official **`BONUS` / Marks to All** scoring (`52` questions).

### 📝 Institute Paper Solutions (`22` Papers • **`1,200`** Questions • `109` SVGs)
- **CPT (9 papers, 75 Qs each = 675 Qs, 90 SVGs):** `CPT-02` to `CPT-10`
- **MCPT (3 papers, 75 Qs each = 225 Qs, 16 SVGs):** `MCPT-01` to `MCPT-03`
- **PPT (10 papers, 30 Qs each = 300 Qs, 3 SVGs):** `PPT-01`, `PPT-02`, `PPT-04`, `PPT-05`, `PPT-07`, `PPT-09` to `PPT-13`

### 🧪 Smart CBT Mock Test Engine (`Study → Mock Drill`)
- **6 Mock Modes:**
  1. **Next CPT Prep** (`75 Qs • 25P/25C/25M • 3 hrs • JEE Main Only`, editable syllabus confirmation)
  2. **Next PPT Prep** (`30 Qs • 10P/10C/10M • 1 hr • JEE Main Only`, editable syllabus confirmation)
  3. **Full Syllabus CPT** (`75 Qs • 3 hrs • Adv+Mains / Mains / Adv`, cumulative chapter/topic cutoff)
  4. **Full Syllabus PPT** (`30 Qs • 1 hr • Adv+Mains / Mains / Adv`, cumulative chapter/topic cutoff)
  5. **Custom Mock Drill** (per-subject P/C/M question steppers, custom timer, exam source, and **45 Class 11 chapters / 188 brief topics** with separate Physics, Chemistry & Maths search boxes)
  6. **Whole JEE Exam Paper** (exact JEE Main / Advanced paper by year & shift + custom timer)
- **Home Mock Drill Tracker:** Cloud-synced `Completed`, `Quit Mid-Way`, and `Last Score` stats.

### ✨ Core App Features
- **100% Zero-WebView Native LaTeX & Diagrams:** Textbook inline `JLatexMathDrawable` typesetting + synchronous `AndroidSVG` (zoomable light-paper cards), Markdown comparison tables, and zero Chromium WebView crashes.
- **Home & Planner Dashboard:** Attendance/schedule summary, live announcements, upcoming exam countdown, 3-day answer key result watch (cloud score prediction), and interactive **Exam Performance Trend** chart.
- **Exams & Toppers Analysis:** Competitive + Regular/Board exam breakdowns with score, rank, toppers leaderboard, OMR review, What-If simulator, and automatic Mistake Notebook sync.
- **Liquid Glass UI:** Dynamic Material You palettes, frosted blur overlay dialogs, dark & light modes.

## Latest Changelog — `v1.6.5` (Build 12)

- Added **`4. Whole JEE Exam Paper`** mock dialog (Exam Type / Year / Exact Paper / Timer only).
- Split **`dialog-1` Chapter & Topic Picker** into 3 separate **Physics (17)**, **Chemistry (13)**, and **Maths (15)** sections with quick-jump pills and **3 independent chapter+topic search boxes**.
- Built on `v1.6.4`'s zero-WebView inline `JLatexMathDrawable` engine, SVG 2.0 `auto-start-reverse` fix across 191 PYQ papers & assignment MO diagrams, Markdown tables, full CPT/PPT quotas, and Supabase-synced Home Mock Drill Tracker.

**SHA-256 (`AtharvMod-v1.6.5-debug.apk`):**
```text
3a78e210403581c8f046fe786b6a5185557c87b480ec7676fad421b55ed4e11f
```

## Report a Bug or Content Removal Request

- **Inside the app:** Go to **More → About → Report Bug or Material Issue** (supports attaching a screenshot and selecting **`Content Removal`**).
- **On GitHub:** Open an issue in the [Issues](https://github.com/waguri-paglu/atharv-mod-releases/issues) tab of this repository.

## Developer

- **Yash Daive** (`waguri-paglu`) — Class 11 Science, Atharv International School
- Instagram: [@_ur_yashu_](https://instagram.com/_ur_yashu_)
- Email: `yashdaive@hotmail.com`

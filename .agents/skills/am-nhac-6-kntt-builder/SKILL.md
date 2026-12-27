---
name: am-nhac-6-kntt-builder
description: Architecture, design system, Web Audio API multi-timbre engine, SVG music notation, curriculum roadmap (SGK Âm nhạc 6 – Kết nối tri thức Chủ đề 1–8), and GitHub Pages deployment guide for continuing and expanding the wp37/am-nhac-6-kntt interactive music web app on Desktop.
---

# Học Liệu Số Âm Nhạc 6 (KNTT) — Builder & Extension Skill

Use this skill whenever extending `wp37/am-nhac-6-kntt` (or creating sibling interactive music-education sites for Âm nhạc 7–9 KNTT) so every new theme preserves the exact visual aesthetic, audio quality, notation clarity, and classroom-ready interactivity established in **Chủ đề 1 & Chủ đề 2**.

## 1. Repository & Live Deployment

- **GitHub Repository:** `https://github.com/wp37/am-nhac-6-kntt`
- **Live Site (GitHub Pages):** `https://wp37.github.io/am-nhac-6-kntt/`
- **Active Branch:** `gh-pages` (GitHub Pages deploys directly from `/` root of `gh-pages`).
- **Desktop Setup:**
  ```bash
  git clone https://github.com/wp37/am-nhac-6-kntt.git
  cd am-nhac-6-kntt
  python3 -m http.server 8000
  ```
  Open `http://localhost:8000` to preview locally. No build step or `npm install` is required.

## 2. Project File Architecture

```text
am-nhac-6-kntt/
├── index.html          # Semantic HTML5 shell, unit switcher, progress chip, projector mode toggle
├── css/styles.css      # Vanilla CSS design system, per-unit accent tokens, responsive + projector layout
├── js/audio.js         # Zero-dependency Web Audio API engine (window.MusicAudio)
├── js/notation.js      # SVG treble staff, Recorder fingering diagram, conducting diagrams (window.MusicNotation)
├── js/data.js          # Curriculum content, exercises, rhythm patterns, quizzes (window.CurriculumData)
├── js/app.js           # SPA lesson router, localStorage progress/journal, interactive studios, quiz runner
└── .agents/skills/am-nhac-6-kntt-builder/SKILL.md
```

## 3. Design System & UX Guidelines

Maintain the **Warm Conservatory / Sheet-Music Editorial** look across all themes:
- **Surfaces:** Warm ivory page (`--bg-page: #faf7f2`), crisp white cards (`--bg-surface: #ffffff`), subtle parchment (`--bg-subtle: #f3ede2`), dark studio panels (`#171d26`) ONLY for acoustic instrument/audio studios.
- **Typography:** `Playfair Display` (headings), `Be Vietnam Pro` (Vietnamese body/UI), `JetBrains Mono` (BPM, frequencies, Latin symbols).
- **Per-Unit Accent Tokens:** Each theme sets `body[data-unit="N"]` in `css/styles.css` with curated earth/jewel tones (never neon purple on dark):
  - Unit 1 (Tuổi học trò): Warm Amber/Terracotta (`#b45309`, tint `#fffbeb`)
  - Unit 2 (Cuộc sống tươi đẹp): Deep Teal (`#0f766e`, tint `#f0fdfa`)
  - Suggested Unit 3 (Nhớ ơn thầy cô): Burgundy/Rose (`#9f1239`, tint `#fff1f2`)
  - Suggested Unit 4 (Ước mơ hòa bình): Cobalt Blue (`#1d4ed8`, tint `#eff6ff`)
  - Suggested Unit 5 (Giai điệu quê hương): Bamboo Olive/Emerald (`#15803d`, tint `#f0fdf4`)
  - Suggested Unit 6 (Mẹ trong trái tim em): Warm Plum/Coral (`#be185d`, tint `#fdf2f8`)
  - Suggested Unit 7 (Âm nhạc nước ngoài): Slate Indigo (`#3730a3`, tint `#eef2ff`)
  - Suggested Unit 8 (Bác Hồ với thiếu nhi): Crimson Gold (`#b91c1c`, tint `#fef2f2`)
- **Classroom Support:** Always keep `body.projector-mode` readable on classroom projectors and ensure every interactive studio fits comfortably on phones (`<= 680px` breakpoint).
- **Avoid Clichés:** No purple-on-dark gradients, no glowing neon outlines, no pulsing pill badges, no over-nested cards, no external audio CDNs that break offline.

## 4. Audio & SVG Notation Engine Reference

### `window.MusicAudio` (`js/audio.js`)
- `startNote(noteKey, timbre, volume)` / `stopNote(noteKey, releaseSec)`: Polyphonic press-and-hold playback for virtual Piano & Melodica.
- `playNoteOnce(noteKey, durationSec, timbre, volume)`: One-shot note playback.
- `playPercussion(kind, accent)`: Synthesized classroom percussion — `'drum'` (Trống nhỏ), `'woodblock'` (Thanh phách), `'clap'` (Vỗ tay), `'pat'` (Vỗ đùi).
- `playSequence(items, bpm, timbre, onStep, onDone)`: Plays melodies/rhythms with synchronized visual callbacks. Each item accepts `{ note, beats, chord?, perc?, accent?, volume? }`.
- `getAnalyser()`: Returns `AnalyserNode` for real-time `<canvas>` oscilloscope rendering.
- `stopAllScheduled()`: Always invoked automatically on lesson switch via `runCleanup()` in `js/app.js`.
- **Built-in Timbres:** `'piano'`, `'recorder'`, `'melodica'`, `'strings'`.
  - When adding **Chủ đề 5** (*Giới thiệu khèn và sáo trúc*), add `'flute_bamboo'` (breathy sine + subtle vibrato LFO) and `'khen'` (rich fifth/drone reed harmonics) in `createVoice()`.
  - When adding **Chủ đề 6–7** (*Cung – nửa cung*, *Dấu hóa*), note that `NOTE_FREQS` already includes `#` sharps in octave 4 (`C#4`, `D#4`, `F#4`, `G#4`, `A#4`); add flat aliases (`Bb4`, `Eb4`, etc.) if needed.

### `window.MusicNotation` (`js/notation.js`)
- `renderStaffSVG(items, { timeSig, showVi, showLatin, activeIndex, spacing })`: Renders interactive treble-clef SVG staves with clickable `.staff-note` groups, ledger lines (`C4`), half/quarter/eighth/dotted notes, and measure bars.
  - Extend `renderStaffSVG` when adding **Chủ đề 7** to draw accidental glyphs (`♯`, `♭`, `♮`) to the left of note heads when `item.accidental` is set.
- `renderRecorderSVG(noteInfo)`: Renders soprano Recorder holes (`thumb`, `h1`, `h2`, `h3`, extendable to right-hand holes `h4–h7` for new notes in Chủ đề 4, 6, 8!).
- `renderConductingSVG(meter, activeBeat)`: Currently supports `'2/4'` and `'3/4'`. Add `'4/4'` (down → left → right → up: Mạnh – Nhẹ – Mạnh vừa – Nhẹ) for **Chủ đề 3**!

## 5. Curriculum Roadmap for Remaining Themes (SGK Âm nhạc 6 – KNTT)

When the user asks to add the next themes, follow the verified official KNTT syllabus:

1. **Chủ đề 3: Nhớ ơn thầy cô (SGK trang 21 – 28)**
   - Hát: *Thầy cô là tất cả*
   - Nghe nhạc: *Nhớ ơn thầy cô*
   - Lí thuyết âm nhạc: *Tìm hiểu nhịp 4/4 (C)* → build interactive **4/4 conducting diagram** + 4-beat accent trainer (`Mạnh – Nhẹ – Mạnh vừa – Nhẹ`).
   - Đọc nhạc: *Bài đọc nhạc số 2* (giai điệu *Suliko* nhịp 4/4) → interactive SVG staff + BPM control.
   - Thưởng thức âm nhạc: *Giới thiệu hình thức hát bè* → build **2-Voice Harmony Toggle** (nghe riêng Bè 1 / riêng Bè 2 / hòa cả 2 bè cùng lúc!).
   - Vận dụng – Sáng tạo + Trắc nghiệm CĐ 3.
2. **Chủ đề 4: Ước mơ hòa bình (SGK trang 29 – 35)**
   - Hát: *Những ước mơ*
   - Nghe nhạc: Trích đoạn Chương IV *Giao hưởng số 9* (*Ode to Joy* – Ludwig van Beethoven) → build playable *Ode to Joy* melody visualizer on staff + piano!
   - Thưởng thức âm nhạc: Nhạc sĩ **Văn Ký** và tác phẩm *Bài ca hy vọng*.
   - Nhạc cụ: Recorder hoặc Kèn phím (mở rộng nốt mới trang 34).
   - Vận dụng – Sáng tạo + Ôn tập học kì I.
3. **Chủ đề 5: Giai điệu quê hương (SGK trang 36 – 44)**
   - Hát: *Mưa rơi* (Dân ca Khơ Mú)
   - Nghe nhạc: Bản hòa tấu nhạc cụ dân tộc *Mừng hội hoa bông*
   - Đọc nhạc: *Bài đọc nhạc số 3*
   - Thưởng thức âm nhạc: Giới thiệu **Khèn** và **Sáo trúc** → add interactive sound comparison & instrument anatomy cards.
   - Vận dụng – Sáng tạo + Trắc nghiệm CĐ 5.
4. **Chủ đề 6: Mẹ trong trái tim em (SGK trang 45 – 52)**
   - Hát: *Chỉ có một trên đời*
   - Thưởng thức âm nhạc: Nhạc sĩ **Johannes Brahms** và tác phẩm *Lullaby* (playable Brahms Lullaby theme in 3/4!).
   - Lí thuyết âm nhạc: **Cung và nửa cung** → interactive keyboard visualizer highlighting whole steps (1 cung) vs half steps (1/2 cung: `E–F`, `B–C`).
   - Đọc nhạc: *Bài đọc nhạc số 4* & Nhạc cụ Recorder/Kèn phím trang 51.
   - Vận dụng – Sáng tạo + Trắc nghiệm CĐ 6.
5. **Chủ đề 7: Âm nhạc nước ngoài (SGK trang 53 – 58)**
   - Hát: *Hãy để mặt trời luôn chiếu sáng*
   - Nghe nhạc: *Auld Lang Syne* (dân ca Scotland — playable pentatonic theme!)
   - Lí thuyết âm nhạc: **Các bậc chuyển hóa, dấu hóa** (`♯` thăng, `♭` giáng, `♮` bình) → interactive note transformer on SVG staff + piano!
   - Đọc nhạc: *Bài đọc nhạc số 5*
   - Vận dụng – Sáng tạo + Trắc nghiệm CĐ 7.
6. **Chủ đề 8: Bác Hồ với thiếu nhi (SGK trang 59 – 66)**
   - Hát: *Bác Hồ – Người cho em tất cả*
   - Nghe nhạc: *Việt Nam quê hương tôi*
   - Thưởng thức âm nhạc: Bài hát *Như có Bác trong ngày đại thắng* (NS Phạm Tuyên)
   - Nhạc cụ: Recorder hoặc Kèn phím trang 64
   - Vận dụng – Sáng tạo + **Ôn tập cuối năm & Từ điển thuật ngữ âm nhạc tương tác**.

## 6. Step-by-Step Procedure to Add a New Theme

1. **Accent Theme (`css/styles.css`):** Add `body[data-unit="N"]` tokens. If there are > 3 unit tabs, make `.unit-switcher` horizontally scrollable (`overflow-x: auto`) on narrow viewports.
2. **Unit Switcher (`index.html`):** Add `<button type="button" class="unit-tab" data-unit-tab="N">Chủ đề N: ...</button>`.
3. **Curriculum Data (`js/data.js`):**
   - Add `units[N]` with `id`, `code`, `title`, `pages`, `summary`, `tags`, `objectives`, and `lessons` array.
   - Add lesson exercises, melodies, and `quizzes[N]` (5 curriculum-accurate questions with explanations).
4. **Lesson Views (`js/app.js`):**
   - Update `getAllLessons()` to dynamically iterate `Object.values(Data.units)` so progress tracking (`done/total`) and Previous/Next footer buttons scale automatically.
   - Update `loadState()` so `saved.unit` accepts any valid key in `Data.units`.
   - Implement a dedicated `renderU<N>...(stage, id)` function for every lesson and register it in `builders` inside `renderLesson()`.
   - Register any `setInterval`, `requestAnimationFrame`, or `window` keyboard listeners inside `cleanupFns` so switching lessons never leaks audio or timers!
5. **Respect Textbook Copyright:** Summarize key musical concepts, biographies, and activities cleanly in original educational prose; build interactive melodies/drills rather than copying raw copyrighted textbook scans.

## 7. Verification & Deployment Workflow

1. **Syntax check all JS modules:**
   ```bash
   node --check js/audio.js && node --check js/notation.js && node --check js/data.js && node --check js/app.js
   ```
2. **Manual / Browser Verification:**
   - Start `python3 -m http.server 8000` and verify every new lesson tab loads with zero console errors.
   - Confirm audio playback works on first click, SVG staves do not clip horizontally, quizzes score properly, and Projector Mode + mobile width (`375px`) remain clean.
3. **Publish to GitHub Pages:**
   ```bash
   git add -A
   git commit -m "Add Chu de <N>: <Title>"
   git push origin gh-pages
   ```
   Verify deployment status: `gh api repos/wp37/am-nhac-6-kntt/pages --jq '{status, html_url}'`.

/**
 * Main Interactive Controller for Học Liệu Số Âm Nhạc 6 (KNTT) — Chủ đề 1 & 2
 */
(() => {
  const Data = window.CurriculumData;
  const Audio = window.MusicAudio;
  const Notation = window.MusicNotation;

  const STORAGE_KEY = 'amnhac6_kntt_state_v1';
  const state = loadState();
  let cleanupFns = [];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        unit: saved.unit === 2 ? 2 : 1,
        lessonId: saved.lessonId || 'u1-hat',
        completed: Array.isArray(saved.completed) ? saved.completed : [],
        journalU1: saved.journalU1 || '',
        composerNotes: Array.isArray(saved.composerNotes) && saved.composerNotes.length
          ? saved.composerNotes
          : ['C4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4']
      };
    } catch (_) {
      return {
        unit: 1,
        lessonId: 'u1-hat',
        completed: [],
        journalU1: '',
        composerNotes: ['C4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4']
      };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function runCleanup() {
    Audio.stopAllScheduled();
    cleanupFns.forEach(fn => { try { fn(); } catch (_) {} });
    cleanupFns = [];
  }

  function getAllLessons() {
    return [...Data.units[1].lessons, ...Data.units[2].lessons];
  }

  function updateProgressChip() {
    const total = getAllLessons().length;
    const done = state.completed.length;
    document.getElementById('progressCount').textContent = `${done}/${total}`;
  }

  function toggleComplete(lessonId) {
    const idx = state.completed.indexOf(lessonId);
    if (idx === -1) state.completed.push(lessonId);
    else state.completed.splice(idx, 1);
    saveState();
    updateProgressChip();
    renderLessonNav();
    const btn = document.getElementById('markDoneBtn');
    if (btn) {
      const isDone = state.completed.includes(lessonId);
      btn.className = isDone ? 'btn btn-success btn-sm' : 'btn btn-secondary btn-sm';
      btn.textContent = isDone ? '✓ Đã hoàn thành mục này' : 'Đánh dấu hoàn thành';
    }
  }

  function selectUnit(unitId, targetLessonId) {
    state.unit = unitId;
    const lessons = Data.units[unitId].lessons;
    state.lessonId = targetLessonId || lessons[0].id;
    saveState();
    document.body.dataset.unit = String(unitId);

    document.querySelectorAll('.unit-tab').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.unitTab) === unitId);
    });

    renderHero();
    renderLessonNav();
    renderLesson();
  }

  function selectLesson(lessonId) {
    const unitForLesson = Data.units[1].lessons.some(l => l.id === lessonId) ? 1 : 2;
    if (unitForLesson !== state.unit) {
      selectUnit(unitForLesson, lessonId);
      return;
    }
    state.lessonId = lessonId;
    saveState();
    renderLessonNav();
    renderLesson();
    window.scrollTo({ top: Math.min(window.scrollY, 260), behavior: 'smooth' });
  }

  function renderHero() {
    const u = Data.units[state.unit];
    const hero = document.getElementById('heroContainer');
    hero.innerHTML = `
      <div>
        <p class="hero-eyebrow">${u.code} · ${u.pages}</p>
        <h1>${u.title}</h1>
        <p class="hero-desc">${u.summary}</p>
        <div class="hero-meta">
          ${u.tags.map(t => `<span class="meta-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="hero-objectives">
        <h2>Yêu cầu cần đạt</h2>
        <ul>
          ${u.objectives.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderLessonNav() {
    const u = Data.units[state.unit];
    document.getElementById('navHeading').textContent = `${u.code} · ${u.lessons.length} nội dung`;
    const list = document.getElementById('lessonList');
    list.innerHTML = u.lessons.map((l, i) => {
      const active = l.id === state.lessonId;
      const done = state.completed.includes(l.id);
      return `
        <li>
          <button type="button" class="lesson-btn ${active ? 'active' : ''} ${done ? 'completed' : ''}" data-lesson-id="${l.id}">
            <span class="lesson-num">${done ? '✓' : i + 1}</span>
            <span class="lesson-label">
              <span class="lesson-kicker">${l.kicker}</span>
              <span class="lesson-name">${l.title}</span>
            </span>
          </button>
        </li>
      `;
    }).join('');

    list.querySelectorAll('.lesson-btn').forEach(btn => {
      btn.addEventListener('click', () => selectLesson(btn.dataset.lessonId));
    });
  }

  function renderFooterNav(lessonId) {
    const all = getAllLessons();
    const idx = all.findIndex(l => l.id === lessonId);
    const prev = idx > 0 ? all[idx - 1] : null;
    const next = idx < all.length - 1 ? all[idx + 1] : null;
    return `
      <div class="lesson-footer">
        ${prev
          ? `<button type="button" class="btn btn-secondary" id="prevLessonBtn">← ${prev.title}</button>`
          : `<span></span>`}
        ${next
          ? `<button type="button" class="btn btn-primary" id="nextLessonBtn">${next.title} →</button>`
          : `<button type="button" class="btn btn-primary" id="backUnit1Btn">Quay lại Chủ đề 1 ↺</button>`}
      </div>
    `;
  }

  function bindFooterNav(lessonId) {
    const all = getAllLessons();
    const idx = all.findIndex(l => l.id === lessonId);
    const prevBtn = document.getElementById('prevLessonBtn');
    const nextBtn = document.getElementById('nextLessonBtn');
    const backBtn = document.getElementById('backUnit1Btn');
    if (prevBtn) prevBtn.addEventListener('click', () => selectLesson(all[idx - 1].id));
    if (nextBtn) nextBtn.addEventListener('click', () => selectLesson(all[idx + 1].id));
    if (backBtn) backBtn.addEventListener('click', () => selectUnit(1, 'u1-hat'));

    const markBtn = document.getElementById('markDoneBtn');
    if (markBtn) markBtn.addEventListener('click', () => toggleComplete(lessonId));
  }

  function lessonHeaderHTML(kicker, title, lead, lessonId) {
    const isDone = state.completed.includes(lessonId);
    return `
      <div class="lesson-header">
        <div>
          <div class="lesson-tag">${kicker}</div>
          <h2>${title}</h2>
          <p class="lesson-lead">${lead}</p>
        </div>
        <button type="button" id="markDoneBtn" class="btn ${isDone ? 'btn-success' : 'btn-secondary'} btn-sm">
          ${isDone ? '✓ Đã hoàn thành mục này' : 'Đánh dấu hoàn thành'}
        </button>
      </div>
    `;
  }

  function renderLesson() {
    runCleanup();
    const stage = document.getElementById('lessonStage');
    const id = state.lessonId;

    const builders = {
      'u1-hat': renderU1Hat,
      'u1-nghe': renderU1Nghe,
      'u1-piano': renderU1Piano,
      'u1-lythuyet': renderU1LyThuyet,
      'u1-docnhac': renderU1DocNhac,
      'u1-vandung': renderU1VanDung,
      'u2-hat': renderU2Hat,
      'u2-nghe': renderU2Nghe,
      'u2-latin': renderU2Latin,
      'u2-nhaccu': renderU2NhacCu,
      'u2-vandung': renderU2VanDung
    };

    const builder = builders[id] || renderU1Hat;
    builder(stage, id);
    bindFooterNav(id);
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 1: HÁT "CON ĐƯỜNG HỌC TRÒ"
   * ===================================================================== */
  function renderU1Hat(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Hát (SGK trang 6–7)', 'Bài hát: Con đường học trò', 'Nhạc và lời: Nhạc sĩ Nguyễn Văn Hiên · Nhịp 2/4 · Tính chất: Vui tươi, nhịp nhàng', id)}

      <div class="section-block two-col">
        <div class="info-box">
          <h4>Tác giả: Nhạc sĩ Nguyễn Văn Hiên</h4>
          <p>Sinh năm 1953, quê ở Bình Định. Ông nổi tiếng với nhiều ca khúc thiếu nhi trong sáng như <em>Hổng dám đâu</em>, <em>Con đường học trò</em>, <em>Một thời để nhớ</em> cùng các tác phẩm hợp xướng như <em>Bài ca thống nhất</em> (Giải thưởng Hội Nhạc sĩ Việt Nam năm 2005).</p>
        </div>
        <div class="info-box">
          <h4>Tính chất &amp; Hình thức biểu diễn</h4>
          <ul>
            <li><strong>Nội dung:</strong> Khắc họa hình ảnh hàng cây, bước chân đến trường và những ước mơ hồn nhiên của tuổi học trò.</li>
            <li><strong>Cấu trúc 2 đoạn:</strong> Đoạn 1 nhẹ nhàng kể chuyện; Đoạn 2 (điệp khúc) rộn ràng, tươi vui.</li>
            <li><strong>Hình thức hát:</strong> Hát <em>nối tiếp</em> giữa 2 nhóm ở đoạn 1 và <em>hòa giọng</em> toàn lớp ở đoạn 2.</li>
          </ul>
        </div>
      </div>

      <div class="section-block">
        <h3>Phòng tập gõ đệm nhịp 2/4 cho bài hát</h3>
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Máy gõ đệm nhịp 2/4 (Phách 1 mạnh – Phách 2 nhẹ)</p>
              <p class="studio-sub">Bật máy giữ nhịp để tập hát đúng tốc độ, hoặc tự gõ đệm bằng 4 nhạc cụ gõ bên dưới.</p>
            </div>
            <div class="studio-controls">
              <label class="bpm-control">
                BPM: <strong id="u1BpmVal">96</strong>
                <input type="range" id="u1Bpm" min="70" max="124" value="96" />
              </label>
              <button type="button" class="studio-btn primary" id="u1MetroBtn">▶ Bật nhịp đệm 2/4</button>
            </div>
          </div>

          <div class="pattern-strip" id="u1BeatStrip">
            <div class="pattern-step strong" data-b="0"><span class="pattern-symbol">♩</span><span class="pattern-beat">Phách 1 (Mạnh)</span></div>
            <div class="pattern-step" data-b="1"><span class="pattern-symbol">♩</span><span class="pattern-beat">Phách 2 (Nhẹ)</span></div>
            <div class="pattern-step strong" data-b="2"><span class="pattern-symbol">♩</span><span class="pattern-beat">Phách 1 (Mạnh)</span></div>
            <div class="pattern-step" data-b="3"><span class="pattern-symbol">♩</span><span class="pattern-beat">Phách 2 (Nhẹ)</span></div>
          </div>

          <div class="beat-grid">
            <button type="button" class="beat-pad" data-perc="drum" data-accent="1">
              <span class="beat-pad-icon">🥁</span>
              <span class="beat-pad-name">Trống nhỏ (Phách 1)</span>
              <span class="beat-pad-hint">Phím 1</span>
            </button>
            <button type="button" class="beat-pad" data-perc="woodblock" data-accent="0">
              <span class="beat-pad-icon">🪵</span>
              <span class="beat-pad-name">Thanh phách (Phách 2)</span>
              <span class="beat-pad-hint">Phím 2</span>
            </button>
            <button type="button" class="beat-pad" data-perc="pat" data-accent="1">
              <span class="beat-pad-icon">🦵</span>
              <span class="beat-pad-name">Vỗ đùi (Vận động)</span>
              <span class="beat-pad-hint">Phím 3</span>
            </button>
            <button type="button" class="beat-pad" data-perc="clap" data-accent="0">
              <span class="beat-pad-icon">👏</span>
              <span class="beat-pad-name">Vỗ tay (Vận động)</span>
              <span class="beat-pad-hint">Phím 4</span>
            </button>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3>Gợi ý chia nhóm thực hành trên lớp</h3>
        <div class="info-box">
          <ul>
            <li><strong>Bước 1 (Khởi động giọng):</strong> Đứng thẳng, hít sâu, hát mở khẩu hình theo gam Đô trưởng (chuyển nhanh sang mục <em>Đọc nhạc</em> để lấy tông C4).</li>
            <li><strong>Bước 2 (Phân công):</strong> Nhóm A hát câu lẻ, Nhóm B hát câu chẵn (nối tiếp), cả lớp hòa giọng đoạn điệp khúc kết hợp động tác <em>Vỗ đùi (phách 1) – Vỗ tay (phách 2)</em>.</li>
          </ul>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    let metroTimer = null;
    let step = 0;
    const bpmInput = document.getElementById('u1Bpm');
    const bpmVal = document.getElementById('u1BpmVal');
    const metroBtn = document.getElementById('u1MetroBtn');
    const steps = stage.querySelectorAll('#u1BeatStrip .pattern-step');

    function triggerPad(pad) {
      Audio.playPercussion(pad.dataset.perc, pad.dataset.accent === '1');
      pad.classList.add('active');
      setTimeout(() => pad.classList.remove('active'), 130);
    }

    stage.querySelectorAll('.beat-pad').forEach(pad => {
      pad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        triggerPad(pad);
      });
    });

    const onKey = (e) => {
      if (e.repeat) return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1) {
        const pad = stage.querySelectorAll('.beat-pad')[idx];
        if (pad) triggerPad(pad);
      }
    };
    window.addEventListener('keydown', onKey);

    function startMetro() {
      stopMetro();
      const bpm = Number(bpmInput.value);
      const tick = () => {
        const isStrong = step % 2 === 0;
        Audio.playPercussion(isStrong ? 'drum' : 'woodblock', isStrong);
        steps.forEach((el, i) => el.classList.toggle('now', i === step % 4));
        step++;
      };
      tick();
      metroTimer = setInterval(tick, (60 / bpm) * 1000);
      metroBtn.textContent = '⏹ Dừng nhịp đệm';
    }

    function stopMetro() {
      if (metroTimer) {
        clearInterval(metroTimer);
        metroTimer = null;
      }
      steps.forEach(el => el.classList.remove('now'));
      metroBtn.textContent = '▶ Bật nhịp đệm 2/4';
    }

    bpmInput.addEventListener('input', () => {
      bpmVal.textContent = bpmInput.value;
      if (metroTimer) startMetro();
    });

    metroBtn.addEventListener('click', () => {
      if (metroTimer) stopMetro();
      else startMetro();
    });

    cleanupFns.push(() => {
      stopMetro();
      window.removeEventListener('keydown', onKey);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 2: NGHE NHẠC "THÁNG NĂM HỌC TRÒ"
   * ===================================================================== */
  function renderU1Nghe(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Nghe nhạc (SGK trang 8)', 'Nghe bài hát: Tháng năm học trò', 'Cảm thụ giai điệu, sắc thái và viết chia sẻ cảm nghĩ về mái trường, thầy cô, bạn bè', id)}

      <div class="section-block two-col">
        <div class="info-box">
          <h4>Gợi ý lắng nghe &amp; cảm nhận</h4>
          <ul>
            <li><strong>Tư thế nghe:</strong> Thả lỏng cơ thể, đung đưa nhẹ hoặc vỗ tay đều theo nhịp điệu bài hát.</li>
            <li><strong>Giai điệu &amp; sắc thái:</strong> Giai điệu tha thiết, trong sáng, xen lẫn niềm vui hồn nhiên và lòng biết ơn thầy cô.</li>
            <li><strong>Hình ảnh gợi nhớ:</strong> Trang vở mới, tiếng trống trường, hàng ghế đá và tình bạn dưới mái trường THCS.</li>
          </ul>
        </div>
        <div class="info-box">
          <h4>Hoạt động nhóm (SGK trang 8)</h4>
          <p>Học sinh chọn 1 trong 2 hoạt động:</p>
          <ul>
            <li><strong>Hoạt động a:</strong> Viết 3–5 câu chia sẻ cảm nghĩ của em về mái trường và thầy cô sau khi nghe bài hát.</li>
            <li><strong>Hoạt động b:</strong> Vẽ một bức tranh minh họa chủ đề <em>Tuổi học trò</em> gắn với hình ảnh thầy cô, bạn bè.</li>
          </ul>
        </div>
      </div>

      <div class="section-block">
        <h3>Nhật ký cảm thụ âm nhạc (Lưu tự động trên trình duyệt)</h3>
        <div class="info-box">
          <p style="margin-bottom:10px;">Hãy viết 3–5 câu cảm nghĩ của em về mái trường, thầy cô hoặc kỉ niệm tuổi học trò:</p>
          <textarea class="journal-area" id="journalU1Input" placeholder="Ví dụ: Khi lắng nghe giai điệu bài Tháng năm học trò, em cảm thấy thật ấm áp và tự hào về mái trường THCS mới của mình..."></textarea>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <span id="journalCount" style="font-size:0.82rem; color:var(--ink-muted);">0 từ · Tự động lưu</span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-secondary btn-sm" id="journalSampleBtn">Xem gợi ý mẫu</button>
              <button type="button" class="btn btn-primary btn-sm" id="journalCopyBtn">Sao chép bài viết</button>
            </div>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const area = document.getElementById('journalU1Input');
    const countEl = document.getElementById('journalCount');
    area.value = state.journalU1;

    function refreshCount() {
      const words = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
      countEl.textContent = `${words} từ · Đã tự động lưu`;
    }
    refreshCount();

    area.addEventListener('input', () => {
      state.journalU1 = area.value;
      saveState();
      refreshCount();
    });

    document.getElementById('journalSampleBtn').addEventListener('click', () => {
      if (!area.value.trim()) {
        area.value = 'Giai điệu bài hát Tháng năm học trò thật trong sáng và ấm áp. Em nhớ nhất những giờ ra chơi đầy tiếng cười bên bạn bè và bài giảng tận tụy của thầy cô. Mái trường THCS là nơi chắp cánh cho những ước mơ đẹp của tuổi học trò chúng em.';
        state.journalU1 = area.value;
        saveState();
        refreshCount();
      }
    });

    document.getElementById('journalCopyBtn').addEventListener('click', (e) => {
      if (!area.value.trim()) return;
      navigator.clipboard?.writeText(area.value);
      e.target.textContent = '✓ Đã sao chép';
      setTimeout(() => { e.target.textContent = 'Sao chép bài viết'; }, 1500);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 3: THƯỞNG THỨC ÂM NHẠC — GIỚI THIỆU ĐÀN PIANO
   * ===================================================================== */
  function renderU1Piano(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Thưởng thức âm nhạc (SGK trang 9)', 'Giới thiệu đàn Piano (Dương cầm)', 'Lịch sử ra đời, cấu tạo 88 phím và thực hành sắc thái Pianoforte trực tiếp trên đàn ảo', id)}

      <div class="section-block two-col">
        <div class="info-box">
          <h4>Nguồn gốc &amp; Ý nghĩa tên gọi</h4>
          <p>Đàn Piano được nghệ nhân người Ý <strong>Bartolomeo Cristofori</strong> chế tạo khoảng năm <strong>1700</strong> với tên gọi ban đầu là <em>Pianoforte</em> (<em>piano</em> = nhẹ, <em>forte</em> = mạnh), vì người chơi có thể thay đổi độ mạnh – nhẹ tùy theo lực ấn phím.</p>
        </div>
        <div class="info-box">
          <h4>Các loại đàn Piano phổ biến</h4>
          <ul>
            <li><strong>Grand Piano (Đàn nằm ngang):</strong> Thùng cộng hưởng lớn, âm vang sâu rộng, dùng biểu diễn hòa nhạc.</li>
            <li><strong>Upright Piano (Đàn đứng):</strong> Dây căng thẳng đứng, gọn gàng, phổ biến tại gia đình và lớp học.</li>
            <li><strong>Digital Piano (Piano điện):</strong> Mô phỏng âm thanh &amp; độ nặng phím, có thể chỉnh âm lượng hoặc cắm tai nghe.</li>
          </ul>
        </div>
      </div>

      <div class="section-block">
        <h3>Khám phá cấu tạo đàn Piano (Bấm vào từng bộ phận)</h3>
        <div class="parts-grid" id="pianoPartsGrid">
          ${Data.pianoParts.map((p, i) => `
            <button type="button" class="part-btn ${i === 0 ? 'active' : ''}" data-part="${p.id}">
              <strong>${p.name}</strong>
              <span>${p.sub}</span>
            </button>
          `).join('')}
        </div>
        <div class="part-detail" id="pianoPartDetail">${Data.pianoParts[0].detail}</div>
      </div>

      <div class="section-block">
        <h3>Đàn Piano ảo (C4 – C5) · Trải nghiệm sắc thái Pianoforte</h3>
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Đang phát: <span id="pianoReadout" style="color:#fbbf24; font-family:var(--font-mono);">—</span></p>
              <p class="studio-sub">Chơi nhiều phím cùng lúc để nghe hợp âm (ví dụ Đô trưởng: C – E – G · phím A – D – G)</p>
            </div>
            <div class="studio-controls">
              <button type="button" class="studio-btn" data-dyn="0.16">p (Nhẹ)</button>
              <button type="button" class="studio-btn active" data-dyn="0.36">mf (Vừa)</button>
              <button type="button" class="studio-btn" data-dyn="0.62">f (Mạnh)</button>
              <button type="button" class="studio-btn primary" id="pianoScaleBtn">▶ Gam C4–C5</button>
            </div>
          </div>

          <div class="piano-scroll">
            <div class="piano-board" id="u1PianoBoard"></div>
          </div>
          <p class="studio-sub" style="text-align:center; margin-top:10px;">
            Bàn phím máy tính — Phím trắng: <strong>A S D F G H J K</strong> · Phím đen: <strong>W E T Y U</strong>
          </p>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    // Parts explorer
    const detailEl = document.getElementById('pianoPartDetail');
    stage.querySelectorAll('#pianoPartsGrid .part-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stage.querySelectorAll('#pianoPartsGrid .part-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const found = Data.pianoParts.find(p => p.id === btn.dataset.part);
        if (found) detailEl.textContent = found.detail;
      });
    });

    // Dynamics selector
    let currentVol = 0.36;
    stage.querySelectorAll('[data-dyn]').forEach(btn => {
      btn.addEventListener('click', () => {
        stage.querySelectorAll('[data-dyn]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentVol = Number(btn.dataset.dyn);
      });
    });

    // Build virtual piano
    const board = document.getElementById('u1PianoBoard');
    const readout = document.getElementById('pianoReadout');
    const keyEls = {};
    const kbdMap = {};
    const activeNotes = new Set();

    Data.pianoKeys.forEach(item => {
      const el = document.createElement('div');
      el.className = `p-key ${item.type}`;
      if (item.type === 'black') {
        el.style.left = `${(item.whiteIndex + 1) * 62 - 40 / 2}px`;
      }
      el.innerHTML = `
        <span class="p-key-en">${item.en}</span>
        <span class="p-key-vi">${item.vi}</span>
        <span class="p-key-kbd">${item.kbd.toUpperCase()}</span>
      `;

      const press = () => {
        if (activeNotes.has(item.note)) return;
        activeNotes.add(item.note);
        Audio.startNote(item.note, 'piano', currentVol);
        el.classList.add('active');
        readout.textContent = Array.from(activeNotes).map(n => {
          const k = Data.pianoKeys.find(x => x.note === n);
          return `${n} (${k.vi})`;
        }).join(' + ');
      };

      const release = () => {
        if (!activeNotes.has(item.note)) return;
        activeNotes.delete(item.note);
        Audio.stopNote(item.note, 0.55);
        el.classList.remove('active');
      };

      el.addEventListener('pointerdown', (e) => { e.preventDefault(); press(); });
      el.addEventListener('pointerup', release);
      el.addEventListener('pointerleave', release);
      el.addEventListener('pointercancel', release);

      board.appendChild(el);
      keyEls[item.note] = { el, press, release };
      kbdMap[item.kbd] = item.note;
    });

    const onKeyDown = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = kbdMap[e.key.toLowerCase()];
      if (n && keyEls[n]) keyEls[n].press();
    };
    const onKeyUp = (e) => {
      const n = kbdMap[e.key.toLowerCase()];
      if (n && keyEls[n]) keyEls[n].release();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    document.getElementById('pianoScaleBtn').addEventListener('click', () => {
      const whites = Data.pianoKeys.filter(k => k.type === 'white');
      Audio.playSequence(
        whites.map(k => ({ note: k.note, beats: 0.75, volume: currentVol, vi: k.vi })),
        110,
        'piano',
        (idx, item) => {
          Object.values(keyEls).forEach(k => k.el.classList.remove('active'));
          keyEls[item.note].el.classList.add('active');
          readout.textContent = `${item.note} (${item.vi})`;
        },
        () => Object.values(keyEls).forEach(k => k.el.classList.remove('active'))
      );
    });

    cleanupFns.push(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 4: LÍ THUYẾT — 4 THUỘC TÍNH CƠ BẢN CỦA ÂM THANH
   * ===================================================================== */
  function renderU1LyThuyet(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Lí thuyết âm nhạc (SGK trang 10)', 'Các thuộc tính cơ bản của âm thanh có tính nhạc', 'Nghe và quan sát trực tiếp sóng âm của Cao độ, Trường độ, Cường độ và Âm sắc', id)}

      <div class="section-block">
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Dao động kí sóng âm trực tiếp (Real-time Oscilloscope)</p>
              <p class="studio-sub" id="labCaption">Bấm bất kỳ nút thí nghiệm nào bên dưới để nghe và quan sát hình dạng sóng âm thay đổi.</p>
            </div>
          </div>
          <canvas id="oscCanvas" class="osc-canvas" width="760" height="120"></canvas>
        </div>

        <div class="lab-grid">
          <div class="lab-card">
            <h4>1. Cao độ (Độ cao – thấp)</h4>
            <p>Phụ thuộc vào tần số dao động. Tần số càng cao thì âm càng bổng, càng thấp thì âm càng trầm.</p>
            <div class="pill-row">
              <button type="button" class="lab-btn" data-pitch="C4" data-desc="Cao độ trầm: Đô (C4 · 262 Hz) — bước sóng thưa hơn.">Đô trầm (C4)</button>
              <button type="button" class="lab-btn" data-pitch="G4" data-desc="Cao độ trung: Son (G4 · 392 Hz) — sóng dày hơn.">Son vừa (G4)</button>
              <button type="button" class="lab-btn" data-pitch="C5" data-desc="Cao độ cao: Đô₂ (C5 · 523 Hz) — tần số gấp đôi C4, sóng dày gấp đôi!">Đô cao (C5)</button>
            </div>
          </div>

          <div class="lab-card">
            <h4>2. Trường độ (Độ dài – ngắn)</h4>
            <p>Phụ thuộc vào thời gian ngân vang của âm thanh, thể hiện qua hình nốt trắng, đen, móc đơn...</p>
            <div class="pill-row">
              <button type="button" class="lab-btn" data-dur="1.4" data-desc="Nốt Trắng (2 phách): ngân dài gấp đôi nốt đen.">𝅗𝅥 Nốt Trắng (Dài)</button>
              <button type="button" class="lab-btn" data-dur="0.65" data-desc="Nốt Đen (1 phách): độ ngân tiêu chuẩn một phách.">♩ Nốt Đen (Vừa)</button>
              <button type="button" class="lab-btn" data-dur="0.24" data-desc="Nốt Móc đơn (1/2 phách): ngắn và gọn bằng một nửa nốt đen.">♪ Móc đơn (Ngắn)</button>
            </div>
          </div>

          <div class="lab-card">
            <h4>3. Cường độ (Độ mạnh – nhẹ)</h4>
            <p>Phụ thuộc vào biên độ dao động (lực tác động). Quan sát độ cao đỉnh sóng thay đổi trên màn hình!</p>
            <div class="pill-row">
              <button type="button" class="lab-btn" data-vol="0.12" data-desc="Cường độ nhẹ (p — piano): biên độ sóng nhỏ, êm dịu.">p · Nhẹ</button>
              <button type="button" class="lab-btn" data-vol="0.34" data-desc="Cường độ vừa (mf — mezzo forte): biên độ trung bình.">mf · Vừa</button>
              <button type="button" class="lab-btn" data-vol="0.68" data-desc="Cường độ mạnh (f — forte): biên độ sóng lớn, vang dội!">f · Mạnh</button>
            </div>
          </div>

          <div class="lab-card">
            <h4>4. Âm sắc (Màu sắc âm thanh)</h4>
            <p>Cùng 1 nốt <strong>La (A4 = 440 Hz)</strong> nhưng mỗi nhạc cụ có màu âm và hình dạng sóng riêng biệt.</p>
            <div class="pill-row">
              <button type="button" class="lab-btn" data-timbre="piano" data-desc="Âm sắc Đàn Piano: trong trẻo, giòn tiếng gõ búa rồi ngân dịu.">Piano</button>
              <button type="button" class="lab-btn" data-timbre="recorder" data-desc="Âm sắc Sáo Recorder: sóng gần hình sin, êm ái và thanh thoát.">Sáo Recorder</button>
              <button type="button" class="lab-btn" data-timbre="melodica" data-desc="Âm sắc Kèn phím: ấm, rõ hơi lưỡi gà, nhiều họa âm.">Kèn phím</button>
              <button type="button" class="lab-btn" data-timbre="strings" data-desc="Âm sắc Đàn dây: mềm mại, kéo ngân dày dặn.">Đàn dây</button>
            </div>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const canvas = document.getElementById('oscCanvas');
    const c2d = canvas.getContext('2d');
    const caption = document.getElementById('labCaption');
    let rafId = null;

    function drawIdleWave() {
      c2d.fillStyle = '#0d131c';
      c2d.fillRect(0, 0, canvas.width, canvas.height);
      c2d.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      c2d.lineWidth = 2;
      c2d.beginPath();
      c2d.moveTo(0, canvas.height / 2);
      c2d.lineTo(canvas.width, canvas.height / 2);
      c2d.stroke();
    }
    drawIdleWave();

    function startOscilloscope() {
      if (rafId) return;
      const analyser = Audio.getAnalyser();
      const buffer = new Uint8Array(analyser.fftSize);
      const draw = () => {
        analyser.getByteTimeDomainData(buffer);
        c2d.fillStyle = '#0d131c';
        c2d.fillRect(0, 0, canvas.width, canvas.height);

        c2d.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        c2d.lineWidth = 1;
        c2d.beginPath();
        c2d.moveTo(0, canvas.height / 2);
        c2d.lineTo(canvas.width, canvas.height / 2);
        c2d.stroke();

        c2d.strokeStyle = '#fbbf24';
        c2d.lineWidth = 2.4;
        c2d.beginPath();
        const slice = canvas.width / buffer.length;
        for (let i = 0; i < buffer.length; i++) {
          const v = (buffer[i] - 128) / 128;
          const y = canvas.height / 2 + v * (canvas.height * 0.44);
          if (i === 0) c2d.moveTo(0, y);
          else c2d.lineTo(i * slice, y);
        }
        c2d.stroke();
        rafId = requestAnimationFrame(draw);
      };
      draw();
    }

    function flashBtn(btn) {
      stage.querySelectorAll('.lab-btn').forEach(b => b.classList.remove('playing'));
      btn.classList.add('playing');
      caption.textContent = btn.dataset.desc;
      startOscilloscope();
      setTimeout(() => btn.classList.remove('playing'), 900);
    }

    stage.querySelectorAll('[data-pitch]').forEach(btn => {
      btn.addEventListener('click', () => {
        flashBtn(btn);
        Audio.playNoteOnce(btn.dataset.pitch, 0.8, 'piano', 0.42);
      });
    });

    stage.querySelectorAll('[data-dur]').forEach(btn => {
      btn.addEventListener('click', () => {
        flashBtn(btn);
        Audio.playNoteOnce('E4', Number(btn.dataset.dur), 'recorder', 0.4);
      });
    });

    stage.querySelectorAll('[data-vol]').forEach(btn => {
      btn.addEventListener('click', () => {
        flashBtn(btn);
        Audio.playNoteOnce('G4', 0.85, 'piano', Number(btn.dataset.vol));
      });
    });

    stage.querySelectorAll('[data-timbre]').forEach(btn => {
      btn.addEventListener('click', () => {
        flashBtn(btn);
        Audio.playNoteOnce('A4', 1.0, btn.dataset.timbre, 0.42);
      });
    });

    cleanupFns.push(() => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 5: ĐỌC NHẠC — GAM ĐÔ TRƯỞNG & NHỊP 2/4
   * ===================================================================== */
  function renderU1DocNhac(stage, id) {
    let activeKey = 'scale';
    let showLatin = false;
    let bpm = 85;

    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Đọc nhạc (SGK trang 11)', 'Luyện đọc gam Đô trưởng & Nhịp 2/4', 'Đọc cao độ gam Đô trưởng, trục gam và mẫu đọc nhạc nhịp 2/4 kết hợp đánh nhịp trực quan', id)}

      <div class="section-block">
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title" id="readTitle">${Data.readingPatterns.scale.title}</p>
              <p class="studio-sub" id="readDesc">${Data.readingPatterns.scale.desc}</p>
            </div>
            <div class="studio-controls">
              <button type="button" class="studio-btn active" data-pattern="scale">Gam Đô trưởng</button>
              <button type="button" class="studio-btn" data-pattern="arpeggio">Trục gam</button>
              <button type="button" class="studio-btn" data-pattern="exercise1">Mẫu nhịp 2/4</button>
            </div>
          </div>

          <div class="staff-box" id="u1StaffBox"></div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:14px;">
            <div class="studio-controls">
              <button type="button" class="studio-btn primary" id="playReadBtn">▶ Nghe &amp; Đọc theo</button>
              <button type="button" class="studio-btn" id="stopReadBtn">⏹ Dừng</button>
              <button type="button" class="studio-btn" id="toggleLatinReadBtn">Hiện chữ Latin (C–B)</button>
            </div>
            <label class="bpm-control">
              Tốc độ: <strong id="readBpmVal">85</strong> BPM
              <input type="range" id="readBpm" min="60" max="115" value="85" />
            </label>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3>Sơ đồ đánh nhịp 2/4 (Chạy đồng bộ khi phát nhạc)</h3>
        <div class="conducting-wrap">
          <div id="conduct24Box">${Notation.renderConductingSVG('2/4', 0)}</div>
          <div>
            <p style="margin:0 0 8px; font-weight:700;">Quy tắc đánh nhịp 2/4:</p>
            <ul style="margin:0; padding-left:18px; color:var(--ink-secondary); font-size:0.92rem;">
              <li><strong>Phách 1 (Mạnh):</strong> Đưa tay từ trên xuống dưới, hơi lượn ra ngoài.</li>
              <li><strong>Phách 2 (Nhẹ):</strong> Đưa tay nhẹ nhàng từ dưới lên trên trở về điểm bắt đầu.</li>
              <li><em>Mẹo nhỏ:</em> Em có thể bấm trực tiếp vào từng nốt trên khuông nhạc để nghe cao độ riêng lẻ!</li>
            </ul>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const staffBox = document.getElementById('u1StaffBox');
    const conductBox = document.getElementById('conduct24Box');
    const titleEl = document.getElementById('readTitle');
    const descEl = document.getElementById('readDesc');

    function drawStaff(activeIndex = -1) {
      const pat = Data.readingPatterns[activeKey];
      titleEl.textContent = pat.title;
      descEl.textContent = pat.desc;
      staffBox.innerHTML = Notation.renderStaffSVG(pat.notes, {
        timeSig: pat.timeSig,
        showVi: true,
        showLatin,
        activeIndex
      });

      staffBox.querySelectorAll('.staff-note').forEach(g => {
        g.addEventListener('click', () => {
          const i = Number(g.dataset.idx);
          Audio.playNoteOnce(pat.notes[i].note, 0.55, 'piano', 0.42);
          drawStaff(i);
          setTimeout(() => drawStaff(-1), 500);
        });
      });
    }

    drawStaff(-1);

    stage.querySelectorAll('[data-pattern]').forEach(btn => {
      btn.addEventListener('click', () => {
        Audio.stopAllScheduled();
        stage.querySelectorAll('[data-pattern]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeKey = btn.dataset.pattern;
        conductBox.innerHTML = Notation.renderConductingSVG('2/4', 0);
        drawStaff(-1);
      });
    });

    document.getElementById('toggleLatinReadBtn').addEventListener('click', (e) => {
      showLatin = !showLatin;
      e.target.classList.toggle('active', showLatin);
      drawStaff(-1);
    });

    document.getElementById('readBpm').addEventListener('input', (e) => {
      bpm = Number(e.target.value);
      document.getElementById('readBpmVal').textContent = bpm;
    });

    document.getElementById('playReadBtn').addEventListener('click', () => {
      const pat = Data.readingPatterns[activeKey];
      let beatAcc = 0;
      const seq = pat.notes.map(n => {
        const beatInBar = (Math.floor(beatAcc) % 2) + 1;
        beatAcc += n.beats;
        return { ...n, beatInBar, perc: 'woodblock', accent: beatInBar === 1 };
      });
      Audio.playSequence(
        seq,
        bpm,
        'piano',
        (idx, item) => {
          drawStaff(idx);
          conductBox.innerHTML = Notation.renderConductingSVG('2/4', item.beatInBar);
        },
        () => {
          drawStaff(-1);
          conductBox.innerHTML = Notation.renderConductingSVG('2/4', 0);
        }
      );
    });

    document.getElementById('stopReadBtn').addEventListener('click', () => {
      Audio.stopAllScheduled();
      drawStaff(-1);
      conductBox.innerHTML = Notation.renderConductingSVG('2/4', 0);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 1 — BÀI 6: VẬN DỤNG, MINI-GAME NGHE & TRẮC NGHIỆM CHỦ ĐỀ 1
   * ===================================================================== */
  function renderU1VanDung(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 1 · Vận dụng – Sáng tạo (SGK trang 12)', 'Thử tài nghe âm thanh & Trắc nghiệm Chủ đề 1', 'Kiểm tra khả năng phân biệt 4 thuộc tính âm thanh qua tai nghe và củng cố kiến thức Chủ đề 1', id)}

      <div class="section-block">
        <h3>Trò chơi: Tai nghe tinh tường (Phân biệt 4 thuộc tính)</h3>
        <div class="drill-box">
          <div class="drill-status">
            <span>Bấm <strong>Nghe 2 âm thanh</strong> và chọn thuộc tính khác biệt giữa chúng:</span>
            <span id="earScore" style="font-family:var(--font-mono); color:var(--accent-dark);">Điểm: 0 · Chuỗi: 0</span>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
            <button type="button" class="btn btn-primary" id="earPlayBtn">🔊 Nghe câu hỏi âm thanh</button>
            <button type="button" class="btn btn-secondary" id="earNextBtn">Câu tiếp theo ↻</button>
          </div>
          <div class="quiz-options" id="earOptions">
            <button type="button" class="quiz-opt" data-ans="pitch">Cao độ (Cao – Thấp)</button>
            <button type="button" class="quiz-opt" data-ans="duration">Trường độ (Dài – Ngắn)</button>
            <button type="button" class="quiz-opt" data-ans="dynamics">Cường độ (Mạnh – Nhẹ)</button>
            <button type="button" class="quiz-opt" data-ans="timbre">Âm sắc (Nhạc cụ khác nhau)</button>
          </div>
          <div id="earFeedback" class="quiz-feedback" style="display:none;"></div>
        </div>
      </div>

      <div class="section-block">
        <h3>Trắc nghiệm ôn tập Chủ đề 1 (5 câu hỏi)</h3>
        <div id="u1QuizContainer"></div>
      </div>

      ${renderFooterNav(id)}
    `;

    // Ear training mini-game
    const challenges = [
      {
        type: 'pitch',
        play: () => {
          Audio.playNoteOnce('C4', 0.5, 'piano', 0.4);
          setTimeout(() => Audio.playNoteOnce('C5', 0.5, 'piano', 0.4), 650);
        },
        explain: 'Âm 1 là Đô trầm (C4), âm 2 là Đô cao (C5) — khác nhau về Cao độ!'
      },
      {
        type: 'duration',
        play: () => {
          Audio.playNoteOnce('G4', 0.22, 'recorder', 0.4);
          setTimeout(() => Audio.playNoteOnce('G4', 1.25, 'recorder', 0.4), 520);
        },
        explain: 'Cùng nốt Son trên sáo nhưng âm 1 rất ngắn, âm 2 ngân dài — khác nhau về Trường độ!'
      },
      {
        type: 'dynamics',
        play: () => {
          Audio.playNoteOnce('E4', 0.55, 'piano', 0.1);
          setTimeout(() => Audio.playNoteOnce('E4', 0.55, 'piano', 0.68), 720);
        },
        explain: 'Cùng nốt Mi trên Piano nhưng âm 1 vang rất nhẹ (p), âm 2 vang mạnh (f) — khác nhau về Cường độ!'
      },
      {
        type: 'timbre',
        play: () => {
          Audio.playNoteOnce('A4', 0.65, 'piano', 0.4);
          setTimeout(() => Audio.playNoteOnce('A4', 0.65, 'melodica', 0.4), 820);
        },
        explain: 'Cùng cao độ La (A4) nhưng âm 1 là Piano, âm 2 là Kèn phím — khác nhau về Âm sắc!'
      }
    ];

    let curIdx = 0;
    let answered = false;
    let score = 0;
    let streak = 0;
    const scoreEl = document.getElementById('earScore');
    const fbEl = document.getElementById('earFeedback');

    function resetEarUI() {
      answered = false;
      fbEl.style.display = 'none';
      stage.querySelectorAll('#earOptions .quiz-opt').forEach(b => {
        b.disabled = false;
        b.classList.remove('correct', 'wrong');
      });
    }

    document.getElementById('earPlayBtn').addEventListener('click', () => {
      challenges[curIdx].play();
    });

    document.getElementById('earNextBtn').addEventListener('click', () => {
      curIdx = (curIdx + 1) % challenges.length;
      resetEarUI();
      challenges[curIdx].play();
    });

    stage.querySelectorAll('#earOptions .quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const ch = challenges[curIdx];
        const ok = btn.dataset.ans === ch.type;
        if (ok) {
          btn.classList.add('correct');
          score += 10;
          streak++;
        } else {
          btn.classList.add('wrong');
          streak = 0;
          stage.querySelector(`#earOptions [data-ans="${ch.type}"]`).classList.add('correct');
        }
        scoreEl.textContent = `Điểm: ${score} · Chuỗi: ${streak}`;
        fbEl.style.display = 'block';
        fbEl.textContent = (ok ? 'Chính xác! ' : 'Chưa đúng rồi! ') + ch.explain;
      });
    });

    renderQuiz(document.getElementById('u1QuizContainer'), Data.quizzes[1]);
  }

  /* =====================================================================
   * CHỦ ĐỀ 2 — BÀI 1: HÁT "ĐỜI SỐNG KHÔNG GIÀ VÌ CÓ CHÚNG EM"
   * ===================================================================== */
  function renderU2Hat(stage, id) {
    let activePat = 1;
    let bpm = 96;

    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 2 · Hát (SGK trang 14–15)', 'Bài hát: Đời sống không già vì có chúng em', 'Nhạc và lời: Nhạc sĩ Trịnh Công Sơn · Vừa phải – Vui tươi · Kết hợp 3 âm hình gõ đệm', id)}

      <div class="section-block two-col">
        <div class="info-box">
          <h4>Tác giả: Nhạc sĩ Trịnh Công Sơn (1939–2001)</h4>
          <p>Một trong những nhạc sĩ lớn của nền tân nhạc Việt Nam với ca từ giàu chất thơ, nhân ái. Ca khúc <em>Đời sống không già vì có chúng em</em> ca ngợi tâm hồn trong trẻo, hồn nhiên của thiếu nhi làm cho thế giới luôn tươi trẻ và nở hoa.</p>
        </div>
        <div class="info-box">
          <h4>Hình thức thể hiện theo SGK</h4>
          <ul>
            <li><strong>Hát nối tiếp:</strong> Nhóm 1 hát câu đầu (<em>"Vì có chúng em..."</em>), Nhóm 2 nối tiếp câu hai (<em>"Bàn chân em đến..."</em>).</li>
            <li><strong>Hát hòa giọng:</strong> Cả lớp hòa chung câu kết rộn ràng, tươi vui.</li>
            <li><strong>Gõ đệm:</strong> Kết hợp luân phiên 3 âm hình tiết tấu nhịp 2/4.</li>
          </ul>
        </div>
      </div>

      <div class="section-block">
        <h3>Bộ thực hành 3 âm hình gõ đệm (SGK trang 15)</h3>
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title" id="u2PatName">${Data.rhythmPatternsU2[1].name}</p>
              <p class="studio-sub" id="u2PatDesc">${Data.rhythmPatternsU2[1].desc}</p>
            </div>
            <div class="studio-controls">
              <button type="button" class="studio-btn active" data-pat="1">Âm hình 1</button>
              <button type="button" class="studio-btn" data-pat="2">Âm hình 2</button>
              <button type="button" class="studio-btn" data-pat="3">Âm hình 3</button>
            </div>
          </div>

          <div class="pattern-strip" id="u2PatStrip"></div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:12px;">
            <div class="studio-controls">
              <button type="button" class="studio-btn primary" id="u2PlayPatBtn">▶ Nghe mẫu gõ (Lặp 2 lần)</button>
              <button type="button" class="studio-btn" id="u2StopPatBtn">⏹ Dừng</button>
            </div>
            <label class="bpm-control">
              BPM: <strong id="u2BpmVal">96</strong>
              <input type="range" id="u2Bpm" min="72" max="124" value="96" />
            </label>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const strip = document.getElementById('u2PatStrip');
    const nameEl = document.getElementById('u2PatName');
    const descEl = document.getElementById('u2PatDesc');

    function drawPattern(activeIdx = -1) {
      const pat = Data.rhythmPatternsU2[activePat];
      nameEl.textContent = pat.name;
      descEl.textContent = pat.desc;
      strip.innerHTML = pat.steps.map((s, i) => `
        <div class="pattern-step ${s.accent ? 'strong' : ''} ${i === activeIdx ? 'now' : ''}">
          <span class="pattern-symbol">${s.symbol}</span>
          <span class="pattern-beat">${s.beat}</span>
        </div>
      `).join('');
    }
    drawPattern(-1);

    stage.querySelectorAll('[data-pat]').forEach(btn => {
      btn.addEventListener('click', () => {
        Audio.stopAllScheduled();
        stage.querySelectorAll('[data-pat]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activePat = Number(btn.dataset.pat);
        drawPattern(-1);
      });
    });

    document.getElementById('u2Bpm').addEventListener('input', (e) => {
      bpm = Number(e.target.value);
      document.getElementById('u2BpmVal').textContent = bpm;
    });

    document.getElementById('u2PlayPatBtn').addEventListener('click', () => {
      const steps = Data.rhythmPatternsU2[activePat].steps;
      const doubled = [...steps, ...steps];
      Audio.playSequence(
        doubled,
        bpm,
        'piano',
        (idx) => drawPattern(idx % steps.length),
        () => drawPattern(-1)
      );
    });

    document.getElementById('u2StopPatBtn').addEventListener('click', () => {
      Audio.stopAllScheduled();
      drawPattern(-1);
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 2 — BÀI 2: NGHE NHẠC "THE BLUE DANUBE" (VALSE 3/4)
   * ===================================================================== */
  function renderU2Nghe(stage, id) {
    let bpm = 132;
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 2 · Nghe nhạc (SGK trang 16)', 'Tác phẩm: The Blue Danube (Dòng sông Đa-nuýp xanh)', 'Tác giả: Johann Strauss II (Áo) · Vũ khúc Valse nổi tiếng nhất mọi thời đại · Nhịp 3/4', id)}

      <div class="section-block two-col">
        <div class="info-box">
          <h4>"Vua nhạc Valse" Johann Strauss II (1825–1899)</h4>
          <p>Nhạc sĩ vĩ đại người Áo, gắn liền với nền âm nhạc thành Vienne. <em>The Blue Danube</em> (sáng tác năm 1866) được xem là biểu tượng bất hủ của thể loại vũ khúc Valse, thường vang lên trong Hòa nhạc Năm mới tại Vienne.</p>
        </div>
        <div class="info-box">
          <h4>Đặc trưng nhịp 3/4 của điệu Valse</h4>
          <ul>
            <li>Mỗi ô nhịp gồm <strong>3 phách</strong>: <strong>Phách 1 Mạnh – Phách 2 Nhẹ – Phách 3 Nhẹ</strong> (<em>Bùm – chát – chát</em>).</li>
            <li>Giai điệu uyển chuyển, dập dìu như sóng nước êm đềm trên dòng sông Danube xanh biếc.</li>
          </ul>
        </div>
      </div>

      <div class="section-block">
        <h3>Nghe chủ đề giai điệu The Blue Danube &amp; Tập đánh nhịp 3/4</h3>
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Giai điệu trích đoạn Valse The Blue Danube (Nhịp 3/4)</p>
              <p class="studio-sub">Quan sát phách 1 – 2 – 3 luân phiên tạo nhịp đu đưa đặc trưng của điệu Valse.</p>
            </div>
            <div class="studio-controls">
              <label class="bpm-control">
                BPM: <strong id="valseBpmVal">132</strong>
                <input type="range" id="valseBpm" min="96" max="168" value="132" />
              </label>
              <button type="button" class="studio-btn primary" id="playDanubeBtn">▶ Phát giai điệu Valse</button>
              <button type="button" class="studio-btn" id="stopDanubeBtn">⏹ Dừng</button>
            </div>
          </div>

          <div class="conducting-wrap" style="background:rgba(255,255,255,0.96); color:var(--ink-primary);">
            <div id="conduct34Box">${Notation.renderConductingSVG('3/4', 0)}</div>
            <div>
              <p style="margin:0 0 8px; font-weight:700;">Cảm nhận &amp; vận động theo nhịp 3/4:</p>
              <ul style="margin:0; padding-left:18px; color:var(--ink-secondary); font-size:0.9rem;">
                <li><strong>Phách 1 (Mạnh):</strong> Đánh tay xuống thẳng — cảm nhận tiếng trầm ấm (<em>Bùm</em>).</li>
                <li><strong>Phách 2 (Nhẹ):</strong> Đưa tay sang ngang bên phải (<em>chát</em>).</li>
                <li><strong>Phách 3 (Nhẹ):</strong> Đưa tay chéo lên trên về đỉnh tam giác (<em>chát</em>).</li>
              </ul>
              <p id="valseBeatStatus" style="margin:10px 0 0; font-family:var(--font-mono); font-weight:700; color:var(--accent-dark);">Sẵn sàng phát giai điệu...</p>
            </div>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const c34 = document.getElementById('conduct34Box');
    const status = document.getElementById('valseBeatStatus');

    document.getElementById('valseBpm').addEventListener('input', (e) => {
      bpm = Number(e.target.value);
      document.getElementById('valseBpmVal').textContent = bpm;
    });

    document.getElementById('playDanubeBtn').addEventListener('click', () => {
      Audio.playSequence(
        Data.blueDanubeTheme,
        bpm,
        'piano',
        (_, item) => {
          c34.innerHTML = Notation.renderConductingSVG('3/4', item.beatNum);
          const feel = item.beatNum === 1 ? 'MẠNH (Bùm)' : 'Nhẹ (chát)';
          status.textContent = `Nhịp 3/4 · Phách ${item.beatNum} — ${feel}`;
        },
        () => {
          c34.innerHTML = Notation.renderConductingSVG('3/4', 0);
          status.textContent = 'Đã phát xong trích đoạn chủ đề Valse.';
        }
      );
    });

    document.getElementById('stopDanubeBtn').addEventListener('click', () => {
      Audio.stopAllScheduled();
      c34.innerHTML = Notation.renderConductingSVG('3/4', 0);
      status.textContent = 'Đã dừng phát.';
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 2 — BÀI 3: LÍ THUYẾT — KÍ HIỆU ÂM BẰNG CHỮ CÁI LATIN
   * ===================================================================== */
  function renderU2Latin(stage, id) {
    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 2 · Lí thuyết âm nhạc (SGK trang 17)', 'Kí hiệu âm bằng hệ thống chữ cái Latin', 'Ghi nhớ và thực hành chuyển đổi nhanh giữa 7 tên nốt (Đô – Si) và 7 chữ cái Latin (C – B)', id)}

      <div class="section-block">
        <div class="info-box">
          <h4>Mẹo ghi nhớ cực nhanh</h4>
          <p>Hệ thống chữ cái Latin quốc tế dùng 7 chữ cái in hoa <strong>A, B, C, D, E, F, G</strong>, trong đó chữ <strong>A bắt đầu từ nốt La</strong>. Khi xếp theo thứ tự quen thuộc từ <strong>Đô → Si</strong> ta có: <strong>C – D – E – F – G – A – B</strong>. Bấm từng thẻ bên dưới để nghe và xem vị trí nốt trên khuông nhạc!</p>
        </div>
      </div>

      <div class="section-block">
        <div class="staff-box" id="latinStaffBox"></div>
        <div class="latin-grid" id="latinGrid">
          ${Data.latinNotes.map((n, i) => `
            <button type="button" class="latin-card" data-lidx="${i}">
              <span class="latin-letter">${n.latin}</span>
              <span class="latin-vi">${n.vi}</span>
              <span class="latin-freq">${n.freq}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h3>Trò chơi: Giải mã nốt nhạc Latin</h3>
        <div class="drill-box">
          <div class="drill-status">
            <span>Nhìn vị trí nốt trên khuông nhạc và bấm chữ cái Latin tương ứng:</span>
            <span id="latinDrillScore" style="font-family:var(--font-mono); color:var(--accent-dark);">Đúng: 0 · Chuỗi: 0</span>
          </div>
          <div style="display:grid; grid-template-columns:minmax(220px, 320px) 1fr; gap:16px; align-items:center;">
            <div class="staff-box" id="drillStaffBox"></div>
            <div>
              <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;" id="drillChoices">
                ${['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(l => `
                  <button type="button" class="btn btn-secondary" style="min-width:48px; font-family:var(--font-mono);" data-choice="${l}">${l}</button>
                `).join('')}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="drillReplayBtn">🔊 Nghe lại cao độ nốt này</button>
              <div id="drillFb" class="quiz-feedback" style="display:none;"></div>
            </div>
          </div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const staffNotes = Data.latinNotes.map(n => ({ note: n.note, beats: 1, label: n.vi, latin: n.latin }));
    const latinStaffBox = document.getElementById('latinStaffBox');

    function renderOverviewStaff(activeIdx = -1) {
      latinStaffBox.innerHTML = Notation.renderStaffSVG(staffNotes, {
        timeSig: '4/4',
        showVi: true,
        showLatin: true,
        activeIndex: activeIdx,
        spacing: 68
      });
      latinStaffBox.querySelectorAll('.staff-note').forEach(g => {
        g.addEventListener('click', () => triggerLatinCard(Number(g.dataset.idx)));
      });
    }

    function triggerLatinCard(idx) {
      const item = Data.latinNotes[idx];
      Audio.playNoteOnce(item.note, 0.6, 'piano', 0.42);
      stage.querySelectorAll('.latin-card').forEach((c, i) => c.classList.toggle('active', i === idx));
      renderOverviewStaff(idx);
    }

    renderOverviewStaff(-1);
    stage.querySelectorAll('.latin-card').forEach(card => {
      card.addEventListener('click', () => triggerLatinCard(Number(card.dataset.lidx)));
    });

    // Latin Decoding Drill
    let target = Data.latinNotes[Math.floor(Math.random() * Data.latinNotes.length)];
    let okCount = 0;
    let streak = 0;
    const drillStaff = document.getElementById('drillStaffBox');
    const drillFb = document.getElementById('drillFb');
    const drillScore = document.getElementById('latinDrillScore');

    function loadDrillTarget(playSound = false) {
      drillStaff.innerHTML = Notation.renderStaffSVG(
        [{ note: target.note, beats: 2 }],
        { timeSig: '2/4', showVi: false, showLatin: false, spacing: 80 }
      );
      if (playSound) Audio.playNoteOnce(target.note, 0.65, 'piano', 0.4);
    }
    loadDrillTarget(false);

    document.getElementById('drillReplayBtn').addEventListener('click', () => {
      Audio.playNoteOnce(target.note, 0.65, 'piano', 0.4);
    });

    stage.querySelectorAll('#drillChoices [data-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pick = btn.dataset.choice;
        drillFb.style.display = 'block';
        if (pick === target.latin) {
          okCount++;
          streak++;
          Audio.playNoteOnce(target.note, 0.45, 'piano', 0.42);
          drillFb.textContent = `✓ Chuẩn xác! Đó là nốt ${target.vi} — kí hiệu Latin là ${target.latin}.`;
          target = Data.latinNotes[Math.floor(Math.random() * Data.latinNotes.length)];
          setTimeout(() => loadDrillTarget(false), 650);
        } else {
          streak = 0;
          drillFb.textContent = `✗ Chưa đúng! Em vừa chọn ${pick}, hãy quan sát lại vị trí nốt trên dòng/khe khuông nhạc nhé (gợi ý: nốt ${target.vi}).`;
        }
        drillScore.textContent = `Đúng: ${okCount} · Chuỗi: ${streak}`;
      });
    });
  }

  /* =====================================================================
   * CHỦ ĐỀ 2 — BÀI 4: NHẠC CỤ — SÁO RECORDER & KÈN PHÍM (TRANG 18)
   * ===================================================================== */
  function renderU2NhacCu(stage, id) {
    let activeInstrument = 'recorder';
    let currentRecNote = 'B4';

    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 2 · Nhạc cụ (SGK trang 18–19)', 'Thực hành Sáo Recorder hoặc Kèn phím', 'Ôn cấu tạo, thế bấm chuẩn Si – La – Son (Recorder) và 5 ngón Đô – Rê – Mi – Pha – Son (Kèn phím)', id)}

      <div class="section-block">
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Chọn nhạc cụ giai điệu thực hành</p>
              <p class="studio-sub">Chuyển đổi linh hoạt giữa Sáo Recorder và Kèn phím theo nhạc cụ của lớp học.</p>
            </div>
            <div class="studio-controls">
              <button type="button" class="studio-btn primary" data-inst="recorder">Sáo Recorder (Si – La – Son)</button>
              <button type="button" class="studio-btn" data-inst="melodica">Kèn phím (Đô – Rê – Mi – Pha – Son)</button>
            </div>
          </div>

          <div id="instWorkspace"></div>
        </div>
      </div>

      ${renderFooterNav(id)}
    `;

    const ws = document.getElementById('instWorkspace');

    function renderRecorderView() {
      const info = Data.recorderNotes[currentRecNote];
      ws.innerHTML = `
        <div class="recorder-layout" style="background:rgba(255,255,255,0.97); color:var(--ink-primary); padding:18px; border-radius:12px;">
          <div class="recorder-stage" id="recSvgBox">
            ${Notation.renderRecorderSVG(info)}
            <div style="font-weight:700; margin-top:6px; color:var(--accent-dark);">Nốt ${info.vi} (${info.latin})</div>
          </div>
          <div>
            <h4 style="margin:0 0 8px;">Thế bấm 3 nốt tay trái (Lỗ đen = Bịt kín · Lỗ trắng = Mở)</h4>
            <div class="pill-row" style="margin-bottom:12px;">
              <button type="button" class="btn ${currentRecNote === 'B4' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-rec="B4">Si (B) · Bịt 0+1</button>
              <button type="button" class="btn ${currentRecNote === 'A4' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-rec="A4">La (A) · Bịt 0+1+2</button>
              <button type="button" class="btn ${currentRecNote === 'G4' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-rec="G4">Son (G) · Bịt 0+1+2+3</button>
            </div>
            <div class="info-box" id="recGuideText" style="margin-bottom:14px;">${info.guide}</div>
            <div class="staff-box" id="recStaffBox"></div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="playRecExBtn">▶ Thổi mẫu bài tập Si – La – Son</button>
              <button type="button" class="btn btn-secondary btn-sm" id="stopRecExBtn">⏹ Dừng</button>
            </div>
          </div>
        </div>
      `;

      const recStaff = document.getElementById('recStaffBox');
      const recSvg = document.getElementById('recSvgBox');
      const recGuide = document.getElementById('recGuideText');

      function drawRecStaff(activeIdx = -1) {
        recStaff.innerHTML = Notation.renderStaffSVG(Data.recorderExercise, {
          timeSig: '2/4', showVi: true, showLatin: true, activeIndex: activeIdx, spacing: 46
        });
      }
      drawRecStaff(-1);

      function updateRecNote(noteKey, playSound = true) {
        currentRecNote = noteKey;
        const n = Data.recorderNotes[noteKey];
        recSvg.innerHTML = `${Notation.renderRecorderSVG(n)}<div style="font-weight:700; margin-top:6px; color:var(--accent-dark);">Nốt ${n.vi} (${n.latin})</div>`;
        recGuide.textContent = n.guide;
        ws.querySelectorAll('[data-rec]').forEach(b => {
          b.className = b.dataset.rec === noteKey ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
        });
        if (playSound) Audio.playNoteOnce(noteKey, 0.7, 'recorder', 0.42);
      }

      ws.querySelectorAll('[data-rec]').forEach(b => {
        b.addEventListener('click', () => updateRecNote(b.dataset.rec, true));
      });

      document.getElementById('playRecExBtn').addEventListener('click', () => {
        Audio.playSequence(
          Data.recorderExercise,
          82,
          'recorder',
          (idx, item) => {
            drawRecStaff(idx);
            updateRecNote(item.note, false);
          },
          () => drawRecStaff(-1)
        );
      });

      document.getElementById('stopRecExBtn').addEventListener('click', () => {
        Audio.stopAllScheduled();
        drawRecStaff(-1);
      });
    }

    function renderMelodicaView() {
      const fiveKeys = Data.pianoKeys.filter(k => k.finger);
      ws.innerHTML = `
        <div style="background:rgba(255,255,255,0.97); color:var(--ink-primary); padding:18px; border-radius:12px;">
          <h4 style="margin:0 0 6px;">Thế bấm 5 ngón tay phải trên Kèn phím (Melodica)</h4>
          <p style="margin:0 0 14px; font-size:0.9rem; color:var(--ink-secondary);">
            Đặt bàn tay phải khum tròn tự nhiên: <strong>Ngón 1 (Cái) = Đô (C)</strong>, <strong>Ngón 2 (Trỏ) = Rê (D)</strong>, <strong>Ngón 3 (Giữa) = Mi (E)</strong>, <strong>Ngón 4 (Áp út) = Pha (F)</strong>, <strong>Ngón 5 (Út) = Son (G)</strong>.
          </p>

          <div class="piano-scroll" style="background:#171d26; border-radius:12px; padding:14px;">
            <div class="piano-board" id="melodicaBoard" style="height:185px;"></div>
          </div>

          <div class="staff-box" id="melStaffBox" style="margin-top:14px;"></div>
          <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="playMelExBtn">▶ Chơi mẫu luyện 5 ngón (C–D–E–F–G)</button>
            <button type="button" class="btn btn-secondary btn-sm" id="stopMelExBtn">⏹ Dừng</button>
          </div>
        </div>
      `;

      const board = document.getElementById('melodicaBoard');
      const melStaff = document.getElementById('melStaffBox');
      const keyMap = {};

      fiveKeys.forEach(item => {
        const el = document.createElement('div');
        el.className = 'p-key white';
        el.style.width = '76px';
        el.innerHTML = `
          <span class="p-key-en">${item.en}</span>
          <span class="p-key-vi">${item.vi}</span>
          <span class="p-key-finger" title="Ngón tay số ${item.finger}">${item.finger}</span>
        `;
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          Audio.startNote(item.note, 'melodica', 0.42);
          el.classList.add('active');
        });
        const rel = () => {
          Audio.stopNote(item.note, 0.22);
          el.classList.remove('active');
        };
        el.addEventListener('pointerup', rel);
        el.addEventListener('pointerleave', rel);
        el.addEventListener('pointercancel', rel);
        board.appendChild(el);
        keyMap[item.note] = el;
      });

      function drawMelStaff(activeIdx = -1) {
        melStaff.innerHTML = Notation.renderStaffSVG(Data.melodicaExercise, {
          timeSig: '2/4', showVi: true, showLatin: true, activeIndex: activeIdx, spacing: 50
        });
      }
      drawMelStaff(-1);

      document.getElementById('playMelExBtn').addEventListener('click', () => {
        Audio.playSequence(
          Data.melodicaExercise,
          86,
          'melodica',
          (idx, item) => {
            drawMelStaff(idx);
            Object.values(keyMap).forEach(k => k.classList.remove('active'));
            if (keyMap[item.note]) keyMap[item.note].classList.add('active');
          },
          () => {
            drawMelStaff(-1);
            Object.values(keyMap).forEach(k => k.classList.remove('active'));
          }
        );
      });

      document.getElementById('stopMelExBtn').addEventListener('click', () => {
        Audio.stopAllScheduled();
        drawMelStaff(-1);
        Object.values(keyMap).forEach(k => k.classList.remove('active'));
      });
    }

    function switchInstrument(inst) {
      Audio.stopAllScheduled();
      activeInstrument = inst;
      stage.querySelectorAll('[data-inst]').forEach(b => {
        b.classList.toggle('primary', b.dataset.inst === inst);
      });
      if (inst === 'recorder') renderRecorderView();
      else renderMelodicaView();
    }

    stage.querySelectorAll('[data-inst]').forEach(b => {
      b.addEventListener('click', () => switchInstrument(b.dataset.inst));
    });

    switchInstrument('recorder');
  }

  /* =====================================================================
   * CHỦ ĐỀ 2 — BÀI 5: VẬN DỤNG SÁNG TÁC LATIN & TRẮC NGHIỆM CHỦ ĐỀ 2
   * ===================================================================== */
  function renderU2VanDung(stage, id) {
    let timbre = 'piano';

    stage.innerHTML = `
      ${lessonHeaderHTML('Chủ đề 2 · Vận dụng – Sáng tạo (SGK trang 20)', 'Xưởng sáng tác bằng chữ cái Latin & Trắc nghiệm Chủ đề 2', 'Tự ghép nét nhạc 4 ô nhịp bằng kí hiệu chữ cái Latin và tổng kết kiến thức Chủ đề 2', id)}

      <div class="section-block">
        <h3>Xưởng sáng tác giai điệu ngắn (Tối đa 8 nốt)</h3>
        <div class="studio">
          <div class="studio-head">
            <div>
              <p class="studio-title">Bấm các chữ cái Latin để thêm nốt vào bản nhạc của em</p>
              <p class="studio-sub">Khuông nhạc sẽ tự động vẽ nốt và phát lại bằng nhạc cụ em chọn.</p>
            </div>
            <div class="studio-controls">
              <button type="button" class="studio-btn primary" data-ctimbre="piano">Piano</button>
              <button type="button" class="studio-btn" data-ctimbre="recorder">Sáo Recorder</button>
              <button type="button" class="studio-btn" data-ctimbre="melodica">Kèn phím</button>
            </div>
          </div>

          <div class="pill-row" style="margin-bottom:12px;">
            ${[...Data.latinNotes, { note: 'C5', latin: 'C₂', vi: 'Đô₂' }].map(n => `
              <button type="button" class="studio-btn" data-addnote="${n.note}">+ ${n.latin} (${n.vi})</button>
            `).join('')}
          </div>

          <div class="composer-notes" id="composerChips"></div>
          <div class="staff-box" id="composerStaff"></div>

          <div class="studio-controls" style="margin-top:12px;">
            <button type="button" class="studio-btn primary" id="playCompBtn">▶ Phát giai điệu của em</button>
            <button type="button" class="studio-btn" id="undoCompBtn">⌫ Xóa nốt cuối</button>
            <button type="button" class="studio-btn" id="clearCompBtn">Xóa hết</button>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3>Trắc nghiệm ôn tập Chủ đề 2 (5 câu hỏi)</h3>
        <div id="u2QuizContainer"></div>
      </div>

      ${renderFooterNav(id)}
    `;

    const chipsEl = document.getElementById('composerChips');
    const staffEl = document.getElementById('composerStaff');

    function renderComposer(activeIdx = -1) {
      if (state.composerNotes.length === 0) {
        chipsEl.innerHTML = `<span style="font-size:0.84rem; color:#94a3b8;">Chưa có nốt nào — hãy bấm các chữ cái Latin ở trên để sáng tác!</span>`;
        staffEl.innerHTML = Notation.renderStaffSVG([{ note: 'C4', beats: 2, label: 'Trống', latin: '—' }], { timeSig: '2/4', showVi: true, showLatin: true });
        return;
      }

      chipsEl.innerHTML = state.composerNotes.map((n, i) => `
        <span class="composer-chip ${i === activeIdx ? 'now' : ''}">${n.replace('4', '').replace('5', '₂')}</span>
      `).join('');

      const staffItems = state.composerNotes.map((n, i) => ({
        note: n,
        beats: 1,
        barAfter: i % 2 === 1
      }));
      staffEl.innerHTML = Notation.renderStaffSVG(staffItems, {
        timeSig: '2/4',
        showVi: true,
        showLatin: true,
        activeIndex: activeIdx
      });
    }
    renderComposer(-1);

    stage.querySelectorAll('[data-ctimbre]').forEach(b => {
      b.addEventListener('click', () => {
        stage.querySelectorAll('[data-ctimbre]').forEach(x => x.classList.remove('primary'));
        b.classList.add('primary');
        timbre = b.dataset.ctimbre;
      });
    });

    stage.querySelectorAll('[data-addnote]').forEach(b => {
      b.addEventListener('click', () => {
        const note = b.dataset.addnote;
        Audio.playNoteOnce(note, 0.4, timbre, 0.4);
        if (state.composerNotes.length >= 8) return;
        state.composerNotes.push(note);
        saveState();
        renderComposer(-1);
      });
    });

    document.getElementById('undoCompBtn').addEventListener('click', () => {
      state.composerNotes.pop();
      saveState();
      renderComposer(-1);
    });

    document.getElementById('clearCompBtn').addEventListener('click', () => {
      state.composerNotes = [];
      saveState();
      renderComposer(-1);
    });

    document.getElementById('playCompBtn').addEventListener('click', () => {
      if (!state.composerNotes.length) return;
      const seq = state.composerNotes.map(n => ({ note: n, beats: 1 }));
      Audio.playSequence(
        seq,
        96,
        timbre,
        (idx) => renderComposer(idx),
        () => renderComposer(-1)
      );
    });

    renderQuiz(document.getElementById('u2QuizContainer'), Data.quizzes[2]);
  }

  /* =====================================================================
   * SHARED QUIZ COMPONENT
   * ===================================================================== */
  function renderQuiz(container, questions) {
    let correctCount = 0;
    const answeredSet = new Set();

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; font-size:0.9rem;">
        <span style="color:var(--ink-secondary);">Chọn đáp án đúng nhất cho từng câu hỏi:</span>
        <strong id="quizScoreBadge" style="font-family:var(--font-mono); color:var(--accent-dark);">Kết quả: 0/${questions.length}</strong>
      </div>
      ${questions.map((item, qi) => `
        <div class="quiz-card" data-qi="${qi}">
          <p class="quiz-q">Câu ${qi + 1}: ${item.q}</p>
          <div class="quiz-options">
            ${item.options.map((opt, oi) => `
              <button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>
            `).join('')}
          </div>
          <div class="quiz-feedback" id="qfb-${qi}" style="display:none;"></div>
        </div>
      `).join('')}
    `;

    const badge = container.querySelector('#quizScoreBadge');
    container.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        if (answeredSet.has(qi)) return;
        answeredSet.add(qi);

        const q = questions[qi];
        const card = container.querySelector(`.quiz-card[data-qi="${qi}"]`);
        card.querySelectorAll('.quiz-opt').forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add('correct');
        });

        const fb = card.querySelector(`#qfb-${qi}`);
        fb.style.display = 'block';
        if (oi === q.answer) {
          correctCount++;
          Audio.playNoteOnce('C5', 0.25, 'piano', 0.3);
          fb.textContent = `✓ Chính xác! ${q.explain}`;
        } else {
          btn.classList.add('wrong');
          Audio.playNoteOnce('D4', 0.25, 'piano', 0.22);
          fb.textContent = `✗ Chưa đúng. ${q.explain}`;
        }
        badge.textContent = `Kết quả: ${correctCount}/${questions.length}`;
      });
    });
  }

  /* =====================================================================
   * BOOTSTRAP
   * ===================================================================== */
  document.querySelectorAll('.unit-tab').forEach(btn => {
    btn.addEventListener('click', () => selectUnit(Number(btn.dataset.unitTab)));
  });

  document.getElementById('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    selectUnit(1, 'u1-hat');
  });

  document.getElementById('projectorBtn').addEventListener('click', (e) => {
    const on = document.body.classList.toggle('projector-mode');
    e.target.classList.toggle('active', on);
    e.target.setAttribute('aria-pressed', String(on));
    e.target.textContent = on ? 'Trình chiếu: Bật' : 'Trình chiếu';
  });

  updateProgressChip();
  selectUnit(state.unit, state.lessonId);
})();

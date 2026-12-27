/**
 * SVG Music Notation Renderer, Recorder Fingering Diagram, and Conducting Pattern Animator
 */
window.MusicNotation = (() => {
  // Diatonic step positions from bottom line E4 (step 0 = E4, step -2 = C4, step 8 = F5)
  const STEP_MAP = {
    'C4': -2, 'D4': -1, 'E4': 0, 'F4': 1, 'G4': 2,
    'A4': 3, 'B4': 4, 'C5': 5, 'D5': 6, 'E5': 7
  };

  const NOTE_VI = {
    'C4': 'Đô', 'D4': 'Rê', 'E4': 'Mi', 'F4': 'Pha', 'G4': 'Son',
    'A4': 'La', 'B4': 0 ? '' : 'Si', 'C5': 'Đô₂', 'D5': 'Rê₂', 'E5': 'Mi₂'
  };

  /**
   * Renders an interactive treble-clef staff SVG.
   * items: [{ note: 'C4', beats: 1, label?: 'Đô', latin?: 'C', barAfter?: true }]
   */
  function renderStaffSVG(items, options = {}) {
    const timeSig = options.timeSig || '2/4';
    const showVi = options.showVi !== false;
    const showLatin = !!options.showLatin;
    const activeIndex = typeof options.activeIndex === 'number' ? options.activeIndex : -1;
    const stepSpacing = options.spacing || 58;
    const leftPad = 86;
    const width = Math.max(520, leftPad + items.length * stepSpacing + 38);
    const height = showVi && showLatin ? 156 : 138;

    const bottomLineY = 82; // E4
    const lineGap = 12;     // distance between adjacent staff lines
    const halfStep = lineGap / 2;

    let svg = `<svg class="staff-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Khuông nhạc tương tác">`;

    // 5 staff lines (E4, G4, B4, D5, F5)
    for (let i = 0; i < 5; i++) {
      const y = bottomLineY - i * lineGap;
      svg += `<line x1="16" y1="${y}" x2="${width - 16}" y2="${y}" stroke="#475569" stroke-width="1.3"/>`;
    }

    // Left barline
    svg += `<line x1="16" y1="${bottomLineY - 4 * lineGap}" x2="16" y2="${bottomLineY}" stroke="#1d2430" stroke-width="2"/>`;

    // Treble clef symbol
    svg += `<text x="22" y="${bottomLineY - 2}" font-size="56" fill="#1d2430" font-family="Georgia, serif">&#119070;</text>`;

    // Time signature
    const [topNum, botNum] = timeSig.split('/');
    svg += `<text x="58" y="${bottomLineY - 2.35 * lineGap}" font-size="18" font-weight="700" fill="#1d2430" font-family="JetBrains Mono, monospace">${topNum}</text>`;
    svg += `<text x="58" y="${bottomLineY - 0.55 * lineGap}" font-size="18" font-weight="700" fill="#1d2430" font-family="JetBrains Mono, monospace">${botNum}</text>`;

    items.forEach((item, idx) => {
      const x = leftPad + idx * stepSpacing;
      const step = STEP_MAP[item.note] ?? 0;
      const y = bottomLineY - step * halfStep;
      const isActive = idx === activeIndex;
      const color = isActive ? '#d97706' : '#1d2430';
      const isHalf = item.beats >= 2;
      const isEighth = item.beats <= 0.5;
      const isDotted = item.beats === 1.5 || item.beats === 3;

      svg += `<g class="staff-note" data-idx="${idx}" style="cursor:pointer;">`;

      // Active glow halo
      if (isActive) {
        svg += `<circle cx="${x}" cy="${y}" r="14" fill="rgba(217, 119, 6, 0.22)"/>`;
      }

      // Ledger line for C4
      if (step <= -2) {
        svg += `<line x1="${x - 13}" y1="${bottomLineY + lineGap}" x2="${x + 13}" y2="${bottomLineY + lineGap}" stroke="#475569" stroke-width="1.4"/>`;
      }

      // Note head
      if (isHalf) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="#fffdf8" stroke="${color}" stroke-width="2.1"/>`;
      } else {
        svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="${color}"/>`;
      }

      // Dot for dotted note
      if (isDotted) {
        svg += `<circle cx="${x + 11.5}" cy="${y - 1}" r="2.3" fill="${color}"/>`;
      }

      // Stem (down if B4 or higher, up otherwise)
      const stemDown = step >= 4;
      if (stemDown) {
        svg += `<line x1="${x - 6.2}" y1="${y + 1}" x2="${x - 6.2}" y2="${y + 32}" stroke="${color}" stroke-width="1.8"/>`;
        if (isEighth) {
          svg += `<path d="M ${x - 6.2} ${y + 32} Q ${x + 4} ${y + 24} ${x + 2} ${y + 16}" fill="none" stroke="${color}" stroke-width="2"/>`;
        }
      } else {
        svg += `<line x1="${x + 6.2}" y1="${y - 1}" x2="${x + 6.2}" y2="${y - 32}" stroke="${color}" stroke-width="1.8"/>`;
        if (isEighth) {
          svg += `<path d="M ${x + 6.2} ${y - 32} Q ${x + 16} ${y - 24} ${x + 13} ${y - 15}" fill="none" stroke="${color}" stroke-width="2"/>`;
        }
      }

      // Labels below staff
      const baseLabelY = bottomLineY + 30;
      if (showVi) {
        const vi = item.label || NOTE_VI[item.note] || '';
        svg += `<text x="${x}" y="${baseLabelY}" text-anchor="middle" font-size="12" font-weight="${isActive ? '700' : '600'}" fill="${isActive ? '#b45309' : '#334155'}">${vi}</text>`;
      }
      if (showLatin) {
        const lat = item.latin || item.note.replace(/\d/g, '');
        const ly = showVi ? baseLabelY + 17 : baseLabelY;
        svg += `<text x="${x}" y="${ly}" text-anchor="middle" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${isActive ? '#0f766e' : '#0f766e'}">${lat}</text>`;
      }

      svg += `</g>`;

      // Measure barline
      if (item.barAfter && idx < items.length - 1) {
        const bx = x + stepSpacing * 0.52;
        svg += `<line x1="${bx}" y1="${bottomLineY - 4 * lineGap}" x2="${bx}" y2="${bottomLineY}" stroke="#64748b" stroke-width="1.4"/>`;
      }
    });

    // Double ending barline
    const endX = width - 18;
    svg += `<line x1="${endX - 5}" y1="${bottomLineY - 4 * lineGap}" x2="${endX - 5}" y2="${bottomLineY}" stroke="#1d2430" stroke-width="1.3"/>`;
    svg += `<line x1="${endX}" y1="${bottomLineY - 4 * lineGap}" x2="${endX}" y2="${bottomLineY}" stroke="#1d2430" stroke-width="3.2"/>`;

    svg += `</svg>`;
    return svg;
  }

  /**
   * Renders Soprano Recorder fingering diagram for B4 (Si), A4 (La), G4 (Son).
   * holes: { thumb: true, h1: true, h2: false, h3: false }
   */
  function renderRecorderSVG(noteInfo) {
    const holes = noteInfo.holes;
    const fill = (closed) => closed ? '#0f766e' : '#ffffff';
    return `
      <svg viewBox="0 0 160 270" width="145" height="245" role="img" aria-label="Sơ đồ bấm sáo Recorder nốt ${noteInfo.vi}">
        <!-- Recorder body -->
        <rect x="64" y="16" width="36" height="236" rx="16" fill="#f5e6cc" stroke="#b49a73" stroke-width="2"/>
        <rect x="70" y="34" width="24" height="10" rx="3" fill="#b49a73"/>
        <line x1="64" y1="64" x2="100" y2="64" stroke="#cbb592" stroke-width="2"/>
        <line x1="64" y1="208" x2="100" y2="208" stroke="#cbb592" stroke-width="2"/>

        <!-- Thumb hole (back, shown on left with callout) -->
        <text x="16" y="88" font-size="11" font-weight="700" fill="#475569">Lỗ 0</text>
        <text x="12" y="101" font-size="10" fill="#64748b">(Ngón cái)</text>
        <circle cx="44" cy="92" r="9" fill="${fill(holes.thumb)}" stroke="#1d2430" stroke-width="2"/>

        <!-- Front holes 1, 2, 3 (Left hand) -->
        <circle cx="82" cy="94" r="9" fill="${fill(holes.h1)}" stroke="#1d2430" stroke-width="2"/>
        <text x="112" y="98" font-size="11" font-weight="600" fill="#334155">1 (Trỏ)</text>

        <circle cx="82" cy="126" r="9" fill="${fill(holes.h2)}" stroke="#1d2430" stroke-width="2"/>
        <text x="112" y="130" font-size="11" font-weight="600" fill="#334155">2 (Giữa)</text>

        <circle cx="82" cy="158" r="9" fill="${fill(holes.h3)}" stroke="#1d2430" stroke-width="2"/>
        <text x="112" y="162" font-size="11" font-weight="600" fill="#334155">3 (Áp út)</text>

        <!-- Lower open holes (reference) -->
        <circle cx="82" cy="188" r="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="82" cy="224" r="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      </svg>
    `;
  }

  /**
   * Renders animated conducting diagram for 2/4 or 3/4.
   * activeBeat: 0 (none), 1, 2, or 3
   */
  function renderConductingSVG(meter = '2/4', activeBeat = 0) {
    if (meter === '2/4') {
      const b1 = activeBeat === 1;
      const b2 = activeBeat === 2;
      return `
        <svg class="conducting-svg" viewBox="0 0 160 150" role="img" aria-label="Sơ đồ đánh nhịp 2/4">
          <path d="M 78 24 C 66 70, 62 118, 42 122 C 26 125, 34 90, 56 84 C 84 76, 114 58, 86 24"
                fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5 4"/>
          <circle cx="54" cy="118" r="${b1 ? 16 : 13}" fill="${b1 ? '#b45309' : '#f3ede2'}" stroke="#b45309" stroke-width="2.2"/>
          <text x="54" y="123" text-anchor="middle" font-size="13" font-weight="700" fill="${b1 ? '#fff' : '#92400e'}">1</text>
          <text x="54" y="144" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Mạnh (Xuống)</text>

          <circle cx="104" cy="40" r="${b2 ? 16 : 13}" fill="${b2 ? '#0f766e' : '#f3ede2'}" stroke="#0f766e" stroke-width="2.2"/>
          <text x="104" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="${b2 ? '#fff' : '#115e59'}">2</text>
          <text x="104" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Nhẹ (Lên)</text>
        </svg>
      `;
    }
    const b1 = activeBeat === 1;
    const b2 = activeBeat === 2;
    const b3 = activeBeat === 3;
    return `
      <svg class="conducting-svg" viewBox="0 0 160 150" role="img" aria-label="Sơ đồ đánh nhịp 3/4">
        <path d="M 52 28 L 46 116 L 122 104 L 58 30" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5 4"/>
        <circle cx="46" cy="116" r="${b1 ? 15 : 12}" fill="${b1 ? '#0f766e' : '#f3ede2'}" stroke="#0f766e" stroke-width="2.2"/>
        <text x="46" y="121" text-anchor="middle" font-size="13" font-weight="700" fill="${b1 ? '#fff' : '#115e59'}">1</text>
        <text x="46" y="143" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Mạnh</text>

        <circle cx="122" cy="104" r="${b2 ? 15 : 12}" fill="${b2 ? '#b45309' : '#f3ede2'}" stroke="#b45309" stroke-width="2.2"/>
        <text x="122" y="109" text-anchor="middle" font-size="13" font-weight="700" fill="${b2 ? '#fff' : '#92400e'}">2</text>
        <text x="122" y="131" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Nhẹ</text>

        <circle cx="56" cy="30" r="${b3 ? 15 : 12}" fill="${b3 ? '#475569' : '#f3ede2'}" stroke="#475569" stroke-width="2.2"/>
        <text x="56" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="${b3 ? '#fff' : '#334155'}">3</text>
        <text x="95" y="33" font-size="11" font-weight="600" fill="#475569">Nhẹ (Lên)</text>
      </svg>
    `;
  }

  return {
    renderStaffSVG,
    renderRecorderSVG,
    renderConductingSVG
  };
})();

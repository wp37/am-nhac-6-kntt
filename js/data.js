/**
 * Curriculum Data for SGK Âm nhạc 6 – Kết nối tri thức với cuộc sống (KNTT)
 * Deep interactive coverage of Chủ đề 1 (Tuổi học trò) & Chủ đề 2 (Cuộc sống tươi đẹp)
 */
window.CurriculumData = {
  units: {
    1: {
      id: 1,
      code: 'Chủ đề 1',
      title: 'Tuổi học trò',
      pages: 'SGK trang 6 – 12',
      summary: 'Khám phá không khí trong sáng của mái trường qua bài hát Con đường học trò, thưởng thức đàn Piano, thực hành 4 thuộc tính cơ bản của âm thanh có tính nhạc và luyện đọc nhạc nhịp 2/4.',
      tags: ['4 tiết học', 'Nhịp 2/4', 'Đàn Piano', '4 thuộc tính âm thanh', 'Gam Đô trưởng'],
      objectives: [
        'Hát đúng cao độ, trường độ, sắc thái bài Con đường học trò; biết hát nối tiếp, hòa giọng và gõ đệm.',
        'Cảm nhận giai điệu bài Tháng năm học trò và chia sẻ cảm xúc về mái trường, thầy cô.',
        'Nhận biết cấu tạo, phân loại và âm sắc đặc trưng của đàn Piano.',
        'Phân biệt rõ 4 thuộc tính của âm thanh có tính nhạc: Cao độ, Trường độ, Cường độ, Âm sắc.',
        'Đọc đúng gam Đô trưởng, trục gam và luyện đọc nhạc theo nhịp 2/4.'
      ],
      lessons: [
        { id: 'u1-hat', kicker: 'Hát · Trang 6–7', title: 'Con đường học trò' },
        { id: 'u1-nghe', kicker: 'Nghe nhạc · Trang 8', title: 'Tháng năm học trò' },
        { id: 'u1-piano', kicker: 'Thưởng thức · Trang 9', title: 'Giới thiệu đàn Piano' },
        { id: 'u1-lythuyet', kicker: 'Lí thuyết · Trang 10', title: '4 thuộc tính âm thanh' },
        { id: 'u1-docnhac', kicker: 'Đọc nhạc · Trang 11', title: 'Luyện đọc nhạc nhịp 2/4' },
        { id: 'u1-vandung', kicker: 'Vận dụng · Trang 12', title: 'Trò chơi & Trắc nghiệm CĐ 1' }
      ]
    },
    2: {
      id: 2,
      code: 'Chủ đề 2',
      title: 'Cuộc sống tươi đẹp',
      pages: 'SGK trang 13 – 20',
      summary: 'Hòa nhịp cùng giai điệu lạc quan của nhạc sĩ Trịnh Công Sơn, thưởng thức vũ khúc Valse bất hủ The Blue Danube (nhịp 3/4), làm chủ kí hiệu nốt chữ cái Latin và thực hành Sáo Recorder / Kèn phím.',
      tags: ['4 tiết học', 'Nhạc Valse 3/4', 'Chữ cái Latin (C–B)', 'Recorder (B–A–G)', 'Kèn phím (C–G)'],
      objectives: [
        'Hát bài Đời sống không già vì có chúng em đúng sắc thái vui tươi; kết hợp 3 âm hình gõ đệm.',
        'Cảm nhận nét uyển chuyển của vũ khúc Valse 3/4 qua tác phẩm The Blue Danube (Johann Strauss II).',
        'Đọc, viết thành thạo 7 bậc âm cơ bản bằng hệ thống chữ cái Latin (C, D, E, F, G, A, B).',
        'Thể hiện đúng thế bấm Recorder (Si – La – Son) hoặc Kèn phím (Đô – Rê – Mi – Pha – Son).',
        'Tự sáng tạo nét nhạc ngắn bằng kí hiệu Latin và trình diễn trên nhạc cụ ảo.'
      ],
      lessons: [
        { id: 'u2-hat', kicker: 'Hát · Trang 14–15', title: 'Đời sống không già vì có chúng em' },
        { id: 'u2-nghe', kicker: 'Nghe nhạc · Trang 16', title: 'Tác phẩm The Blue Danube' },
        { id: 'u2-latin', kicker: 'Lí thuyết · Trang 17', title: 'Kí hiệu âm chữ cái Latin' },
        { id: 'u2-nhaccu', kicker: 'Nhạc cụ · Trang 18–19', title: 'Sáo Recorder & Kèn phím' },
        { id: 'u2-vandung', kicker: 'Vận dụng · Trang 20', title: 'Sáng tác & Trắc nghiệm CĐ 2' }
      ]
    }
  },

  pianoKeys: [
    { note: 'C4',  type: 'white', en: 'C',  vi: 'Đô',   kbd: 'a', finger: 1 },
    { note: 'C#4', type: 'black', en: 'C#', vi: 'Đô#',  kbd: 'w', whiteIndex: 0 },
    { note: 'D4',  type: 'white', en: 'D',  vi: 'Rê',   kbd: 's', finger: 2 },
    { note: 'D#4', type: 'black', en: 'D#', vi: 'Rê#',  kbd: 'e', whiteIndex: 1 },
    { note: 'E4',  type: 'white', en: 'E',  vi: 'Mi',   kbd: 'd', finger: 3 },
    { note: 'F4',  type: 'white', en: 'F',  vi: 'Pha',  kbd: 'f', finger: 4 },
    { note: 'F#4', type: 'black', en: 'F#', vi: 'Pha#', kbd: 't', whiteIndex: 3 },
    { note: 'G4',  type: 'white', en: 'G',  vi: 'Son',  kbd: 'g', finger: 5 },
    { note: 'G#4', type: 'black', en: 'G#', vi: 'Son#', kbd: 'y', whiteIndex: 4 },
    { note: 'A4',  type: 'white', en: 'A',  vi: 'La',   kbd: 'h' },
    { note: 'A#4', type: 'black', en: 'A#', vi: 'La#',  kbd: 'u', whiteIndex: 5 },
    { note: 'B4',  type: 'white', en: 'B',  vi: 'Si',   kbd: 'j' },
    { note: 'C5',  type: 'white', en: 'C',  vi: 'Đô₂',  kbd: 'k' }
  ],

  pianoParts: [
    {
      id: 'keys',
      name: 'Bàn phím (88 phím)',
      sub: '52 phím trắng · 36 phím đen',
      detail: 'Bàn phím chuẩn có 88 phím chia thành hơn 7 quãng tám. Các phím trắng là 7 bậc âm cơ bản (C D E F G A B), các phím đen xếp thành nhóm 2 phím và 3 phím để biểu thị các âm thăng (#) / giáng (b).'
    },
    {
      id: 'hammers',
      name: 'Hệ thống búa gõ & dây đàn',
      sub: 'Cơ chế phát âm Pianoforte',
      detail: 'Khi ngón tay ấn phím, búa bọc nỉ sẽ gõ vào dây kim loại căng trong khung đàn. Ấn nhẹ cho tiếng êm (piano), ấn mạnh cho tiếng vang dội (forte) — đó là nguồn gốc tên gọi Pianoforte.'
    },
    {
      id: 'soundboard',
      name: 'Hộp cộng hưởng',
      sub: 'Khuếch đại âm thanh tự nhiên',
      detail: 'Thùng gỗ cộng hưởng (thường làm từ gỗ vân sam) tiếp nhận rung động từ dây đàn qua ngựa đàn, tạo ra âm thanh vang ấm, đầy đặn lan tỏa khắp phòng hòa nhạc.'
    },
    {
      id: 'pedals',
      name: '3 Bàn đạp (Pedal)',
      sub: 'Vang · Duy trì · Giảm âm',
      detail: 'Pedal phải (Damper/Sustain) giúp âm thanh ngân vang kéo dài; Pedal giữa (Sostenuto/Practice) giữ một số nốt hoặc giảm tiếng khi tập; Pedal trái (Una Corda) làm âm sắc dịu mềm hơn.'
    }
  ],

  // Mẫu luyện đọc nhạc nhịp 2/4 (Gam Đô trưởng, Trục gam & Nét nhạc thực hành bám sát nhịp 2/4 Chủ đề 1)
  readingPatterns: {
    scale: {
      title: 'Gam Đô trưởng (C Major)',
      desc: 'Đọc đều 8 bậc âm đi lên từ Đô (C4) đến Đô cao (C5) theo nhịp 2/4.',
      timeSig: '2/4',
      notes: [
        { note: 'C4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
        { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
        { note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }
      ]
    },
    arpeggio: {
      title: 'Trục của gam Đô trưởng',
      desc: 'Luyện lấy chuẩn cao độ các âm ổn định: Đô – Mi – Son – Đô₂ – Son – Mi – Đô.',
      timeSig: '2/4',
      notes: [
        { note: 'C4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
        { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
        { note: 'C4', beats: 2 }
      ]
    },
    exercise1: {
      title: 'Mẫu thực hành đọc nhạc nhịp 2/4 (có móc đơn & nốt trắng)',
      desc: 'Kết hợp luyện cao độ Đô – Rê – Mi – Pha – Son – La – Đô₂ với hình tiết tấu đen, móc đơn và nốt trắng nghỉ 2 phách.',
      timeSig: '2/4',
      notes: [
        { note: 'C4', beats: 1 }, { note: 'E4', beats: 0.5 }, { note: 'G4', beats: 0.5, barAfter: true },
        { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
        { note: 'F4', beats: 0.5 }, { note: 'E4', beats: 0.5 }, { note: 'D4', beats: 1, barAfter: true },
        { note: 'C4', beats: 2 }
      ]
    }
  },

  // 3 âm hình gõ đệm nhịp 2/4 cho Chủ đề 2 (Đời sống không già vì có chúng em)
  rhythmPatternsU2: {
    1: {
      name: 'Âm hình 1 (Theo phách)',
      desc: 'Gõ đều theo 2 phách của nhịp 2/4: Phách 1 mạnh (Trống/Vỗ đùi) – Phách 2 nhẹ (Thanh phách/Vỗ tay).',
      steps: [
        { symbol: '♩', beat: 'Phách 1', perc: 'drum', accent: true, beats: 1 },
        { symbol: '♩', beat: 'Phách 2', perc: 'woodblock', accent: false, beats: 1 },
        { symbol: '♩', beat: 'Phách 1', perc: 'drum', accent: true, beats: 1 },
        { symbol: '♩', beat: 'Phách 2', perc: 'woodblock', accent: false, beats: 1 }
      ]
    },
    2: {
      name: 'Âm hình 2 (Đen – Móc đơn kép)',
      desc: 'Tạo sự rộn ràng: Phách 1 gõ 1 tiếng đen, Phách 2 gõ 2 tiếng móc đơn liên tiếp.',
      steps: [
        { symbol: '♩', beat: '1', perc: 'drum', accent: true, beats: 1 },
        { symbol: '♪', beat: '2', perc: 'clap', accent: false, beats: 0.5 },
        { symbol: '♪', beat: 'và', perc: 'clap', accent: false, beats: 0.5 },
        { symbol: '♩', beat: '1', perc: 'drum', accent: true, beats: 1 },
        { symbol: '♪', beat: '2', perc: 'clap', accent: false, beats: 0.5 },
        { symbol: '♪', beat: 'và', perc: 'clap', accent: false, beats: 0.5 }
      ]
    },
    3: {
      name: 'Âm hình 3 (Tiết tấu kết hợp nghỉ)',
      desc: 'Gõ nhanh ở phách 1 (2 móc đơn), nhấn gọn ở phách 2 giúp câu hát sinh động hơn.',
      steps: [
        { symbol: '♪', beat: '1', perc: 'pat', accent: true, beats: 0.5 },
        { symbol: '♪', beat: 'và', perc: 'pat', accent: false, beats: 0.5 },
        { symbol: '♩', beat: '2', perc: 'woodblock', accent: false, beats: 1 },
        { symbol: '♪', beat: '1', perc: 'pat', accent: true, beats: 0.5 },
        { symbol: '♪', beat: 'và', perc: 'pat', accent: false, beats: 0.5 },
        { symbol: '♩', beat: '2', perc: 'clap', accent: false, beats: 1 }
      ]
    }
  },

  // Chủ đề Valse nổi tiếng "The Blue Danube" (Johann Strauss II) — chuyển soạn ngắn sang Đô trưởng (nhịp 3/4)
  blueDanubeTheme: [
    // Ô nhịp lấy đà & 8 ô nhịp chủ đề quen thuộc (C - C - E - G - G ... E - E ... C - C - E - G - G ... F - F)
    { note: 'C4', beats: 1, beatNum: 3, perc: 'woodblock' },
    { note: 'E4', beats: 1, beatNum: 1, chord: ['C4', 'E4', 'G4'], perc: 'drum', accent: true },
    { note: 'G4', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'G4', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'G4', beats: 1, beatNum: 1, chord: ['C4', 'E4', 'G4'], perc: 'drum', accent: true },
    { note: 'E5', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'E5', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'REST', beats: 1, beatNum: 1, chord: ['C4', 'E4', 'G4'], perc: 'drum', accent: true },
    { note: 'C5', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'C5', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'REST', beats: 1, beatNum: 1, chord: ['C4', 'E4', 'G4'], perc: 'drum', accent: true },
    { note: 'C4', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'C4', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'E4', beats: 1, beatNum: 1, chord: ['G3', 'B3', 'D4'], perc: 'drum', accent: true },
    { note: 'G4', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'G4', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'G4', beats: 1, beatNum: 1, chord: ['G3', 'B3', 'D4'], perc: 'drum', accent: true },
    { note: 'F5', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'F5', beats: 1, beatNum: 3, perc: 'woodblock' },

    { note: 'REST', beats: 1, beatNum: 1, chord: ['G3', 'B3', 'D4'], perc: 'drum', accent: true },
    { note: 'D5', beats: 1, beatNum: 2, perc: 'woodblock' },
    { note: 'D5', beats: 1, beatNum: 3, perc: 'woodblock' }
  ],

  latinNotes: [
    { note: 'C4', latin: 'C', vi: 'Đô',  freq: '261.6 Hz' },
    { note: 'D4', latin: 'D', vi: 'Rê',  freq: '293.7 Hz' },
    { note: 'E4', latin: 'E', vi: 'Mi',  freq: '329.6 Hz' },
    { note: 'F4', latin: 'F', vi: 'Pha', freq: '349.2 Hz' },
    { note: 'G4', latin: 'G', vi: 'Son', freq: '392.0 Hz' },
    { note: 'A4', latin: 'A', vi: 'La',  freq: '440.0 Hz' },
    { note: 'B4', latin: 'B', vi: 'Si',  freq: '493.9 Hz' }
  ],

  recorderNotes: {
    B4: {
      note: 'B4', latin: 'B', vi: 'Si',
      holes: { thumb: true, h1: true, h2: false, h3: false },
      guide: 'Tay trái bịt lỗ 0 (ngón cái phía sau) và lỗ 1 (ngón trỏ). Thổi luồng hơi nhẹ, đều ("tu – tu").'
    },
    A4: {
      note: 'A4', latin: 'A', vi: 'La',
      holes: { thumb: true, h1: true, h2: true, h3: false },
      guide: 'Tay trái bịt lỗ 0 (ngón cái), lỗ 1 (ngón trỏ) và lỗ 2 (ngón giữa). Kiểm tra đầu ngón tay bịt kín lỗ.'
    },
    G4: {
      note: 'G4', latin: 'G', vi: 'Son',
      holes: { thumb: true, h1: true, h2: true, h3: true },
      guide: 'Tay trái bịt kín lỗ 0 và cả 3 lỗ phía trên (1 – trỏ, 2 – giữa, 3 – áp út). Thổi hơi ấm, nhẹ hơn nốt Si.'
    }
  },

  recorderExercise: [
    { note: 'B4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
    { note: 'G4', beats: 2, barAfter: true },
    { note: 'B4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
    { note: 'G4', beats: 2, barAfter: true },
    { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
    { note: 'B4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
    { note: 'G4', beats: 2 }
  ],

  melodicaExercise: [
    { note: 'C4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
    { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
    { note: 'G4', beats: 2, barAfter: true },
    { note: 'G4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
    { note: 'E4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
    { note: 'C4', beats: 2 }
  ],

  quizzes: {
    1: [
      {
        q: 'Bài hát "Con đường học trò" (Chủ đề 1) do nhạc sĩ nào sáng tác?',
        options: ['Nhạc sĩ Trịnh Công Sơn', 'Nhạc sĩ Nguyễn Văn Hiên', 'Nhạc sĩ Văn Ký', 'Nhạc sĩ Phạm Tuyên'],
        answer: 1,
        explain: 'Bài hát Con đường học trò do nhạc sĩ Nguyễn Văn Hiên (sinh năm 1953, quê Bình Định) sáng tác.'
      },
      {
        q: 'Tên gốc "Pianoforte" của đàn Piano có ý nghĩa gì?',
        options: ['Chỉ chơi được âm thanh rất nhỏ', 'Đàn chỉ dùng trong nhà thờ', 'Chơi được cả âm thanh nhẹ (piano) và mạnh (forte)', 'Đàn có đúng 52 phím tất cả'],
        answer: 2,
        explain: 'Nghệ nhân người Ý Bartolomeo Cristofori chế tạo đàn có cơ chế búa gõ giúp người chơi kiểm soát độ mạnh – nhẹ (piano = nhẹ, forte = mạnh).'
      },
      {
        q: 'Khi so sánh tiếng Sáo Recorder và tiếng Đàn Piano cùng vang lên ở nốt La (A4), ta phân biệt được hai nhạc cụ nhờ thuộc tính nào?',
        options: ['Cao độ', 'Trường độ', 'Cường độ', 'Âm sắc'],
        answer: 3,
        explain: 'Âm sắc là màu sắc riêng của âm thanh giúp tai người phân biệt các nhạc cụ hoặc giọng hát khác nhau dù cùng cao độ.'
      },
      {
        q: 'Độ ngân dài hay ngắn của một nốt nhạc (ví dụ nốt trắng dài gấp đôi nốt đen) thể hiện thuộc tính nào?',
        options: ['Trường độ', 'Cao độ', 'Cường độ', 'Âm sắc'],
        answer: 0,
        explain: 'Trường độ biểu thị độ dài – ngắn của âm thanh, được kí hiệu bằng các hình nốt (tròn, trắng, đen, móc đơn...).'
      },
      {
        q: 'Trong nhịp 2/4, mỗi ô nhịp có bao nhiêu phách và tính chất các phách ra sao?',
        options: ['4 phách: mạnh – nhẹ – mạnh vừa – nhẹ', '3 phách: mạnh – nhẹ – nhẹ', '2 phách: phách 1 mạnh, phách 2 nhẹ', '2 phách đều mạnh như nhau'],
        answer: 2,
        explain: 'Nhịp 2/4 gồm 2 phách trong mỗi ô nhịp, giá trị mỗi phách bằng 1 nốt đen; phách 1 mạnh (đánh xuống), phách 2 nhẹ (đánh lên).'
      }
    ],
    2: [
      {
        q: 'Tác giả bài hát "Đời sống không già vì có chúng em" (Chủ đề 2) là ai?',
        options: ['Nhạc sĩ Trịnh Công Sơn', 'Nhạc sĩ Nguyễn Văn Hiên', 'Nhạc sĩ Johann Strauss II', 'Nhạc sĩ Hoàng Việt'],
        answer: 0,
        explain: 'Ca khúc "Đời sống không già vì có chúng em" do nhạc sĩ Trịnh Công Sơn sáng tác với giai điệu vừa phải, vui tươi.'
      },
      {
        q: 'Tác phẩm "The Blue Danube" (Dòng sông Đa-nuýp xanh) của Johann Strauss II thuộc thể loại vũ khúc nào và viết ở nhịp gì?',
        options: ['Hành khúc – Nhịp 2/4', 'Vũ khúc Valse – Nhịp 3/4', 'Giao hưởng – Nhịp 4/4', 'Dân ca – Nhịp 6/8'],
        answer: 1,
        explain: 'The Blue Danube là bản Valse nổi tiếng nhất mọi thời đại của "Vua nhạc Valse" Johann Strauss II, mang nhịp 3/4 uyển chuyển (mạnh – nhẹ – nhẹ).'
      },
      {
        q: 'Theo hệ thống chữ cái Latin quốc tế, các nốt Đô – Mi – Son – La được kí hiệu lần lượt là gì?',
        options: ['A – C – E – F', 'C – E – G – A', 'D – F – A – B', 'C – D – E – G'],
        answer: 1,
        explain: 'Quy đổi chuẩn: C = Đô, D = Rê, E = Mi, F = Pha, G = Son, A = La, B = Si.'
      },
      {
        q: 'Khi thổi nốt Son (G) trên sáo Recorder (Chủ đề 2), tay trái cần bịt những lỗ nào?',
        options: ['Chỉ bịt lỗ 0 và lỗ 1', 'Bịt lỗ 0, lỗ 1 và lỗ 2', 'Bịt lỗ 0 và cả 3 lỗ 1, 2, 3', 'Mở tất cả các lỗ'],
        answer: 2,
        explain: 'Trên sáo Recorder: nốt Si (B) bịt 0+1; nốt La (A) bịt 0+1+2; nốt Son (G) bịt 0+1+2+3.'
      },
      {
        q: 'Khi tập 5 nốt Đô – Rê – Mi – Pha – Son trên kèn phím bằng tay phải, ngón số 3 (ngón giữa) và ngón số 5 (ngón út) bấm vào nốt nào?',
        options: ['Rê và Pha', 'Mi và Son', 'Đô và Mi', 'Pha và La'],
        answer: 1,
        explain: 'Thế bấm 5 ngón chuẩn tay phải trên kèn phím: 1 = Đô (C), 2 = Rê (D), 3 = Mi (E), 4 = Pha (F), 5 = Son (G).'
      }
    ]
  }
};

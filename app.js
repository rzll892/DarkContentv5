(() => {
  'use strict';

  const STORAGE_KEY = 'riz_studio_liquid_v10';

  const DURATION_OPTIONS = [
    { value: 5, label: '5 Detik · Hook Cepat' },
    { value: 10, label: '10 Detik · Standar TikTok/Reels' },
    { value: 15, label: '15 Detik · Cerita Menengah' },
    { value: 20, label: '20 Detik · Monolog Panjang' },
    { value: 30, label: '30 Detik · Narasi Mendalam' }
  ];

  const ENGINES = [
    {
      id: 'customImageScribble',
      name: 'Gambar Sendiri (Pensil)',
      desc: 'Ubah foto/ilustrasi menjadi arsir pensil tajam & terbaca'
    },
    {
      id: 'hollowScribble',
      name: 'Hollow House Scribble',
      desc: 'Siluet menunduk dengan rumah hampa & tetesan hitam'
    },
    {
      id: 'shatteredFacade',
      name: 'Shattered Facade',
      desc: 'Wajah profil arsir retak dengan serpihan kaca melayang'
    },
    {
      id: 'heavyBurden',
      name: 'Heavy Burden',
      desc: 'Sosok tertunduk menahan gulungan beban berat di pundak'
    },
    {
      id: 'dissolvingEcho',
      name: 'Dissolving Echo',
      desc: 'Siluet kepala menunduk dengan gema bayangan memudar'
    },
    {
      id: 'pencilSketch',
      name: 'Broken Silhouette',
      desc: 'Sketsa figur minimalis dengan retakan batin di dada'
    },
    {
      id: 'fractures',
      name: 'Kintsugi Fractures',
      desc: 'Pecahan kaca gelap dengan garis retakan halus'
    },
    {
      id: 'threads',
      name: 'Unraveling Threads',
      desc: 'Benang tinta yang terurai perlahan di kegelapan'
    },
    {
      id: 'ripples',
      name: 'Lonely Rain Ripples',
      desc: 'Riak air hujan tenang di atas genangan gelap'
    },
    {
      id: 'bokeh',
      name: 'City Night Bokeh',
      desc: 'Lampu kota buram dengan rintik hujan lembut'
    },
    {
      id: 'aurora',
      name: 'Aurora Liquid Mesh',
      desc: 'Gelombang cahaya lembut melayang halus'
    },
    {
      id: 'starfield',
      name: 'Night Sky & Meteors',
      desc: 'Langit malam bertabur bintang & bintang jatuh'
    },
    {
      id: 'waves',
      name: 'Audio Horizon Waves',
      desc: 'Gelombang frekuensi yang bergerak mengikuti suara'
    },
    {
      id: 'embers',
      name: 'Floating Warm Embers',
      desc: 'Partikel cahaya hangat melayang pelan ke atas'
    }
  ];

  const THEMES = [
    {
      id: 'noir',
      name: 'Hitam Pekat',
      isLight: false,
      bgTop: '#06070a',
      bgMid: '#0d0f14',
      bgBottom: '#030406',
      glow: 'rgba(226, 232, 240, 0.25)',
      secondaryGlow: 'rgba(148, 163, 184, 0.14)',
      accent: '#e2e8f0',
      inkPrimary: '#f8fafc',
      inkSecondary: 'rgba(226, 232, 240, 0.56)'
    },
    {
      id: 'paperWhite',
      name: 'Kertas Putih',
      isLight: true,
      bgTop: '#fbfaf7',
      bgMid: '#f5f3ee',
      bgBottom: '#eeebe3',
      glow: 'rgba(24, 24, 27, 0.12)',
      secondaryGlow: 'rgba(63, 63, 70, 0.08)',
      accent: '#18181b',
      inkPrimary: '#111114',
      inkSecondary: 'rgba(39, 39, 42, 0.62)'
    },
    {
      id: 'midnight',
      name: 'Midnight Rain',
      isLight: false,
      bgTop: '#070b14',
      bgMid: '#0f172a',
      bgBottom: '#04060b',
      glow: 'rgba(56, 189, 248, 0.42)',
      secondaryGlow: 'rgba(99, 102, 241, 0.28)',
      accent: '#7dd3fc',
      inkPrimary: '#f8fafc',
      inkSecondary: 'rgba(203, 213, 225, 0.54)'
    },
    {
      id: 'amber',
      name: 'Warm Dusk',
      isLight: false,
      bgTop: '#140c08',
      bgMid: '#27150c',
      bgBottom: '#080504',
      glow: 'rgba(251, 146, 60, 0.45)',
      secondaryGlow: 'rgba(245, 158, 11, 0.26)',
      accent: '#fdba74',
      inkPrimary: '#fff7ed',
      inkSecondary: 'rgba(254, 215, 170, 0.54)'
    },
    {
      id: 'emerald',
      name: 'Quiet Forest',
      isLight: false,
      bgTop: '#05110e',
      bgMid: '#0b221c',
      bgBottom: '#030806',
      glow: 'rgba(52, 211, 153, 0.38)',
      secondaryGlow: 'rgba(16, 185, 129, 0.22)',
      accent: '#6ee7b7',
      inkPrimary: '#ecfdf5',
      inkSecondary: 'rgba(167, 243, 208, 0.54)'
    },
    {
      id: 'rose',
      name: 'Velvet Rose',
      isLight: false,
      bgTop: '#14070d',
      bgMid: '#260d18',
      bgBottom: '#080306',
      glow: 'rgba(244, 114, 182, 0.40)',
      secondaryGlow: 'rgba(192, 132, 252, 0.24)',
      accent: '#f9a8d4',
      inkPrimary: '#fdf2f8',
      inkSecondary: 'rgba(251, 207, 232, 0.54)'
    }
  ];

  const CONTENT_TOPICS = [
    {
      id: 'healing',
      label: 'Healing & Ketenangan Batin',
      hooks: [
        'Terkadang yang kamu butuhkan bukan jawaban, tapi *ruang* untuk bernapas.',
        'Tidak apa-apa berjalan *pelan*, asal kamu tidak berhenti melangkah.',
        'Jangan memaksa diri terlihat *baik-baik saja* saat hatimu sedang penuh.'
      ],
      caption:
        'Ambil jeda sejenak hari ini. Kamu sudah bertahan sejauh ini, dan itu sudah lebih dari cukup.\n\n#healing #selfreminder #ketenangan #quotesindonesia #fyp'
    },
    {
      id: 'hollow',
      label: 'Lelah Mental & Kehampaan',
      hooks: [
        'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
        'Yang paling melelahkan bukan pekerjaannya, tapi *pura-pura* tidak merasakan apa-apa.',
        'Ada fase di mana kita hanya butuh *diam*, bukan karena marah, tapi karena terlalu lelah.'
      ],
      caption:
        'Tidak semua luka mengeluarkan darah, beberapa hanya membuat kita kehilangan kata-kata.\n\n#mentalhealth #overthinking #lelah #quotesgalau #fyp'
    },
    {
      id: 'midnight',
      label: 'Overthinking Tengah Malam',
      hooks: [
        'Malam selalu punya cara untuk mengingatkan hal-hal yang *sengaja* kita lupakan siang hari.',
        'Matanya terpejam, tapi *pikirannya* masih berlari ke mana-mana.',
        'Tenangkan pikiranmu. Tidak semua hal harus *selesai* malam ini juga.'
      ],
      caption:
        'Tarik napas dalam-dalam, lepaskan pelan. Besok adalah halaman baru.\n\n#overthinking #midnightthoughts #insomnia #selfcare #fyp'
    },
    {
      id: 'stoic',
      label: 'Fokus Diri & Kedewasaan',
      hooks: [
        'Dewasa adalah saat kamu memilih *tenang* daripada membalas semua hal.',
        'Fokuslah membangun *dirimu*, biarkan hasil yang berbicara nanti.',
        'Tidak semua orang harus *mengerti* jalan yang sedang kamu tempuh.'
      ],
      caption:
        'Kurangi mengeluh, perbanyak bertumbuh dalam diam.\n\n#mindset #pengembangandiri #motivasi #stoicindonesia #fyp'
    },
    {
      id: 'cinta',
      label: 'Rindu & Melepaskan',
      hooks: [
        'Mencintai dengan *dewasa* berarti siap melepaskan jika itu membuatnya bahagia.',
        'Kita hanya dua orang yang pernah *dekat*, lalu kembali menjadi asing.',
        'Terima kasih pernah menjadi *rumah*, meski akhirnya hanya tempat singgah.'
      ],
      caption:
        'Beberapa pertemuan memang hanya ditakdirkan untuk memberi pelajaran, bukan untuk menetap.\n\n#quotescinta #melepaskan #patahhati #sajakrindu #fyp'
    }
  ];

  const PRESETS = [
    {
      name: 'Sketsa Kertas Putih',
      desc: 'Goresan pensil tajam di atas kertas putih bersih',
      config: {
        engine: 'hollowScribble',
        theme: 'paperWhite',
        fontFamily: 'sans',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 22,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 6,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'SILENT THOUGHTS',
        mainQuote: 'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
        subQuote: '— catatan yang tak terucap'
      }
    },
    {
      name: 'Hollow House Noir',
      desc: 'Siluet menunduk & rumah hampa di latar hitam',
      config: {
        engine: 'hollowScribble',
        theme: 'noir',
        fontFamily: 'sans',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 22,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 18,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'SILENT THOUGHTS',
        mainQuote: 'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
        subQuote: '— catatan yang tak terucap'
      }
    },
    {
      name: 'Heavy Burden',
      desc: 'Sosok tertunduk menahan gulungan beban pikiran',
      config: {
        engine: 'heavyBurden',
        theme: 'amber',
        fontFamily: 'sans',
        textAnim: 'fadeLine',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 23,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 22,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'UNSPOKEN WEIGHT',
        mainQuote: 'Yang paling melelahkan bukan pekerjaannya, tapi *pura-pura* tidak merasakan apa-apa.',
        subQuote: '— ruang jeda'
      }
    },
    {
      name: 'Shattered Facade',
      desc: 'Wajah profil retak & serpihan kaca jatuh',
      config: {
        engine: 'shatteredFacade',
        theme: 'midnight',
        fontFamily: 'sans',
        textAnim: 'spotlight',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 23,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.34,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 22,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'FRAGILE MIND',
        mainQuote: 'Ada fase di mana kita hanya butuh *diam*, bukan karena marah, tapi karena terlalu lelah.',
        subQuote: '— midnight journal'
      }
    },
    {
      name: 'Midnight Rain',
      desc: 'Lampu kota buram & hujan tenang',
      config: {
        engine: 'bokeh',
        theme: 'midnight',
        fontFamily: 'sans',
        textAnim: 'fadeLine',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 46,
        marginX: 12,
        fontSize: 34,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 16,
        overlayDim: 32,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'MIDNIGHT REFLECTION',
        mainQuote: 'Terkadang yang kamu butuhkan bukan jawaban, tapi *ruang* untuk bernapas.',
        subQuote: '— catatan tengah malam'
      }
    }
  ];

  const DEFAULT_STATE = {
    aspectRatio: '9:16',
    loopDuration: 15,
    motionSpeed: 1.0,
    engine: 'hollowScribble',
    theme: 'paperWhite',
    overlayDim: 8,
    enableAudio: false,
    audioVolume: 45,
    scribbleDensity: 75,
    scribbleThreshold: 68,
    scribbleInvert: false,
    topicId: 'hollow',
    topKicker: 'SILENT THOUGHTS',
    mainQuote: 'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
    subQuote: '— catatan yang tak terucap',
    fontFamily: 'sans',
    textAnim: 'blurFocus',
    textAlign: 'center',
    textPosX: 0,
    textPosY: 22,
    marginX: 12,
    fontSize: 32,
    lineHeight: 1.32,
    letterSpacing: 0.2,
    blockGap: 14,
    watermarkText: '@riz.studio',
    showText: true,
    showDivider: true,
    showGlassCard: false,
    showGrain: true,
    loopFadeOut: true,
    showSafeZone: false
  };

  let state = loadState();

  const canvas = document.getElementById('studioCanvas');
  const ctx = canvas.getContext('2d');
  const canvasFrame = document.getElementById('canvasFrame');
  const safeZoneOverlay = document.getElementById('safeZoneOverlay');
  const snapGuideX = document.getElementById('snapGuideX');
  const previewMeta = document.getElementById('previewMeta');
  const recordStatus = document.getElementById('recordStatus');
  const recordProgress = document.getElementById('recordProgress');
  const recordLabel = document.getElementById('recordLabel');

  function onEl(id, event, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, handler);
    return el;
  }

  function setVal(id, prop, val) {
    const el = document.getElementById(id);
    if (el) el[prop] = val;
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // =========================================================================
  // MESIN KONVERSI RASTER -> ARSIRAN PENSIL BERKUALITAS TINGGI (TERSTRUKTUR)
  // =========================================================================
  function convertCanvasToPencilStrokes(sourceCanvas, options = {}) {
    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    const sctx = sourceCanvas.getContext('2d');
    const imgData = sctx.getImageData(0, 0, sw, sh).data;

    const luma = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) {
      const r = imgData[i * 4];
      const g = imgData[i * 4 + 1];
      const b = imgData[i * 4 + 2];
      const a = imgData[i * 4 + 3] / 255;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      luma[i] = lum * a + (1 - a);
    }

    const density = options.density ?? 0.75;
    const threshold = options.threshold ?? 0.68;
    const invert = Boolean(options.invert);
    const maxStrokes = options.maxStrokes ?? 950;
    const rand = mulberry32(options.seed ?? 202611);

    const getDarkness = (x, y) => {
      const ix = Math.min(sw - 1, Math.max(0, Math.floor(x)));
      const iy = Math.min(sh - 1, Math.max(0, Math.floor(y)));
      const v = luma[iy * sw + ix];
      return invert ? v : 1 - v;
    };

    const getSobel = (x, y) => {
      const ix = Math.min(sw - 2, Math.max(1, Math.floor(x)));
      const iy = Math.min(sh - 2, Math.max(1, Math.floor(y)));
      const tl = luma[(iy - 1) * sw + (ix - 1)];
      const tc = luma[(iy - 1) * sw + ix];
      const tr = luma[(iy - 1) * sw + (ix + 1)];
      const ml = luma[iy * sw + (ix - 1)];
      const mr = luma[iy * sw + (ix + 1)];
      const bl = luma[(iy + 1) * sw + (ix - 1)];
      const bc = luma[(iy + 1) * sw + ix];
      const br = luma[(iy + 1) * sw + (ix + 1)];

      const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      return {
        mag: Math.min(1, Math.hypot(gx, gy) * 0.65),
        dir: Math.atan2(gy, gx) + Math.PI / 2
      };
    };

    const contourStrokes = [];
    const hatchStrokes = [];
    const crossStrokes = [];

    const edgeStep = Math.max(2, Math.round(3.6 - density * 1.4));
    for (let gy = 2; gy < sh - 2; gy += edgeStep) {
      for (let gx = 2; gx < sw - 2; gx += edgeStep) {
        const sob = getSobel(gx, gy);
        const dark = getDarkness(gx, gy);
        if (sob.mag < 0.16 && dark < 0.25) continue;
        if (sob.mag < 0.14) continue;

        const pts = [];
        let cx = gx;
        let cy = gy;
        let angle = sob.dir;
        const steps = 18;
        const stepLen = 1.35;

        for (let s = 0; s < steps; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nextSob = getSobel(cx, cy);
          if (nextSob.mag < 0.11) break;

          let targetAngle = nextSob.dir;
          const diff = Math.atan2(Math.sin(targetAngle - angle), Math.cos(targetAngle - angle));
          if (Math.abs(diff) > Math.PI / 2) {
            targetAngle += Math.PI;
          }
          angle = angle * 0.45 + targetAngle * 0.55 + (rand() - 0.5) * 0.15;
          cx += Math.cos(angle) * stepLen;
          cy += Math.sin(angle) * stepLen;
          if (cx < 1 || cx >= sw - 1 || cy < 1 || cy >= sh - 1) break;
        }

        if (pts.length >= 4) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          contourStrokes.push({ pts, layer: 'outline', avgY });
        }
      }
    }

    const shadeStep = Math.max(2, Math.round(4.4 - density * 2.1));
    const minDarkThreshold = Math.max(0.14, 0.72 - threshold * 0.68);

    for (let gy = 2; gy < sh - 2; gy += shadeStep) {
      for (let gx = 2; gx < sw - 2; gx += shadeStep) {
        const sx = gx + (rand() - 0.5) * shadeStep * 0.7;
        const sy = gy + (rand() - 0.5) * shadeStep * 0.7;
        const dark = getDarkness(sx, sy);
        if (dark < minDarkThreshold) continue;

        const pts = [];
        let cx = sx;
        let cy = sy;
        const baseAngle = -0.78 + (rand() - 0.5) * 0.16;
        const maxLen = Math.round(7 + dark * 13);

        for (let s = 0; s < maxLen; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nx = cx + Math.cos(baseAngle) * 1.45;
          const ny = cy + Math.sin(baseAngle) * 1.45;
          if (nx < 1 || nx >= sw - 1 || ny < 1 || ny >= sh - 1) break;
          if (getDarkness(nx, ny) < minDarkThreshold * 0.85) break;
          cx = nx;
          cy = ny;
        }

        if (pts.length >= 3) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          hatchStrokes.push({ pts, layer: 'hatch', avgY });
        }
      }
    }

    const deepThreshold = Math.max(0.45, minDarkThreshold + 0.24);
    for (let gy = 3; gy < sh - 3; gy += shadeStep + 1) {
      for (let gx = 3; gx < sw - 3; gx += shadeStep + 1) {
        const sx = gx + (rand() - 0.5) * 1.5;
        const sy = gy + (rand() - 0.5) * 1.5;
        const dark = getDarkness(sx, sy);
        if (dark < deepThreshold) continue;

        const pts = [];
        let cx = sx;
        let cy = sy;
        const crossAngle = 0.78 + (rand() - 0.5) * 0.16;
        const maxLen = Math.round(6 + dark * 10);

        for (let s = 0; s < maxLen; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nx = cx + Math.cos(crossAngle) * 1.45;
          const ny = cy + Math.sin(crossAngle) * 1.45;
          if (nx < 1 || nx >= sw - 1 || ny < 1 || ny >= sh - 1) break;
          if (getDarkness(nx, ny) < deepThreshold * 0.88) break;
          cx = nx;
          cy = ny;
        }

        if (pts.length >= 3) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          crossStrokes.push({ pts, layer: 'deep', avgY });
        }
      }
    }

    contourStrokes.sort((a, b) => a.avgY - b.avgY);
    hatchStrokes.sort((a, b) => a.avgY - b.avgY);
    crossStrokes.sort((a, b) => a.avgY - b.avgY);

    const cLimit = Math.round(maxStrokes * 0.42);
    const hLimit = Math.round(maxStrokes * 0.36);
    const dLimit = Math.round(maxStrokes * 0.22);

    const selectedContours = contourStrokes.slice(0, cLimit);
    const selectedHatches = hatchStrokes.slice(0, hLimit);
    const selectedCross = crossStrokes.slice(0, dLimit);

    return {
      strokes: [...selectedContours, ...selectedHatches, ...selectedCross],
      aspect: sw / sh
    };
  }

  // =========================================================================
  // GENERATOR 5 TEMPLATE ILUSTRASI FIGUR BERBEDA
  // =========================================================================
  function buildBuiltinTemplateSketch(templateId) {
    const w = 220;
    const h = 240;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const c = off.getContext('2d');

    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, h);

    if (templateId === 'hollowScribble') {
      const bodyGrad = c.createLinearGradient(0, 105, 0, 235);
      bodyGrad.addColorStop(0, '#18181b');
      bodyGrad.addColorStop(1, '#52525b');
      c.fillStyle = bodyGrad;
      c.beginPath();
      c.moveTo(32, 236);
      c.bezierCurveTo(34, 155, 58, 128, 92, 120);
      c.lineTo(128, 120);
      c.bezierCurveTo(162, 128, 186, 155, 188, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(68, 175);
      c.quadraticCurveTo(64, 205, 66, 236);
      c.moveTo(152, 175);
      c.quadraticCurveTo(156, 205, 154, 236);
      c.stroke();

      c.fillStyle = '#09090b';
      c.beginPath();
      c.ellipse(110, 74, 34, 42, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(92, 68);
      c.lineTo(110, 50);
      c.lineTo(128, 68);
      c.lineTo(124, 68);
      c.lineTo(124, 88);
      c.lineTo(96, 88);
      c.lineTo(96, 68);
      c.closePath();
      c.fill();

      c.strokeStyle = '#09090b';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(89, 70);
      c.lineTo(110, 48);
      c.lineTo(131, 70);
      c.moveTo(104, 88);
      c.lineTo(104, 134);
      c.moveTo(114, 88);
      c.lineTo(114, 146);
      c.stroke();
    } else if (templateId === 'shatteredFacade') {
      const shade = c.createLinearGradient(60, 30, 175, 220);
      shade.addColorStop(0, '#09090b');
      shade.addColorStop(0.55, '#3f3f46');
      shade.addColorStop(1, '#71717a');
      c.fillStyle = shade;

      c.beginPath();
      c.moveTo(45, 236);
      c.bezierCurveTo(48, 170, 65, 142, 84, 126);
      c.bezierCurveTo(64, 106, 60, 62, 86, 40);
      c.bezierCurveTo(108, 22, 138, 32, 146, 56);
      c.lineTo(148, 70);
      c.lineTo(162, 86);
      c.lineTo(149, 91);
      c.lineTo(154, 99);
      c.lineTo(149, 105);
      c.lineTo(151, 114);
      c.bezierCurveTo(146, 122, 132, 124, 122, 121);
      c.bezierCurveTo(124, 142, 154, 154, 172, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(112, 30);
      c.lineTo(118, 64);
      c.lineTo(104, 88);
      c.lineTo(116, 116);
      c.lineTo(102, 152);
      c.lineTo(115, 198);
      c.moveTo(118, 64);
      c.lineTo(142, 74);
      c.moveTo(104, 88);
      c.lineTo(74, 98);
      c.stroke();
    } else if (templateId === 'heavyBurden') {
      c.fillStyle = '#18181b';
      c.beginPath();
      c.arc(86, 64, 26, 0, Math.PI * 2);
      c.arc(112, 56, 30, 0, Math.PI * 2);
      c.arc(136, 68, 24, 0, Math.PI * 2);
      c.arc(98, 76, 24, 0, Math.PI * 2);
      c.fill();

      const bodyGrad = c.createLinearGradient(50, 95, 170, 220);
      bodyGrad.addColorStop(0, '#27272a');
      bodyGrad.addColorStop(1, '#52525b');
      c.fillStyle = bodyGrad;
      c.beginPath();
      c.moveTo(52, 215);
      c.bezierCurveTo(44, 165, 64, 118, 102, 114);
      c.arc(124, 122, 20, -Math.PI * 0.8, Math.PI * 0.4);
      c.bezierCurveTo(156, 128, 174, 164, 164, 215);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(92, 146);
      c.quadraticCurveTo(118, 172, 152, 168);
      c.stroke();

      c.strokeStyle = '#18181b';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(36, 216);
      c.lineTo(184, 216);
      c.stroke();
    } else if (templateId === 'dissolvingEcho') {
      c.fillStyle = '#a1a1aa';
      c.beginPath();
      c.ellipse(92, 68, 22, 26, -0.1, 0, Math.PI * 2);
      c.moveTo(64, 236);
      c.bezierCurveTo(68, 152, 76, 108, 96, 104);
      c.lineTo(114, 104);
      c.lineTo(106, 236);
      c.fill();

      const mainGrad = c.createLinearGradient(85, 45, 145, 235);
      mainGrad.addColorStop(0, '#09090b');
      mainGrad.addColorStop(1, '#3f3f46');
      c.fillStyle = mainGrad;
      c.beginPath();
      c.ellipse(122, 66, 23, 27, 0.12, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(86, 236);
      c.bezierCurveTo(92, 150, 102, 104, 122, 100);
      c.bezierCurveTo(142, 102, 152, 148, 148, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      for (let y = 55; y <= 210; y += 16) {
        c.beginPath();
        c.moveTo(42, y);
        c.lineTo(96 + (y % 20), y - 4);
        c.stroke();
      }
    } else {
      const grad = c.createLinearGradient(0, 35, 0, 235);
      grad.addColorStop(0, '#18181b');
      grad.addColorStop(1, '#52525b');
      c.fillStyle = grad;

      c.beginPath();
      c.ellipse(112, 68, 30, 38, -0.08, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(36, 236);
      c.bezierCurveTo(40, 152, 66, 124, 110, 122);
      c.bezierCurveTo(154, 124, 180, 152, 184, 236);
      c.closePath();
      c.fill();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(110, 198);
      c.bezierCurveTo(84, 178, 84, 150, 100, 150);
      c.bezierCurveTo(106, 150, 110, 156, 110, 160);
      c.bezierCurveTo(110, 156, 114, 150, 120, 150);
      c.bezierCurveTo(136, 150, 136, 178, 110, 198);
      c.fill();

      c.strokeStyle = '#09090b';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(110, 158);
      c.lineTo(106, 170);
      c.lineTo(114, 182);
      c.lineTo(109, 198);
      c.stroke();
    }

    return convertCanvasToPencilStrokes(off, {
      density: 0.82,
      threshold: 0.72,
      invert: false,
      maxStrokes: 880,
      seed: templateId.length * 911
    });
  }

  const BUILTIN_SKETCH_CACHE = {
    hollowScribble: buildBuiltinTemplateSketch('hollowScribble'),
    shatteredFacade: buildBuiltinTemplateSketch('shatteredFacade'),
    heavyBurden: buildBuiltinTemplateSketch('heavyBurden'),
    dissolvingEcho: buildBuiltinTemplateSketch('dissolvingEcho'),
    pencilSketch: buildBuiltinTemplateSketch('pencilSketch')
  };

  // =========================================================================
  // KONVERSI GAMBAR UNGGAHAN PENGGUNA
  // =========================================================================
  let uploadedImageEl = null;
  let customScribbleData = null;

  function processImageToScribble(img) {
    if (!img) return;
    const sampleSize = 210;
    const off = document.createElement('canvas');
    const aspect = img.width / img.height;
    let sw = sampleSize;
    let sh = sampleSize;
    if (aspect > 1) {
      sh = Math.max(60, Math.round(sampleSize / aspect));
    } else {
      sw = Math.max(60, Math.round(sampleSize * aspect));
    }
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, sw, sh);

    const density = Number(state.scribbleDensity) / 100;
    const threshold = Number(state.scribbleThreshold) / 100;

    customScribbleData = convertCanvasToPencilStrokes(off, {
      density,
      threshold,
      invert: Boolean(state.scribbleInvert),
      maxStrokes: Math.round(520 + density * 580),
      seed: 202611
    });
  }

  // =========================================================================
  // DESAIN PENSIL SATU GARIS (SINGLE-STROKE LINE PENCIL)
  // =========================================================================
  function drawSketchLinePencil(tipX, tipY, theme, alpha, lwScale) {
    if (tipX === null || tipY === null) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(tipX, tipY);
    ctx.rotate(-0.68);

    const s = lwScale * 0.56;
    const lineColor = theme.isLight ? '#18181b' : '#f8fafc';

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.6 * lwScale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(34 * s, -7.2 * s);
    ctx.lineTo(154 * s, -7.2 * s);
    ctx.arc(154 * s, 0, 7.2 * s, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(34 * s, 7.2 * s);
    ctx.closePath();

    ctx.moveTo(13 * s, -2.7 * s);
    ctx.lineTo(13 * s, 2.7 * s);

    ctx.moveTo(34 * s, 0);
    ctx.lineTo(142 * s, 0);

    ctx.moveTo(142 * s, -7.2 * s);
    ctx.lineTo(142 * s, 7.2 * s);

    ctx.moveTo(148 * s, -7.2 * s);
    ctx.lineTo(148 * s, 7.2 * s);

    ctx.stroke();
    ctx.restore();
  }

  // RENDERER SKETSA PENSIL TERPADU (ANIMASI PENUH SAMPAI AKHIR DURASI)
  function renderPencilSketchData(sketchData, cx, cy, drawW, drawH, theme, phase, normT, lwScale, isCustomImage = false) {
    const strokes = sketchData.strokes;
    const total = strokes.length;
    if (total === 0) return;

    // Menggambar bertahap hingga 92% dari total durasi video (tidak berhenti di detik 7)
    const revealP = Math.min(1, normT / 0.92);
    const loopFade = state.loopFadeOut && normT > 0.93 ? Math.max(0.2, 1 - (normT - 0.93) / 0.07) : 1;

    const exactStrokeIdx = revealP * total;
    const visibleStrokes = Math.min(total, Math.ceil(exactStrokeIdx));

    let activeTipX = null;
    let activeTipY = null;

    const colOutline = theme.isLight ? 'rgba(12, 12, 15, 0.88)' : 'rgba(248, 250, 252, 0.86)';
    const colHatch = theme.isLight ? 'rgba(24, 24, 28, 0.56)' : 'rgba(226, 232, 240, 0.50)';
    const colDeep = theme.isLight ? 'rgba(10, 10, 12, 0.78)' : 'rgba(248, 250, 252, 0.74)';

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const breathY = Math.sin(phase) * 0.008 * drawH;

    for (let s = 0; s < visibleStrokes; s++) {
      const st = strokes[s];
      const pts = st.pts;
      const isLastDrawing = s === visibleStrokes - 1 && revealP < 0.998;
      const subProgress = isLastDrawing ? exactStrokeIdx - Math.floor(exactStrokeIdx) : 1;
      const ptCount = Math.max(2, Math.ceil(pts.length * subProgress));

      if (st.layer === 'outline') {
        ctx.strokeStyle = colOutline;
        ctx.lineWidth = (isCustomImage ? 1.85 : 1.95) * lwScale;
        ctx.globalAlpha = loopFade;
      } else if (st.layer === 'deep') {
        ctx.strokeStyle = colDeep;
        ctx.lineWidth = (isCustomImage ? 1.65 : 1.75) * lwScale;
        ctx.globalAlpha = loopFade;
      } else {
        ctx.strokeStyle = colHatch;
        ctx.lineWidth = (isCustomImage ? 1.35 : 1.45) * lwScale;
        ctx.globalAlpha = loopFade;
      }

      ctx.beginPath();
      for (let i = 0; i < ptCount; i++) {
        const px = cx + pts[i][0] * (drawW * 0.5);
        const py = cy + pts[i][1] * (drawH * 0.5) + breathY;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);

        if (isLastDrawing && i === ptCount - 1) {
          activeTipX = px;
          activeTipY = py;
        }
      }
      ctx.stroke();
    }

    if (revealP < 0.998) {
      drawSketchLinePencil(activeTipX, activeTipY, theme, 0.95 * loopFade, lwScale);
    }

    ctx.restore();
  }

  function renderCustomImageScribble(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.60;
    const lwScale = w / 1080;

    if (!customScribbleData || customScribbleData.strokes.length === 0) {
      ctx.save();
      ctx.fillStyle = theme.inkSecondary;
      ctx.font = getFontString(500, Math.round(28 * lwScale));
      ctx.textAlign = 'center';
      ctx.fillText('Unggah gambar di panel kiri untuk memulai sketsa pensil', cx, cy);
      ctx.restore();
      return;
    }

    const boxSize = Math.min(w * 0.86, h * 0.58);
    const drawW = customScribbleData.aspect >= 1 ? boxSize : boxSize * customScribbleData.aspect;
    const drawH = customScribbleData.aspect >= 1 ? boxSize / customScribbleData.aspect : boxSize;

    renderPencilSketchData(customScribbleData, cx, cy, drawW, drawH, theme, phase, normT, lwScale, true);
  }

  // PARTICLE POOLS
  const pencilDustSeeds = Array.from({ length: 24 }, (_, i) => ({
    x: (((i * 47) % 100) / 100 - 0.5) * 0.60,
    y: (((i * 83) % 100) / 100 - 0.5) * 0.60,
    size: 1.2 + (i % 3) * 0.7,
    driftX: 0.03 + (i % 5) * 0.015,
    driftY: -0.04 - (i % 4) * 0.018,
    phase: (i * 1.13) % (Math.PI * 2)
  }));

  const shatterShardSeeds = Array.from({ length: 10 }, (_, i) => {
    const rand = mulberry32(550 + i);
    return {
      x: (rand() - 0.5) * 0.28,
      y: -0.18 + rand() * 0.28,
      vx: (rand() - 0.5) * 0.14,
      vy: 0.10 + rand() * 0.20,
      rot: (rand() - 0.5) * 1.2,
      size: 0.022 + rand() * 0.024,
      phase: rand() * Math.PI * 2
    };
  });

  const fractureShards = Array.from({ length: 14 }, (_, i) => {
    const a1 = (i / 14) * Math.PI * 2;
    const a2 = ((i + 0.85) / 14) * Math.PI * 2;
    const rInner = 0.03 + (i % 4) * 0.025;
    const rOuter = 0.24 + (i % 5) * 0.085;
    return {
      a1,
      a2,
      rInner,
      rOuter,
      pushDir: (a1 + a2) * 0.5,
      pushDist: 14 + (i % 5) * 9,
      phase: (i * 0.85) % (Math.PI * 2),
      highlight: i % 3 === 0
    };
  });

  const rippleSeeds = Array.from({ length: 6 }, (_, i) => ({
    x: 0.22 + ((i * 37) % 56) / 100,
    y: 0.42 + ((i * 53) % 44) / 100,
    offset: i / 6,
    maxR: 150 + (i % 4) * 55
  }));

  const bokehSeeds = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 35 + ((i * 29) % 110),
    speedX: ((i % 2 === 0 ? 1 : -1) * (0.2 + (i % 5) * 0.08)),
    speedY: -0.35 - (i % 6) * 0.1,
    phase: (i * 1.37) % (Math.PI * 2),
    alpha: 0.12 + (i % 5) * 0.05
  }));

  const rainStreakSeeds = Array.from({ length: 26 }, (_, i) => ({
    x: ((i * 53) % 100) / 100,
    y: ((i * 89) % 100) / 100,
    len: 45 + (i % 5) * 28,
    speed: 1.4 + (i % 4) * 0.45,
    alpha: 0.06 + (i % 3) * 0.03
  }));

  const starSeeds = Array.from({ length: 75 }, (_, i) => ({
    x: ((i * 97 + 13) % 1000) / 1000,
    y: ((i * 61 + 29) % 1000) / 1000,
    size: 1.1 + (i % 3) * 0.9,
    twinkleFreq: 1 + (i % 4),
    phase: (i * 0.91) % (Math.PI * 2)
  }));

  const emberSeeds = Array.from({ length: 36 }, (_, i) => ({
    x: ((i * 67 + 11) % 1000) / 1000,
    y: ((i * 43 + 19) % 1000) / 1000,
    size: 2.2 + (i % 5) * 1.4,
    swayAmp: 18 + (i % 4) * 12,
    freq: 1 + (i % 3),
    riseCycles: 1 + (i % 2),
    phase: (i * 1.17) % (Math.PI * 2),
    alpha: 0.25 + (i % 5) * 0.11
  }));

  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256;
  grainCanvas.height = 256;
  const grainCtx = grainCanvas.getContext('2d');
  (function buildGrainPattern() {
    const img = grainCtx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 14;
    }
    grainCtx.putImageData(img, 0, 0);
  })();
  const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

  // WEB AUDIO ENGINE
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let freqData = null;
  let mediaDest = null;
  let audioInitialized = false;

  function initWebAudio() {
    if (audioInitialized) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    mediaDest = audioCtx.createMediaStreamDestination();

    const bufferSize = audioCtx.sampleRate * 3;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const droneGain = audioCtx.createGain();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.value = 110;
    osc2.frequency.value = 164.81;
    droneGain.gain.value = 0.045;

    whiteNoise.connect(filter);
    filter.connect(masterGain);

    osc1.connect(droneGain);
    osc2.connect(droneGain);
    droneGain.connect(masterGain);

    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
    masterGain.connect(mediaDest);

    whiteNoise.start(0);
    osc1.start(0);
    osc2.start(0);
    audioInitialized = true;
  }

  function syncAudioGain() {
    if (!audioInitialized || !masterGain || !audioCtx) return;
    if (audioCtx.state === 'suspended' && state.enableAudio) {
      audioCtx.resume();
    }
    const target = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;
    masterGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.08);
  }

  function getAudioEnergy() {
    if (!audioInitialized || !analyser || !state.enableAudio) return 0;
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    for (let i = 0; i < 24; i++) sum += freqData[i];
    return sum / (24 * 255);
  }

  function normalizeDuration(val) {
    const num = Number(val);
    const allowed = DURATION_OPTIONS.map((o) => o.value);
    if (allowed.includes(num)) return num;
    return 15;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      parsed.loopDuration = normalizeDuration(parsed.loopDuration);
      return parsed;
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function initDurationDropdown() {
    const select = document.getElementById('loopDuration');
    if (!select) return;
    select.innerHTML = DURATION_OPTIONS.map(
      (opt) =>
        `<option value="${opt.value}" ${Number(state.loopDuration) === opt.value ? 'selected' : ''}>${opt.label}</option>`
    ).join('');
  }

  function renderEngineCards() {
    const grid = document.getElementById('engineGrid');
    if (!grid) return;
    grid.innerHTML = ENGINES.map(
      (eng) => `
      <button type="button" class="engine-card ${state.engine === eng.id ? 'active' : ''}" data-engine="${eng.id}">
        <strong>${eng.name}</strong>
        <span>${eng.desc}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.engine-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.engine = btn.dataset.engine;
        saveState();
        renderEngineCards();
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  function syncBgModePills() {
    const activeTheme = getActiveTheme();
    const darkBtn = document.getElementById('btnModeDark');
    const lightBtn = document.getElementById('btnModeLight');
    if (darkBtn) darkBtn.classList.toggle('active', !activeTheme.isLight);
    if (lightBtn) lightBtn.classList.toggle('active', Boolean(activeTheme.isLight));
  }

  function renderThemeChips() {
    const grid = document.getElementById('themeGrid');
    if (!grid) return;
    grid.innerHTML = THEMES.map(
      (th) => `
      <button type="button" class="theme-chip ${state.theme === th.id ? 'active' : ''}" data-theme="${th.id}">
        <span class="theme-swatch" style="background: linear-gradient(135deg, ${th.bgBottom}, ${th.accent});"></span>
        <span>${th.name}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.theme-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.theme;
        saveState();
        renderThemeChips();
        syncBgModePills();
        updateMetaBadge();
      });
    });
    syncBgModePills();
  }

  function renderPresets() {
    const grid = document.getElementById('presetGrid');
    if (!grid) return;
    grid.innerHTML = PRESETS.map(
      (p, idx) => `
      <button type="button" class="preset-card" data-preset="${idx}">
        <strong>${p.name}</strong>
        <small>${p.desc}</small>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.preset-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[Number(btn.dataset.preset)];
        if (!preset) return;
        state = { ...state, ...preset.config };
        state.loopDuration = normalizeDuration(state.loopDuration);
        saveState();
        syncInputsFromState();
        renderEngineCards();
        renderThemeChips();
        updateCanvasDimensions(false);
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  function initTopicGenerator() {
    const select = document.getElementById('topicSelect');
    if (!select) return;
    select.innerHTML = CONTENT_TOPICS.map(
      (t) => `<option value="${t.id}" ${t.id === state.topicId ? 'selected' : ''}>${t.label}</option>`
    ).join('');

    const generatePackage = () => {
      const topic = CONTENT_TOPICS.find((t) => t.id === select.value) || CONTENT_TOPICS[0];
      state.topicId = topic.id;
      saveState();
      const hook = topic.hooks[Math.floor(Math.random() * topic.hooks.length)];
      setVal('generatedHook', 'textContent', hook);
      setVal('generatedCaption', 'value', topic.caption);
    };

    select.addEventListener('change', generatePackage);
    onEl('btnNewCaption', 'click', generatePackage);

    onEl('btnApplyHook', 'click', () => {
      const hookEl = document.getElementById('generatedHook');
      const hookText = hookEl ? hookEl.textContent.trim() : '';
      if (!hookText) return;
      state.mainQuote = hookText;
      setVal('mainQuote', 'value', hookText);
      saveState();
      replayAnimation();
    });

    onEl('btnCopyCaption', 'click', async () => {
      const captionEl = document.getElementById('generatedCaption');
      if (!captionEl) return;
      try {
        await navigator.clipboard.writeText(captionEl.value);
        const btn = document.getElementById('btnCopyCaption');
        if (btn) {
          const old = btn.textContent;
          btn.textContent = 'Tersalin!';
          setTimeout(() => (btn.textContent = old), 1500);
        }
      } catch {
        captionEl.select();
        document.execCommand('copy');
      }
    });

    generatePackage();
  }

  function handleImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        uploadedImageEl = img;
        processImageToScribble(img);
        setVal('uploadFileName', 'textContent', `✅ ${file.name}`);
        const ctrl = document.getElementById('customImageControls');
        if (ctrl) ctrl.classList.remove('hidden');

        state.engine = 'customImageScribble';
        saveState();
        renderEngineCards();
        updateMetaBadge();
        replayAnimation();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function updateCanvasDimensions(isExportMode = false) {
    if (canvasFrame) {
      canvasFrame.classList.remove('ratio-9-16', 'ratio-4-5', 'ratio-1-1');
    }
    const baseW = isExportMode ? 1080 : 720;

    if (state.aspectRatio === '4:5') {
      canvas.width = baseW;
      canvas.height = Math.round(baseW * 1.25);
      if (canvasFrame) canvasFrame.classList.add('ratio-4-5');
    } else if (state.aspectRatio === '1:1') {
      canvas.width = baseW;
      canvas.height = baseW;
      if (canvasFrame) canvasFrame.classList.add('ratio-1-1');
    } else {
      canvas.width = baseW;
      canvas.height = Math.round((baseW * 16) / 9);
      if (canvasFrame) canvasFrame.classList.add('ratio-9-16');
    }
  }

  function updateMetaBadge() {
    if (!previewMeta) return;
    const eng = ENGINES.find((e) => e.id === state.engine)?.name || '';
    const th = THEMES.find((t) => t.id === state.theme)?.name || '';
    previewMeta.textContent = `${state.aspectRatio} · ${state.loopDuration}s · ${eng} · ${th}`;
  }

  function syncAlignButtons() {
    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.align === state.textAlign);
    });
  }

  function syncInputsFromState() {
    setVal('aspectRatio', 'value', state.aspectRatio);
    setVal('loopDuration', 'value', String(normalizeDuration(state.loopDuration)));
    setVal('motionSpeed', 'value', state.motionSpeed);
    setVal('motionSpeedVal', 'textContent', `${Number(state.motionSpeed).toFixed(1)}x`);
    setVal('overlayDim', 'value', state.overlayDim);
    setVal('overlayDimVal', 'textContent', `${state.overlayDim}%`);
    setVal('enableAudio', 'checked', state.enableAudio);
    setVal('audioVolume', 'value', state.audioVolume);
    setVal('audioVolumeVal', 'textContent', `${state.audioVolume}%`);

    setVal('scribbleDensity', 'value', state.scribbleDensity);
    setVal('scribbleDensityVal', 'textContent', `${state.scribbleDensity}%`);
    setVal('scribbleThreshold', 'value', state.scribbleThreshold);
    setVal('scribbleThresholdVal', 'textContent', `${state.scribbleThreshold}%`);
    setVal('scribbleInvert', 'checked', state.scribbleInvert);

    setVal('topKicker', 'value', state.topKicker);
    setVal('mainQuote', 'value', state.mainQuote);
    setVal('subQuote', 'value', state.subQuote);
    setVal('fontFamily', 'value', state.fontFamily);
    setVal('textAnim', 'value', state.textAnim);
    syncAlignButtons();

    setVal('textPosX', 'value', state.textPosX);
    setVal('textPosXVal', 'textContent', `${state.textPosX > 0 ? '+' : ''}${state.textPosX}%`);
    setVal('textPosY', 'value', state.textPosY);
    setVal('textPosYVal', 'textContent', `${state.textPosY}%`);
    setVal('marginX', 'value', state.marginX);
    setVal('marginXVal', 'textContent', `${state.marginX}%`);

    setVal('fontSize', 'value', state.fontSize);
    setVal('fontSizeVal', 'textContent', `${state.fontSize}px`);
    setVal('lineHeight', 'value', state.lineHeight);
    setVal('lineHeightVal', 'textContent', `${Number(state.lineHeight).toFixed(2)}x`);
    setVal('letterSpacing', 'value', state.letterSpacing);
    setVal('letterSpacingVal', 'textContent', `${state.letterSpacing}px`);
    setVal('blockGap', 'value', state.blockGap);
    setVal('blockGapVal', 'textContent', `${state.blockGap}px`);

    setVal('watermarkText', 'value', state.watermarkText);
    setVal('showText', 'checked', state.showText);
    setVal('showDivider', 'checked', state.showDivider);
    setVal('showGlassCard', 'checked', state.showGlassCard);
    setVal('showGrain', 'checked', state.showGrain);
    setVal('loopFadeOut', 'checked', state.loopFadeOut);
    setVal('showSafeZone', 'checked', state.showSafeZone);
    if (safeZoneOverlay) {
      safeZoneOverlay.classList.toggle('hidden', !state.showSafeZone);
    }
  }

  function bindEvents() {
    onEl('btnModeDark', 'click', () => {
      state.theme = 'noir';
      saveState();
      renderThemeChips();
      updateMetaBadge();
    });

    onEl('btnModeLight', 'click', () => {
      state.theme = 'paperWhite';
      saveState();
      renderThemeChips();
      updateMetaBadge();
    });

    const fileInput = onEl('imageUploadInput', 'change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });

    const dropzone = document.querySelector('.file-dropzone');
    if (dropzone) {
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleImageFile(e.dataTransfer.files[0]);
        }
      });
    }

    onEl('btnClearImage', 'click', () => {
      uploadedImageEl = null;
      customScribbleData = null;
      if (fileInput) fileInput.value = '';
      setVal('uploadFileName', 'textContent', '📁 Pilih atau seret gambar (JPG / PNG / WebP)');
      const ctrl = document.getElementById('customImageControls');
      if (ctrl) ctrl.classList.add('hidden');
      state.engine = 'hollowScribble';
      saveState();
      renderEngineCards();
      updateMetaBadge();
      replayAnimation();
    });

    onEl('scribbleInvert', 'change', (e) => {
      state.scribbleInvert = e.target.checked;
      saveState();
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const targetPane = document.getElementById(btn.dataset.tab);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.textAlign = btn.dataset.align;
        syncAlignButtons();
        saveState();
      });
    });

    onEl('btnCenterPos', 'click', () => {
      state.textPosX = 0;
      state.textPosY = 46;
      syncInputsFromState();
      saveState();
    });

    onEl('aspectRatio', 'change', (e) => {
      state.aspectRatio = e.target.value;
      saveState();
      updateCanvasDimensions(false);
      updateMetaBadge();
    });

    onEl('loopDuration', 'change', (e) => {
      state.loopDuration = normalizeDuration(e.target.value);
      saveState();
      updateMetaBadge();
      replayAnimation();
    });

    const bindRange = (id, key, suffix, decimals = 0, showPlus = false, onChangeExtra = null) => {
      const el = document.getElementById(id);
      if (!el) return;
      const valEl = document.getElementById(`${id}Val`);
      const formatVal = (v) => `${showPlus && v > 0 ? '+' : ''}${v.toFixed(decimals)}${suffix}`;

      el.addEventListener('input', () => {
        const num = Number(el.value);
        state[key] = num;
        if (valEl) valEl.textContent = formatVal(num);
        if (key === 'audioVolume') syncAudioGain();
        if (onChangeExtra) onChangeExtra();
        saveState();
      });
      el.addEventListener('dblclick', () => {
        const def = Number(el.dataset.default);
        el.value = def;
        state[key] = def;
        if (valEl) valEl.textContent = formatVal(def);
        if (key === 'audioVolume') syncAudioGain();
        if (onChangeExtra) onChangeExtra();
        saveState();
      });
    };

    bindRange('scribbleDensity', 'scribbleDensity', '%', 0, false, () => {
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });
    bindRange('scribbleThreshold', 'scribbleThreshold', '%', 0, false, () => {
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });
    bindRange('motionSpeed', 'motionSpeed', 'x', 1);
    bindRange('overlayDim', 'overlayDim', '%', 0);
    bindRange('audioVolume', 'audioVolume', '%', 0);
    bindRange('textPosX', 'textPosX', '%', 0, true);
    bindRange('textPosY', 'textPosY', '%', 0);
    bindRange('marginX', 'marginX', '%', 0);
    bindRange('fontSize', 'fontSize', 'px', 0);
    bindRange('lineHeight', 'lineHeight', 'x', 2);
    bindRange('letterSpacing', 'letterSpacing', 'px', 1);
    bindRange('blockGap', 'blockGap', 'px', 0);

    onEl('enableAudio', 'change', (e) => {
      state.enableAudio = e.target.checked;
      if (state.enableAudio) initWebAudio();
      syncAudioGain();
      saveState();
    });

    const bindText = (id, key) => {
      onEl(id, 'input', (e) => {
        state[key] = e.target.value;
        saveState();
      });
    };

    bindText('topKicker', 'topKicker');
    bindText('mainQuote', 'mainQuote');
    bindText('subQuote', 'subQuote');
    bindText('watermarkText', 'watermarkText');

    onEl('fontFamily', 'change', (e) => {
      state.fontFamily = e.target.value;
      saveState();
    });

    onEl('textAnim', 'change', (e) => {
      state.textAnim = e.target.value;
      saveState();
      replayAnimation();
    });

    const bindCheck = (id, key, extra) => {
      onEl(id, 'change', (e) => {
        state[key] = e.target.checked;
        if (extra) extra(e.target.checked);
        saveState();
      });
    };

    bindCheck('showText', 'showText');
    bindCheck('showDivider', 'showDivider');
    bindCheck('showGlassCard', 'showGlassCard');
    bindCheck('showGrain', 'showGrain');
    bindCheck('loopFadeOut', 'loopFadeOut');
    bindCheck('showSafeZone', 'showSafeZone', (checked) => {
      if (safeZoneOverlay) safeZoneOverlay.classList.toggle('hidden', !checked);
    });

    onEl('btnRandomQuote', 'click', () => {
      const allHooks = CONTENT_TOPICS.flatMap((t) => t.hooks);
      const next = allHooks[Math.floor(Math.random() * allHooks.length)];
      state.mainQuote = next;
      setVal('mainQuote', 'value', next);
      saveState();
      replayAnimation();
    });

    onEl('btnReplay', 'click', replayAnimation);

    onEl('btnResetAll', 'click', () => {
      state = { ...DEFAULT_STATE };
      saveState();
      syncInputsFromState();
      renderEngineCards();
      renderThemeChips();
      updateCanvasDimensions(false);
      updateMetaBadge();
      replayAnimation();
    });

    onEl('btnExportPng', 'click', exportCoverPng);
    onEl('btnRecordVideo', 'click', recordAndDownloadVideo);

    let isDraggingText = false;
    let dragStartClientX = 0;
    let dragStartClientY = 0;
    let startPosX = 0;
    let startPosY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      if (!state.showText || isRecording) return;
      isDraggingText = true;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      startPosX = Number(state.textPosX);
      startPosY = Number(state.textPosY);
      canvas.classList.add('dragging');
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDraggingText) return;
      const rect = canvas.getBoundingClientRect();
      const deltaXPct = ((e.clientX - dragStartClientX) / rect.width) * 100;
      const deltaYPct = ((e.clientY - dragStartClientY) / rect.height) * 100;

      let nextX = Math.round(Math.min(25, Math.max(-25, startPosX + deltaXPct)));
      const nextY = Math.round(Math.min(78, Math.max(15, startPosY + deltaYPct)));

      if (Math.abs(nextX) <= 1) {
        nextX = 0;
        if (snapGuideX) snapGuideX.classList.remove('hidden');
      } else {
        if (snapGuideX) snapGuideX.classList.add('hidden');
      }

      state.textPosX = nextX;
      state.textPosY = nextY;
      syncInputsFromState();
    });

    const endDrag = (e) => {
      if (!isDraggingText) return;
      isDraggingText = false;
      canvas.classList.remove('dragging');
      if (snapGuideX) snapGuideX.classList.add('hidden');
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      saveState();
    };

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  // =========================================================================
  // MESIN RENDER CANVAS
  // =========================================================================
  let loopStartTime = performance.now();
  let isRecording = false;
  let recordedChunks = [];

  function replayAnimation() {
    loopStartTime = performance.now();
  }

  function getActiveTheme() {
    return THEMES.find((t) => t.id === state.theme) || THEMES[0];
  }

  function drawBaseGradient(w, h, theme, phase) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.25 * Math.sin(phase), h);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(0.52, theme.bgMid);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function drawFloatingDust(cx, cy, scale, theme, normT, lwScale) {
    ctx.save();
    for (const d of pencilDustSeeds) {
      const floatT = (normT + d.phase / (Math.PI * 2)) % 1;
      const px = cx + (d.x + d.driftX * floatT) * scale;
      const py = cy + (d.y + d.driftY * floatT) * scale;
      ctx.globalAlpha = Math.sin(floatT * Math.PI) * 0.35;
      ctx.fillStyle = theme.isLight ? '#27272a' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px, py, d.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderBuiltinTemplate(templateId, w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const data = BUILTIN_SKETCH_CACHE[templateId];
    if (!data) return;

    const cx = w * 0.5;
    const cy = h * 0.62;
    const boxH = h * 0.56;
    const boxW = boxH * data.aspect;
    const lwScale = w / 1080;

    renderPencilSketchData(data, cx, cy, boxW, boxH, theme, phase, normT, lwScale, false);
    drawFloatingDust(cx, cy, boxH, theme, normT, lwScale);
  }

  // 1. HOLLOW HOUSE SCRIBBLE
  function renderHollowScribble(w, h, theme, phase, normT) {
    renderBuiltinTemplate('hollowScribble', w, h, theme, phase, normT);
  }

  // 2. SHATTERED FACADE
  function renderShatteredFacade(w, h, theme, phase, normT) {
    renderBuiltinTemplate('shatteredFacade', w, h, theme, phase, normT);

    const cx = w * 0.5;
    const cy = h * 0.62;
    const scale = h * 0.56;
    const lwScale = w / 1080;

    ctx.save();
    for (const sh of shatterShardSeeds) {
      const t = (normT + sh.phase / (Math.PI * 2)) % 1;
      const sx = cx + (sh.x + sh.vx * t) * scale;
      const sy = cy + (sh.y + sh.vy * t) * scale;
      const alpha = Math.sin(t * Math.PI) * 0.55;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sh.rot * t);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = theme.inkPrimary;
      ctx.lineWidth = 1.5 * lwScale;
      const r = sh.size * scale;
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, -r * 0.4);
      ctx.lineTo(r * 0.55, -r * 0.15);
      ctx.lineTo(r * 0.1, r * 0.55);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // 3. HEAVY BURDEN
  function renderHeavyBurden(w, h, theme, phase, normT) {
    renderBuiltinTemplate('heavyBurden', w, h, theme, phase, normT);
  }

  // 4. DISSOLVING ECHO
  function renderDissolvingEcho(w, h, theme, phase, normT) {
    renderBuiltinTemplate('dissolvingEcho', w, h, theme, phase, normT);
  }

  // 5. BROKEN SILHOUETTE
  function renderPencilSketch(w, h, theme, phase, normT) {
    renderBuiltinTemplate('pencilSketch', w, h, theme, phase, normT);
  }

  // ENGINE: KINTSUGI FRACTURES
  function renderFractures(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.54;
    const baseR = Math.max(w, h) * 0.48;
    const lwScale = w / 1080;
    const breath = 0.5 + 0.5 * Math.sin(phase);

    ctx.save();
    for (const s of fractureShards) {
      const shift = s.pushDist * lwScale * (0.35 + 0.65 * breath);
      const ox = Math.cos(s.pushDir) * shift;
      const oy = Math.sin(s.pushDir) * shift;

      const x1 = cx + ox + Math.cos(s.a1) * baseR * s.rInner;
      const y1 = cy + oy + Math.sin(s.a1) * baseR * s.rInner;
      const x2 = cx + ox + Math.cos(s.a1) * baseR * s.rOuter;
      const y2 = cy + oy + Math.sin(s.a1) * baseR * s.rOuter;
      const x3 = cx + ox + Math.cos(s.a2) * baseR * s.rOuter;
      const y3 = cy + oy + Math.sin(s.a2) * baseR * s.rOuter;
      const x4 = cx + ox + Math.cos(s.a2) * baseR * s.rInner;
      const y4 = cy + oy + Math.sin(s.a2) * baseR * s.rInner;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.lineTo(x4, y4);
      ctx.closePath();

      ctx.fillStyle = theme.isLight ? 'rgba(0,0,0,0.03)' : (s.highlight ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.24)');
      ctx.fill();

      ctx.strokeStyle = s.highlight ? theme.accent : (theme.isLight ? 'rgba(0,0,0,0.16)' : 'rgba(255, 255, 255, 0.14)');
      ctx.globalAlpha = s.highlight ? 0.45 + 0.3 * breath : 0.28;
      ctx.lineWidth = (s.highlight ? 2.4 : 1.5) * lwScale;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ENGINE: UNRAVELING INK THREADS
  function renderUnravelingThreads(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    const strands = 12;
    for (let i = 0; i < strands; i++) {
      const ratio = i / strands;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const nx = x / w;
        const fray = Math.pow(nx, 1.65);
        const knot = Math.sin(nx * Math.PI * 5 + phase + i * 0.45) * (24 + fray * 150) * lwScale;
        const drift = Math.cos(nx * Math.PI * 3 - phase + ratio * 4) * (16 + fray * 100) * lwScale;
        const y = h * 0.56 + (ratio - 0.5) * (45 + fray * 440) * lwScale + knot + drift;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = i % 4 === 0 ? theme.accent : theme.inkPrimary;
      ctx.globalAlpha = (i % 4 === 0 ? 0.36 : 0.18) * (1 - ratio * 0.35);
      ctx.lineWidth = (i % 4 === 0 ? 2.6 : 1.7) * lwScale;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ENGINE: LONELY RAIN RIPPLES
  function renderRainRipples(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    for (let idx = 0; idx < rippleSeeds.length; idx++) {
      const rp = rippleSeeds[idx];
      const p = (normT + rp.offset) % 1;
      const rx = rp.x * w;
      const ry = rp.y * h;
      const radius = (16 + p * rp.maxR * 1.2) * lwScale;
      const alpha = Math.sin(p * Math.PI) * 0.42;

      for (let ring = 0; ring < 2; ring++) {
        const rScale = 1 - ring * 0.28;
        if (radius * rScale <= 6) continue;
        ctx.beginPath();
        ctx.ellipse(rx, ry, radius * rScale, radius * rScale * 0.48, 0, 0, Math.PI * 2);
        ctx.strokeStyle = idx % 3 === 0 ? theme.accent : theme.inkPrimary;
        ctx.globalAlpha = alpha * (1 - ring * 0.4);
        ctx.lineWidth = (2.4 - ring * 0.6) * lwScale;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ENGINE: CITY NIGHT BOKEH
  function renderCityBokeh(w, h, theme, phase, tSec) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const horizon = ctx.createRadialGradient(w * 0.5, h * 0.85, 30, w * 0.5, h * 0.85, h * 0.65);
    horizon.addColorStop(0, theme.glow);
    horizon.addColorStop(1, 'transparent');
    ctx.fillStyle = horizon;
    ctx.fillRect(0, 0, w, h);

    for (const b of bokehSeeds) {
      const driftX = Math.sin(phase + b.phase) * 50 * b.speedX * lwScale;
      const driftY = Math.cos(phase + b.phase) * 70 * Math.abs(b.speedY) * lwScale;
      const cx = b.x * w + driftX;
      const cy = b.y * h + driftY;
      const pulseR = b.r * lwScale * (0.92 + 0.1 * Math.sin(phase * 2 + b.phase));

      const rad = ctx.createRadialGradient(cx, cy, pulseR * 0.1, cx, cy, pulseR);
      rad.addColorStop(0, theme.glow);
      rad.addColorStop(0.65, theme.secondaryGlow);
      rad.addColorStop(1, 'transparent');

      ctx.globalAlpha = b.alpha;
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = theme.inkPrimary;
    ctx.lineWidth = 1.8 * lwScale;
    for (const r of rainStreakSeeds) {
      const progress = ((tSec * r.speed * 0.35 + r.y) % 1);
      const rx = ((r.x * w - progress * 150 * lwScale) + w) % w;
      const ry = progress * (h + 120) - 60;
      ctx.globalAlpha = r.alpha;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 14 * lwScale, ry + r.len * lwScale);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE: AURORA LIQUID MESH
  function renderAuroraMesh(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    ctx.globalCompositeOperation = theme.isLight ? 'multiply' : 'screen';

    for (let i = 0; i < 4; i++) {
      const orbitAngle = phase + (i * Math.PI) / 2;
      const cx = w * (0.5 + 0.28 * Math.cos(orbitAngle));
      const cy = h * (0.45 + 0.24 * Math.sin(orbitAngle));
      const radius = Math.max(w, h) * (0.48 + 0.08 * Math.sin(phase + i));

      const meshGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, radius);
      meshGrad.addColorStop(0, i % 2 === 0 ? theme.glow : theme.secondaryGlow);
      meshGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = meshGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = theme.glow;
    ctx.lineWidth = 2.8 * lwScale;
    for (let line = 0; line < 3; line++) {
      ctx.globalAlpha = 0.22 - line * 0.05;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 32) {
        const nx = x / w;
        const y =
          h * (0.55 + line * 0.07) +
          Math.sin(nx * Math.PI * 2 + phase + line) * 85 * lwScale +
          Math.cos(nx * Math.PI * 3 - phase) * 40 * lwScale;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  // ENGINE: NIGHT SKY & SHOOTING STARS
  function renderStarfield(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const neb = ctx.createRadialGradient(w * 0.7, h * 0.25, 20, w * 0.7, h * 0.25, w * 0.85);
    neb.addColorStop(0, theme.secondaryGlow);
    neb.addColorStop(1, 'transparent');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    for (const s of starSeeds) {
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(phase * s.twinkleFreq + s.phase));
      ctx.globalAlpha = twinkle * 0.85;
      ctx.fillStyle = theme.inkPrimary;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h * 0.85, s.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const meteors = [
      { start: 0.15, dur: 0.22, x0: 0.85, y0: 0.14, dx: -0.45, dy: 0.24 },
      { start: 0.62, dur: 0.22, x0: 0.68, y0: 0.09, dx: -0.42, dy: 0.26 }
    ];

    for (const m of meteors) {
      if (normT >= m.start && normT <= m.start + m.dur) {
        const p = (normT - m.start) / m.dur;
        const headX = (m.x0 + m.dx * p) * w;
        const headY = (m.y0 + m.dy * p) * h;
        const tailX = headX - m.dx * w * 0.25;
        const tailY = headY - m.dy * h * 0.25;

        const mGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        mGrad.addColorStop(0, theme.inkPrimary);
        mGrad.addColorStop(0.35, theme.accent);
        mGrad.addColorStop(1, 'transparent');

        ctx.globalAlpha = Math.sin(p * Math.PI);
        ctx.strokeStyle = mGrad;
        ctx.lineWidth = 3.5 * lwScale;
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE: AUDIO-REACTIVE HORIZON WAVES
  function renderAudioWaves(w, h, theme, phase, audioEnergy) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const ampBoost = 1 + audioEnergy * 2.6;
    const baseY = h * 0.72;

    for (let layer = 0; layer < 7; layer++) {
      const layerRatio = layer / 7;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 26) {
        const nx = x / w;
        const envelope = Math.sin(nx * Math.PI);
        const wave1 = Math.sin(nx * Math.PI * 3 + phase + layer * 0.65) * 52 * lwScale * ampBoost;
        const wave2 = Math.cos(nx * Math.PI * 5 - phase * 2 + layer) * 24 * lwScale * ampBoost;
        const y = baseY + layer * 28 * lwScale + (wave1 + wave2) * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = layer % 2 === 0 ? theme.accent : theme.inkPrimary;
      ctx.globalAlpha = 0.34 - layerRatio * 0.24;
      ctx.lineWidth = (2.8 - layerRatio * 0.9) * lwScale;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE: FLOATING DUST & WARM EMBERS
  function renderFloatingEmbers(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const bottomWarmth = ctx.createLinearGradient(0, h * 0.45, 0, h);
    bottomWarmth.addColorStop(0, 'transparent');
    bottomWarmth.addColorStop(1, theme.glow);
    ctx.fillStyle = bottomWarmth;
    ctx.fillRect(0, 0, w, h);

    for (const e of emberSeeds) {
      const cycleProgress = (e.y + normT * e.riseCycles) % 1;
      const py = (1 - cycleProgress) * h;
      const px = e.x * w + Math.sin(phase * e.freq + e.phase) * e.swayAmp * lwScale;

      const edgeFade = Math.sin(cycleProgress * Math.PI);
      ctx.globalAlpha = e.alpha * edgeFade;

      const r = e.size * 4 * lwScale;
      const glow = ctx.createRadialGradient(px, py, 0, px, py, r);
      glow.addColorStop(0, theme.inkPrimary);
      glow.addColorStop(0.4, theme.accent);
      glow.addColorStop(1, 'transparent');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // TIPOGRAFI KINETIK (TEGAK PRESISI & ANTI-MIRING)
  // =========================================================================
  function getFontString(weight, sizePx) {
    if (state.fontFamily === 'serif') {
      return `normal ${weight} ${sizePx}px Georgia, "Times New Roman", serif`;
    }
    if (state.fontFamily === 'mono') {
      return `normal ${weight} ${Math.round(sizePx * 0.88)}px "JetBrains Mono", monospace`;
    }
    return `normal ${weight} ${sizePx}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
  }

  function applyLetterSpacing(px) {
    if ('letterSpacing' in ctx) {
      ctx.letterSpacing = `${px}px`;
    }
  }

  function tokenizeQuote(rawText) {
    const words = rawText.trim().split(/\s+/).filter(Boolean);
    return words.map((word) => {
      const match = word.match(/^([("'“‘]*)\*([^*]+)\*([)"'”’.,!?;:]*)$/);
      if (match) {
        return {
          prefix: match[1],
          core: match[2],
          suffix: match[3],
          isAccent: true
        };
      }
      return {
        prefix: '',
        core: word,
        suffix: '',
        isAccent: false
      };
    });
  }

  function wrapTokenLines(tokens, maxWidth, fontStr) {
    ctx.font = fontStr;
    const spaceW = ctx.measureText(' ').width;
    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    for (const tok of tokens) {
      const fullStr = tok.prefix + tok.core + tok.suffix;
      const wordW = ctx.measureText(fullStr).width;
      if (currentLine.length > 0 && currentWidth + spaceW + wordW > maxWidth) {
        lines.push(currentLine);
        currentLine = [tok];
        currentWidth = wordW;
      } else {
        if (currentLine.length > 0) currentWidth += spaceW;
        currentLine.push(tok);
        currentWidth += wordW;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);
    return lines;
  }

  function renderTypography(w, h, theme, tSec, dur) {
    if (!state.showText) return;

    const resScale = w / 1080;
    const padX = w * (Number(state.marginX) / 100);
    const shiftX = w * (Number(state.textPosX) / 100);
    const maxTextWidth = Math.max(240, w - padX * 2);

    const leftEdgeX = padX + shiftX;
    const centerEdgeX = w / 2 + shiftX;
    const rightEdgeX = w - padX + shiftX;
    const anchorX =
      state.textAlign === 'left'
        ? leftEdgeX
        : state.textAlign === 'right'
        ? rightEdgeX
        : centerEdgeX;

    const scaledFontSize = Math.round(Number(state.fontSize) * 1.48 * resScale);
    const mainFont = getFontString(700, scaledFontSize);
    const lineStep = scaledFontSize * Number(state.lineHeight);
    const scaledTracking = Number(state.letterSpacing) * 1.4 * resScale;
    const scaledBlockGap = Number(state.blockGap) * 1.35 * resScale;

    ctx.save();
    applyLetterSpacing(scaledTracking);

    const tokens = tokenizeQuote(state.mainQuote);
    const lines = wrapTokenLines(tokens, maxTextWidth, mainFont);

    const anchorY = h * (Number(state.textPosY) / 100);
    const totalQuoteH = lines.length * lineStep;

    let globalTextAlpha = 1;
    if (state.loopFadeOut && dur >= 4 && tSec > dur - 1.0) {
      globalTextAlpha = Math.max(0, (dur - tSec) / 1.0);
    }

    ctx.globalAlpha = globalTextAlpha;

    if (state.showGlassCard && lines.length > 0) {
      const boxPadX = 60 * resScale;
      const boxPadY = 52 * resScale;
      const topExtra = state.topKicker.trim() ? scaledBlockGap + 44 * resScale : 0;
      const botExtra = state.subQuote.trim() ? scaledBlockGap + 44 * resScale : 0;
      const boxX = leftEdgeX - boxPadX * 0.45;
      const boxY = anchorY - topExtra - boxPadY;
      const boxW = maxTextWidth + boxPadX * 0.9;
      const boxH = totalQuoteH + topExtra + botExtra + boxPadY * 1.55;

      ctx.fillStyle = theme.isLight ? 'rgba(255, 255, 255, 0.72)' : 'rgba(8, 12, 22, 0.48)';
      ctx.strokeStyle = theme.isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.13)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 34 * resScale);
      ctx.fill();
      ctx.stroke();
    }

    const cursorY = anchorY;
    if (state.topKicker.trim()) {
      ctx.font = getFontString(700, Math.round(24 * resScale));
      ctx.fillStyle = theme.accent;
      ctx.textAlign = state.textAlign;
      ctx.fillText(state.topKicker.trim().toUpperCase(), anchorX, cursorY - scaledBlockGap - 10 * resScale);
    }

    if (state.showDivider) {
      ctx.strokeStyle = theme.isLight ? 'rgba(0, 0, 0, 0.24)' : 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      const divY = cursorY - Math.max(12 * resScale, scaledBlockGap * 0.42);
      const divLen = 115 * resScale;
      if (state.textAlign === 'left') {
        ctx.moveTo(leftEdgeX, divY);
        ctx.lineTo(leftEdgeX + divLen, divY);
      } else if (state.textAlign === 'right') {
        ctx.moveTo(rightEdgeX - divLen, divY);
        ctx.lineTo(rightEdgeX, divY);
      } else {
        ctx.moveTo(centerEdgeX - divLen * 0.5, divY);
        ctx.lineTo(centerEdgeX + divLen * 0.5, divY);
      }
      ctx.stroke();
    }

    ctx.font = mainFont;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const spaceW = ctx.measureText(' ').width;
    const totalWords = tokens.length;
    let wordCounter = 0;

    lines.forEach((lineTokens, lineIdx) => {
      const lineY = cursorY + lineIdx * lineStep;

      let lineTotalW = 0;
      lineTokens.forEach((tok, idx) => {
        lineTotalW += ctx.measureText(tok.prefix + tok.core + tok.suffix).width;
        if (idx < lineTokens.length - 1) lineTotalW += spaceW;
      });

      let drawX = leftEdgeX;
      if (state.textAlign === 'center') {
        drawX = centerEdgeX - lineTotalW / 2;
      } else if (state.textAlign === 'right') {
        drawX = rightEdgeX - lineTotalW;
      }

      let lineAlpha = 1;
      let lineOffsetY = 0;
      let lineOffsetX = 0;

      if (state.textAnim === 'fadeLine') {
        const delay = lineIdx * 0.35;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.65));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetY = (1 - ease) * 20 * resScale;
      } else if (state.textAnim === 'blurFocus') {
        const delay = lineIdx * 0.32;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.75));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetX = (1 - ease) * 14 * resScale;
        lineOffsetY = (1 - ease) * 8 * resScale;
      }

      ctx.save();
      applyLetterSpacing(scaledTracking);

      lineTokens.forEach((tok, tokIdx) => {
        const currentWordIndex = wordCounter++;
        const fullWord = tok.prefix + tok.core + tok.suffix;
        const wordW = ctx.measureText(fullWord).width;

        let wordAlpha = 1;
        if (state.textAnim === 'spotlight') {
          const revealSpan = Math.min(dur * 0.62, totalWords * 0.24);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0.28;
        } else if (state.textAnim === 'typewriter') {
          const revealSpan = Math.min(dur * 0.65, totalWords * 0.22);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0;
        }

        ctx.globalAlpha = globalTextAlpha * lineAlpha * wordAlpha;

        let cursorX = drawX + lineOffsetX;
        if (tok.prefix) {
          ctx.fillStyle = theme.inkPrimary;
          ctx.fillText(tok.prefix, cursorX, lineY + lineOffsetY);
          cursorX += ctx.measureText(tok.prefix).width;
        }

        ctx.fillStyle = tok.isAccent ? theme.accent : theme.inkPrimary;
        ctx.fillText(tok.core, cursorX, lineY + lineOffsetY);
        cursorX += ctx.measureText(tok.core).width;

        if (tok.suffix) {
          ctx.fillStyle = theme.inkPrimary;
          ctx.fillText(tok.suffix, cursorX, lineY + lineOffsetY);
        }

        drawX += wordW + (tokIdx < lineTokens.length - 1 ? spaceW : 0);
      });

      ctx.restore();
    });

    if (state.subQuote.trim()) {
      const subY = cursorY + totalQuoteH + scaledBlockGap * 0.75;
      const subDelay = 0.55;
      const subAlpha =
        state.textAnim === 'static'
          ? 0.85
          : 0.85 * Math.min(1, Math.max(0, (tSec - subDelay) / 0.7));

      ctx.globalAlpha = globalTextAlpha * subAlpha;
      ctx.font = getFontString(500, Math.round(scaledFontSize * 0.56));
      ctx.fillStyle = theme.isLight ? '#3f3f46' : '#cbd5e1';
      ctx.textAlign = state.textAlign;
      ctx.fillText(state.subQuote.trim(), anchorX, subY);
    }

    ctx.restore();

    if (state.watermarkText.trim()) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.font = getFontString(600, Math.round(23 * resScale));
      ctx.fillStyle = theme.isLight ? '#27272a' : '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(state.watermarkText.trim(), w / 2, h - 125 * resScale);
      ctx.restore();
    }
  }

  // =========================================================================
  // CORE SCENE RENDERER (DETERMINISTIK BERDASARKAN DETIK)
  // =========================================================================
  function drawSceneAtTime(elapsedReal, dur) {
    const w = canvas.width;
    const h = canvas.height;
    const rawElapsed = elapsedReal * Number(state.motionSpeed || 1);
    const tSec = elapsedReal % dur;
    // Pastikan progres 0..1 tidak wrap di tengah ekspor jika motionSpeed > 1
    const normT = isRecording
      ? Math.min(0.9999, elapsedReal / dur)
      : (rawElapsed % dur) / dur;
    const phase = ((rawElapsed % dur) / dur) * Math.PI * 2;

    const theme = getActiveTheme();
    const audioEnergy = getAudioEnergy();

    switch (state.engine) {
      case 'customImageScribble':
        renderCustomImageScribble(w, h, theme, phase, normT);
        break;
      case 'hollowScribble':
        renderHollowScribble(w, h, theme, phase, normT);
        break;
      case 'shatteredFacade':
        renderShatteredFacade(w, h, theme, phase, normT);
        break;
      case 'heavyBurden':
        renderHeavyBurden(w, h, theme, phase, normT);
        break;
      case 'dissolvingEcho':
        renderDissolvingEcho(w, h, theme, phase, normT);
        break;
      case 'pencilSketch':
        renderPencilSketch(w, h, theme, phase, normT);
        break;
      case 'fractures':
        renderFractures(w, h, theme, phase);
        break;
      case 'threads':
        renderUnravelingThreads(w, h, theme, phase);
        break;
      case 'ripples':
        renderRainRipples(w, h, theme, phase, normT);
        break;
      case 'aurora':
        renderAuroraMesh(w, h, theme, phase);
        break;
      case 'starfield':
        renderStarfield(w, h, theme, phase, normT);
        break;
      case 'waves':
        renderAudioWaves(w, h, theme, phase, audioEnergy);
        break;
      case 'embers':
        renderFloatingEmbers(w, h, theme, phase, normT);
        break;
      case 'bokeh':
      default:
        renderCityBokeh(w, h, theme, phase, rawElapsed);
        break;
    }

    const dimAlpha = (Number(state.overlayDim) / 100) * 0.85;
    if (dimAlpha > 0) {
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.22, w / 2, h / 2, h * 0.8);
      if (theme.isLight) {
        vig.addColorStop(0, 'rgba(255, 255, 255, 0)');
        vig.addColorStop(1, `rgba(160, 155, 145, ${dimAlpha * 0.55})`);
      } else {
        vig.addColorStop(0, `rgba(4, 6, 12, ${dimAlpha * 0.65})`);
        vig.addColorStop(1, `rgba(2, 4, 9, ${Math.min(0.92, dimAlpha * 1.25)})`);
      }
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    if (state.showGrain && grainPattern) {
      ctx.save();
      ctx.globalAlpha = theme.isLight ? 0.20 : 0.28;
      ctx.translate(Math.floor(Math.random() * 128), Math.floor(Math.random() * 128));
      ctx.fillStyle = grainPattern;
      ctx.fillRect(-128, -128, w + 256, h + 256);
      ctx.restore();
    }

    renderTypography(w, h, theme, isRecording ? elapsedReal : tSec, dur);
  }

  // MAIN FRAME RENDERER (PRATINJAU)
  function renderFrame(now) {
    if (!isRecording) {
      const dur = normalizeDuration(state.loopDuration);
      const elapsedReal = (now - loopStartTime) / 1000;
      drawSceneAtTime(elapsedReal, dur);
    }
    requestAnimationFrame(renderFrame);
  }

  // MUAT MP4-MUXER DARI MULTI-CDN AGAR ANTI-GAGAL DI GITHUB PAGES
  let muxerLoadPromise = null;
  function ensureMp4MuxerLoaded() {
    if (window.Mp4Muxer) return Promise.resolve(window.Mp4Muxer);
    if (muxerLoadPromise) return muxerLoadPromise;

    const urls = [
      'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js',
      'https://unpkg.com/mp4-muxer@5.1.3/build/mp4-muxer.min.js'
    ];

    muxerLoadPromise = (async () => {
      for (const src of urls) {
        try {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.crossOrigin = 'anonymous';
            script.onload = () => (window.Mp4Muxer ? resolve() : reject(new Error('Mp4Muxer kosong')));
            script.onerror = () => reject(new Error('CDN gagal'));
            document.head.appendChild(script);
          });
          if (window.Mp4Muxer) return window.Mp4Muxer;
        } catch {
          // coba CDN berikutnya
        }
      }
      throw new Error('Semua CDN mp4-muxer gagal dimuat');
    })();

    return muxerLoadPromise;
  }

  // RENDER AUDIO AMBIENT OFFLINE AGAR DURASI AUDIO IDENTIK DENGAN VIDEO
  async function renderOfflineAmbientAudio(durSec) {
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx || !state.enableAudio) return null;

    const sampleRate = 44100;
    const totalSamples = Math.ceil(durSec * sampleRate);
    const offlineCtx = new OfflineCtx(2, totalSamples, sampleRate);

    const outGain = offlineCtx.createGain();
    outGain.gain.value = (state.audioVolume / 100) * 0.45;
    outGain.connect(offlineCtx.destination);

    const noiseLen = sampleRate * 3;
    const noiseBuffer = offlineCtx.createBuffer(1, noiseLen, sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < noiseLen; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const whiteNoise = offlineCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = offlineCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;

    const osc1 = offlineCtx.createOscillator();
    const osc2 = offlineCtx.createOscillator();
    const droneGain = offlineCtx.createGain();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.value = 110;
    osc2.frequency.value = 164.81;
    droneGain.gain.value = 0.045;

    whiteNoise.connect(filter);
    filter.connect(outGain);
    osc1.connect(droneGain);
    osc2.connect(droneGain);
    droneGain.connect(outGain);

    whiteNoise.start(0);
    osc1.start(0);
    osc2.start(0);

    return await offlineCtx.startRendering();
  }

  // PILIH CODEC H.264 LEVEL 4.1 / 5.0 UNTUK RESOLUSI 1080x1920
  async function getSupportedH264Config(width, height, fps) {
    const candidates = [
      'avc1.420029', // Baseline Level 4.1 (mendukung 1080x1920@30fps)
      'avc1.4d0029', // Main Level 4.1
      'avc1.640029', // High Level 4.1
      'avc1.640032'  // High Level 5.0
    ];
    for (const codec of candidates) {
      for (const accel of ['prefer-software', 'no-preference', 'prefer-hardware']) {
        const cfg = {
          codec,
          width,
          height,
          bitrate: 7_000_000,
          framerate: fps,
          hardwareAcceleration: accel
        };
        try {
          const res = await VideoEncoder.isConfigSupported(cfg);
          if (res.supported) return cfg;
        } catch {
          // lanjut kandidat berikutnya
        }
      }
    }
    return null;
  }

  function exportCoverPng() {
    updateCanvasDimensions(true);
    const dur = normalizeDuration(state.loopDuration);
    drawSceneAtTime(Math.min(dur * 0.65, dur - 1.2), dur);
    const link = document.createElement('a');
    link.download = `riz-studio-${state.engine}-1080p-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    updateCanvasDimensions(false);
  }

  // EKSPOR VIDEO MP4 PRESISI (DURASI EKSPLISIT 5s - 30s TANPA DROP FRAME)
  async function recordAndDownloadVideo() {
    if (isRecording) return;

    const dur = normalizeDuration(state.loopDuration);
    const btnRecord = document.getElementById('btnRecordVideo');
    if (btnRecord) btnRecord.disabled = true;
    isRecording = true;
    if (recordStatus) recordStatus.classList.remove('hidden');
    if (recordProgress) recordProgress.style.width = '0%';
    if (recordLabel) recordLabel.textContent = `Menyiapkan MP4 (${dur} detik)...`;

    updateCanvasDimensions(true);
    const width = canvas.width % 2 === 0 ? canvas.width : canvas.width - 1;
    const height = canvas.height % 2 === 0 ? canvas.height : canvas.height - 1;

    try {
      if (typeof VideoEncoder === 'undefined') {
        throw new Error('WebCodecs VideoEncoder tidak tersedia');
      }

      const MuxerLib = await ensureMp4MuxerLoaded();
      const FPS = 30;
      const totalFrames = dur * FPS;
      const frameDurationUs = Math.floor(1_000_000 / FPS);
      const videoConfig = await getSupportedH264Config(width, height, FPS);

      if (!videoConfig) {
        throw new Error('Tidak ada profil H.264 1080x1920 yang didukung');
      }

      const audioBuffer = await renderOfflineAmbientAudio(dur);
      const hasAudio = Boolean(audioBuffer && typeof AudioEncoder !== 'undefined');

      const muxer = new MuxerLib.Muxer({
        target: new MuxerLib.ArrayBufferTarget(),
        video: {
          codec: 'avc',
          width,
          height
        },
        audio: hasAudio
          ? {
              codec: 'aac',
              numberOfChannels: audioBuffer.numberOfChannels,
              sampleRate: audioBuffer.sampleRate
            }
          : undefined,
        fastStart: 'in-memory',
        firstTimestampBehavior: 'offset'
      });

      const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => console.error('VideoEncoder error:', e)
      });
      videoEncoder.configure(videoConfig);

      if (hasAudio) {
        const audioEncoder = new AudioEncoder({
          output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
          error: (e) => console.error('AudioEncoder error:', e)
        });

        audioEncoder.configure({
          codec: 'mp4a.40.2',
          numberOfChannels: audioBuffer.numberOfChannels,
          sampleRate: audioBuffer.sampleRate,
          bitrate: 128_000
        });

        const sr = audioBuffer.sampleRate;
        const chCount = audioBuffer.numberOfChannels;
        const totalSamples = audioBuffer.length;

        for (let offset = 0; offset < totalSamples; offset += sr) {
          const count = Math.min(sr, totalSamples - offset);
          const planar = new Float32Array(count * chCount);
          for (let ch = 0; ch < chCount; ch++) {
            planar.set(audioBuffer.getChannelData(ch).subarray(offset, offset + count), ch * count);
          }
          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: count,
            numberOfChannels: chCount,
            timestamp: Math.round((offset / sr) * 1_000_000),
            data: planar
          });
          audioEncoder.encode(audioData);
          audioData.close();
        }
        await audioEncoder.flush();
      }

      for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
        const exactSec = frameIdx / FPS;
        const timestampUs = frameIdx * frameDurationUs;

        drawSceneAtTime(exactSec, dur);

        const bitmap = await createImageBitmap(canvas);
        const frame = new VideoFrame(bitmap, {
          timestamp: timestampUs,
          duration: frameDurationUs
        });

        videoEncoder.encode(frame, { keyFrame: frameIdx % FPS === 0 });
        frame.close();
        bitmap.close();

        if (videoEncoder.encodeQueueSize >= 5) {
          await videoEncoder.flush();
        }

        if (frameIdx % 5 === 0 || frameIdx === totalFrames - 1) {
          const pct = Math.min(100, Math.round(((frameIdx + 1) / totalFrames) * 100));
          if (recordProgress) recordProgress.style.width = `${pct}%`;
          if (recordLabel) {
            recordLabel.textContent = `Merender MP4 (${exactSec.toFixed(1)}s / ${dur}s)... ${pct}%`;
          }
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      await videoEncoder.flush();
      videoEncoder.close();
      muxer.finalize();

      const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `riz-studio-${state.engine}-1080p-${dur}s.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      isRecording = false;
      if (btnRecord) btnRecord.disabled = false;
      if (recordStatus) recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      replayAnimation();
    } catch (err) {
      console.warn('Encoder MP4 langsung gagal, menggunakan fallback:', err);
      fallbackMediaRecorderExport(dur, btnRecord);
    }
  }

  function fallbackMediaRecorderExport(dur, btnRecord) {
    if (typeof MediaRecorder === 'undefined') {
      alert('Browser Anda belum mendukung ekspor video.');
      isRecording = false;
      if (btnRecord) btnRecord.disabled = false;
      if (recordStatus) recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      return;
    }

    if (state.enableAudio) {
      initWebAudio();
      syncAudioGain();
    }

    const FPS = 30;
    const totalFrames = dur * FPS;
    const videoStream = canvas.captureStream(0);
    const videoTrack = videoStream.getVideoTracks()[0];
    const combinedTracks = [videoTrack];

    if (state.enableAudio && mediaDest) {
      combinedTracks.push(...mediaDest.stream.getAudioTracks());
    }

    const finalStream = new MediaStream(combinedTracks);
    const mime =
      ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((m) =>
        MediaRecorder.isTypeSupported(m)
      ) || '';

    recordedChunks = [];
    const recorder = new MediaRecorder(finalStream, {
      mimeType: mime,
      videoBitsPerSecond: 8_000_000
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recordedChunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: mime || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `riz-studio-${state.engine}-1080p-${dur}s.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      isRecording = false;
      if (btnRecord) btnRecord.disabled = false;
      if (recordStatus) recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      replayAnimation();
    };

    recorder.start(500);

    let frameIdx = 0;
    const stepTimer = setInterval(() => {
      if (frameIdx >= totalFrames) {
        clearInterval(stepTimer);
        if (recorder.state === 'recording') recorder.stop();
        return;
      }
      const exactSec = frameIdx / FPS;
      drawSceneAtTime(exactSec, dur);
      if (videoTrack && typeof videoTrack.requestFrame === 'function') {
        videoTrack.requestFrame();
      }
      const pct = Math.min(100, Math.round(((frameIdx + 1) / totalFrames) * 100));
      if (recordProgress) recordProgress.style.width = `${pct}%`;
      if (recordLabel) {
        recordLabel.textContent = `Merekam WebM (${exactSec.toFixed(1)}s / ${dur}s)... ${pct}%`;
      }
      frameIdx++;
    }, 1000 / FPS);
  }

  // BOOTSTRAP APP
  initDurationDropdown();
  renderEngineCards();
  renderThemeChips();
  renderPresets();
  initTopicGenerator();
  syncInputsFromState();
  updateCanvasDimensions(false);
  updateMetaBadge();
  bindEvents();
  requestAnimationFrame(renderFrame);
})();

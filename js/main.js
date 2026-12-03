/* ==========================================================================
   JRS Media Player — Interactive Music Animations, Web Audio Synth & EQ
   Developer: Md Jakariya Hasan (@jakariya41jr) | jakariya41jr.xyz
   ========================================================================== */

(() => {
  'use strict';

  const APK_RELATIVE_PATH = 'releases/JRS-Media-Player-v1.0.0.apk';
  const GITHUB_RELEASES_URL = 'https://github.com/jakariya41jr';

  // ------------------------------------------------------------------------
  // 1. Bilingual Translations (English & Bengali)
  // ------------------------------------------------------------------------
  const i18n = {
    en: {
      nav_features: 'Features',
      nav_screenshots: 'Screenshots',
      nav_equalizer: '5-Band EQ',
      nav_roadmap: 'Updates',
      nav_developer: 'Developer',
      nav_download: 'Download APK',
      hero_badge: 'LOCAL MEDIA ENGINE READY • 100% OFFLINE • ZERO ADS',
      hero_desc:
        'A modern dark & neon offline Hi-Fi audio and video player for Android. Experience crystal-clear sound with a 5-Band Hardware Equalizer, smart Music & Video libraries, gesture controls, and deep customization — completely free with zero ads.',
      pill_free: '100% Free & No Ads',
      pill_offline: '100% Offline Engine',
      pill_eq: '5-Band Hardware EQ',
      hero_download_btn: 'Download JRS APK',
      hero_play_vibe: 'Play Live Audio Vibe',
      hero_pause_vibe: 'Pause Audio Vibe',
      float_zero_ads: 'Zero Ads • Offline',
      features_title: 'Built for Audiophiles & Video Lovers',
      features_sub:
        'Every detail of JRS Media Player is engineered for smooth offline playback, eye-friendly dark neon visuals, and pro-level sound tuning.',
      f1_title: 'Modern Dark & Neon UI',
      f1_desc:
        'Deep dark backdrop with Audiophile Cyan and Sapphire Blue accents that reduce eye strain. Clean Home, Music, Video, and Settings bottom navigation with persistent Mini-Player.',
      f2_title: 'Smart Music Library',
      f2_desc:
        'Automatically scans local audio and organizes tracks by All Songs, Folders, Artists, Albums, Genres, and Formats (AAC, M4A, MP3). Includes Play Next, Add to Queue, Add to Playlist & View Details.',
      f3_title: 'Video Library & Gestures',
      f3_desc:
        'Browse local videos across All Videos, Folders, Recently Played, and Recently Added. Instant search, resolution/size/duration tags, favorites, and smooth swipe gestures for volume and seeking.',
      f4_title: 'Audio Engine & 5-Band EQ',
      f4_desc:
        'View live device mixer rate, codec, sample rate, and channels. Tune 60 Hz, 230 Hz, 910 Hz, 3.6 kHz, and 14.0 kHz bands plus BassBoost, Spatial Virtualizer, and 6 studio presets.',
      f5_title: 'Deep Appearance & Controls',
      f5_desc:
        'Switch accent colors, toggle Now Playing animations, display album art or compact rows, choose backdrop presets (Midnight Cyan Wave, Neon Violet Pulse, Cyber Ember Glow), and set playback speed & sleep timer.',
      f6_title: '100% Free, Offline & Ad-Free',
      f6_desc:
        'Zero advertisements, zero tracking, and no internet connection required. Your local music and videos stay completely private on your device with an independent media engine.',
      screens_title: 'Real App Screenshots',
      screens_sub:
        'Click any screenshot to inspect the dark neon UI, library management, Now Playing visualizer, and theme customization in full resolution.',
      eq_title: 'Interactive 5-Band Equalizer Preview',
      eq_sub:
        "Test JRS Media Player's frequency presets, BassBoost, and Spatial Virtualizer directly in your browser. Turn on Live Audio Vibe to hear the real-time EQ filtering!",
      eq_play_btn: 'Play Synth Preview',
      eq_pause_btn: 'Pause Synth',
      roadmap_title: 'Planned Updates & Roadmap',
      roadmap_sub:
        'Continuous improvements crafted to make JRS Media Player even smoother and more customizable.',
      dl_title: 'Ready to Upgrade Your Offline Media Experience?',
      dl_desc:
        'Download JRS Media Player APK for Android. 100% Free, Zero Ads, No Internet Permission Needed.',
      dev_bio:
        'Independent Android & software developer building clean, fast, ad-free tools and media experiences. Creator of JRS Media Player (com.jrs.mediaplayer).',
    },
    bn: {
      nav_features: 'ফিচারসমূহ',
      nav_screenshots: 'স্ক্রিনশট',
      nav_equalizer: '৫-ব্যান্ড EQ',
      nav_roadmap: 'আপডেট',
      nav_developer: 'ডেভেলপার',
      nav_download: 'ডাউনলোড APK',
      hero_badge: 'লোকাল মিডিয়া ইঞ্জিন রেডি • ১০০% অফলাইন • বিজ্ঞাপনমুক্ত',
      hero_desc:
        'অ্যান্ড্রয়েডের জন্য আধুনিক ডার্ক ও নিওন-আমেজযুক্ত সম্পূর্ণ অফলাইন ও ফ্রি মিডিয়া প্লেয়ার। অডিও ও ভিডিও প্লেব্যাক, স্মার্ট লাইব্রেরি, জেসচার কন্ট্রোল এবং শক্তিশালী ৫-ব্যান্ড হার্ডওয়্যার ইকুয়ালাইজার — কোনো প্রকার বিজ্ঞাপন ছাড়াই।',
      pill_free: '১০০% ফ্রি ও বিজ্ঞাপনহীন',
      pill_offline: 'সম্পূর্ণ অফলাইন প্লেয়ার',
      pill_eq: '৫-ব্যান্ড হার্ডওয়্যার EQ',
      hero_download_btn: 'ডাউনলোড JRS APK',
      hero_play_vibe: 'মিউজিক ভাইব চালান',
      hero_pause_vibe: 'মিউজিক থামান',
      float_zero_ads: 'বিজ্ঞাপনমুক্ত • অফলাইন',
      features_title: 'অডিওফাইল ও ভিডিও প্রেমীদের জন্য তৈরি',
      features_sub:
        'JRS Media Player-এর প্রতিটি অংশ তৈরি করা হয়েছে স্মুথ অফলাইন প্লেব্যাক, চোখের জন্য আরামদায়ক ডার্ক নিওন ডিজাইন এবং প্রফেশনাল সাউন্ড টিউনিংয়ের জন্য।',
      f1_title: 'আধুনিক ডার্ক ও নিওন ইউআই',
      f1_desc:
        'গাঢ় ব্যাকগ্রাউন্ডে সায়ান ও নীল-পার্পল অ্যাকসেন্ট কালার, যা চোখে আরাম দেয়। Home, Music, Video ও Settings ট্যাব এবং নিচে মিনি-প্লেয়ার সহ প্রিমিয়াম ফুল-স্ক্রিন Now Playing অভিজ্ঞতা।',
      f2_title: 'Music Library ও স্মার্ট অর্গানাইজেশন',
      f2_desc:
        'অডিও স্ক্যান করে All Songs, Folders, Artists, Albums, Genres এবং ফরম্যাট (AAC, M4A, MP3) অনুযায়ী সাজানো। প্রতিটি গানে Play Next, Add to Queue, Add to Playlist ও View Details অপশন।',
      f3_title: 'Video Library ও জেসচার প্লেব্যাক',
      f3_desc:
        'All Videos, Folders, Recently Played ও Recently Added ট্যাবে লোকাল ভিডিও ব্রাউজ করুন। সার্চ, রেজোলিউশন/সাইজ/ডিউরেশন, ফেভারিট এবং ভলিউম/সিক জেসচার কন্ট্রোল।',
      f4_title: 'Audio Engine ও ৫-ব্যান্ড ইকুয়ালাইজার',
      f4_desc:
        'মিক্সার রেট, কোডেক, স্যাম্পল রেট ও চ্যানেল তথ্য দেখুন। Normal, Classical, Dance, Flat, Folk, Heavy প্রিসেট এবং 60Hz–14kHz ৫-ব্যান্ড EQ, BassBoost ও Spatial Virtualizer।',
      f5_title: 'Appearance ও পার্সোনালাইজেশন',
      f5_desc:
        'অ্যাকসেন্ট কালার, Now Playing অ্যানিমেশন, কাভার আর্ট, কম্প্যাক্ট রো এবং কাস্টম ব্যাকগ্রাউন্ড আর্টওয়ার্ক পরিবর্তন করুন। সাথে থাকছে প্লেব্যাক স্পিড ও স্লিপ টাইমার।',
      f6_title: 'একদম ফ্রি, অফলাইন ও নিরাপদ',
      f6_desc:
        'কোনো প্রকার বিজ্ঞাপন নেই, কোনো ট্র্যাকিং নেই এবং ইন্টারনেট ছাড়াই চলে। আপনার মিউজিক ও ভিডিও সম্পূর্ণ আপনার ডিভাইসেই সুরক্ষিত থাকে।',
      screens_title: 'অ্যাপের আসল স্ক্রিনশট',
      screens_sub:
        'যেকোনো স্ক্রিনশটে ক্লিক করে ডার্ক নিওন ইউআই, মিউজিক-ভিডিও লাইব্রেরি, Now Playing ও সেটিংস বড় করে দেখুন।',
      eq_title: 'ইন্টারেক্টিভ ৫-ব্যান্ড ইকুয়ালাইজার প্রিভিউ',
      eq_sub:
        'ব্রাউজারেই ৫-ব্যান্ড EQ, BassBoost এবং Spatial Virtualizer টেস্ট করুন। Play Synth Preview বাটনে ক্লিক করে রিয়েল-টাইম সাউন্ড পরিবর্তন শুনুন!',
      eq_play_btn: 'সাউন্ড প্রিভিউ চালান',
      eq_pause_btn: 'সাউন্ড থামান',
      roadmap_title: 'পরিকল্পিত আপডেট ও রোডম্যাপ',
      roadmap_sub:
        'JRS Media Player-কে আরও শক্তিশালী ও আকর্ষণীয় করতে নিয়মিত নতুন ফিচার যুক্ত হচ্ছে।',
      dl_title: 'এখনই ডাউনলোড করুন JRS Media Player',
      dl_desc:
        'সম্পূর্ণ ফ্রি, বিজ্ঞাপনহীন ও অফলাইন Android APK। ইনস্টল করে উপভোগ করুন Hi-Fi অডিও ও ভিডিও।',
      dev_bio:
        'স্বতন্ত্র অ্যান্ড্রয়েড ও সফটওয়্যার ডেভেলপার। ফাস্ট, ক্লিন এবং বিজ্ঞাপনমুক্ত অ্যাপ তৈরি করেন। JRS Media Player (com.jrs.mediaplayer)-এর নির্মাতা।',
    },
  };

  let currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const langBtn = document.querySelector('#lang-toggle .lang-badge');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'বাংলা' : 'EN';
    syncAudioButtons();
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'bn' : 'en');
  });

  // ------------------------------------------------------------------------
  // 2. Accent Color Switcher (Audiophile Cyan / Sapphire Blue / Neon Violet)
  // ------------------------------------------------------------------------
  const accentColors = {
    cyan: { main: '#00e5ff', secondary: '#3b82f6' },
    sapphire: { main: '#3b82f6', secondary: '#00e5ff' },
    violet: { main: '#a855f7', secondary: '#00e5ff' },
  };
  let activeAccent = 'cyan';

  document.querySelectorAll('[data-set-accent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const accent = btn.getAttribute('data-set-accent') || 'cyan';
      activeAccent = accent;
      document.documentElement.setAttribute('data-accent', accent);
      document.querySelectorAll('[data-set-accent]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      drawEqCurve();
    });
  });

  // ------------------------------------------------------------------------
  // 3. Mobile Menu Drawer
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileDrawer.hasAttribute('hidden');
    if (isHidden) {
      mobileDrawer.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer.setAttribute('hidden', ''));
  });

  // ------------------------------------------------------------------------
  // 4. Hero Phone Screen Switcher (Auto + Click)
  // ------------------------------------------------------------------------
  const screenTabs = Array.from(document.querySelectorAll('.screen-tab'));
  const heroPhoneImg = document.getElementById('hero-phone-img');
  let activeScreenIdx = 0;

  function setPhoneScreen(idx) {
    if (!screenTabs.length || !heroPhoneImg) return;
    activeScreenIdx = idx % screenTabs.length;
    const tab = screenTabs[activeScreenIdx];
    const src = tab.getAttribute('data-screen');
    if (src) {
      heroPhoneImg.style.opacity = '0.25';
      setTimeout(() => {
        heroPhoneImg.src = src;
        heroPhoneImg.style.opacity = '1';
      }, 140);
    }
    screenTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  }

  screenTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      setPhoneScreen(idx);
    });
  });

  setInterval(() => {
    setPhoneScreen(activeScreenIdx + 1);
  }, 4500);

  // ------------------------------------------------------------------------
  // 5. Wave Divider Bars & Floating Music Notes
  // ------------------------------------------------------------------------
  const waveContainer = document.getElementById('wave-divider-bars');
  if (waveContainer) {
    const count = 44;
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('span');
      const h = 10 + Math.round(Math.sin(i * 0.45) * 12 + 12);
      bar.style.height = `${h}px`;
      bar.style.animationDelay = `${(i * 0.06).toFixed(2)}s`;
      waveContainer.appendChild(bar);
    }
  }

  const notesLayer = document.getElementById('floating-notes');
  const noteChars = ['♪', '♫', '♬', '♩'];
  function spawnFloatingNote() {
    if (!notesLayer || document.hidden) return;
    const note = document.createElement('span');
    note.className = 'music-note';
    note.textContent = noteChars[Math.floor(Math.random() * noteChars.length)];
    note.style.left = `${Math.random() * 96}%`;
    const duration = 7 + Math.random() * 6;
    note.style.animationDuration = `${duration}s`;
    note.style.fontSize = `${14 + Math.random() * 14}px`;
    notesLayer.appendChild(note);
    setTimeout(() => note.remove(), duration * 1000);
  }
  setInterval(spawnFloatingNote, 1100);
  for (let i = 0; i < 4; i++) setTimeout(spawnFloatingNote, i * 350);

  // ------------------------------------------------------------------------
  // 6. Web Audio API Offline Synth + Live 5-Band EQ Engine
  // ------------------------------------------------------------------------
  let audioCtx = null;
  let isPlaying = false;
  let synthTimer = null;
  let masterGain = null;
  let bassFilter = null;
  let eqFilters = [];
  let analyser = null;
  let freqData = null;

  const bandFreqs = [60, 230, 910, 3600, 14000];
  const presets = {
    normal: [2, 1, 0, 3, 4],
    classical: [4, 3, -1, 2, 4],
    dance: [6, 4, 1, 3, 5],
    flat: [0, 0, 0, 0, 0],
    folk: [3, 1, 2, 3, 1],
    heavy: [7, 4, 0, 2, 6],
  };

  let bandValues = [...presets.normal];
  let bassBoostLevel = 65;
  let virtualizerLevel = 50;

  function initAudioEngine() {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.22;

    bassFilter = audioCtx.createBiquadFilter();
    bassFilter.type = 'lowshelf';
    bassFilter.frequency.value = 90;
    bassFilter.gain.value = (bassBoostLevel / 100) * 10;

    eqFilters = bandFreqs.map((freq, idx) => {
      const f = audioCtx.createBiquadFilter();
      f.type = idx === 0 ? 'lowshelf' : idx === bandFreqs.length - 1 ? 'highshelf' : 'peaking';
      f.frequency.value = freq;
      f.Q.value = 1.1;
      f.gain.value = bandValues[idx];
      return f;
    });

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    // Chain: bassFilter -> eq0 -> eq1 -> eq2 -> eq3 -> eq4 -> masterGain -> analyser -> destination
    let node = bassFilter;
    eqFilters.forEach((f) => {
      node.connect(f);
      node = f;
    });
    node.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
  }

  function playSynthStep(step) {
    if (!audioCtx || !isPlaying) return;
    const now = audioCtx.currentTime;
    const chord = [130.81, 164.81, 196.0, 246.94, 293.66]; // Cmaj9 dreamy neon chord
    const bassNotes = [65.41, 65.41, 73.42, 82.41];

    // Warm Pad Pluck
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = step % 2 === 0 ? 'triangle' : 'sine';
    const noteFreq = chord[step % chord.length] * (step % 8 === 7 ? 2 : 1);
    osc.frequency.setValueAtTime(noteFreq, now);

    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

    osc.connect(env);
    env.connect(bassFilter);
    osc.start(now);
    osc.stop(now + 0.48);

    // Sub Bass Pulse every 2 steps
    if (step % 2 === 0) {
      const sub = audioCtx.createOscillator();
      const subEnv = audioCtx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(bassNotes[(step / 2) % bassNotes.length], now);
      subEnv.gain.setValueAtTime(0.001, now);
      subEnv.gain.exponentialRampToValueAtTime(0.42, now + 0.03);
      subEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      sub.connect(subEnv);
      subEnv.connect(bassFilter);
      sub.start(now);
      sub.stop(now + 0.44);
    }
  }

  function syncAudioButtons() {
    const heroBtnLabel = document.getElementById('synth-label');
    const heroIcon = document.getElementById('synth-icon');
    const eqText = document.getElementById('eq-audio-text');
    const eqIcon = document.getElementById('eq-audio-icon');
    const fpToggle = document.getElementById('fp-toggle');
    const fpStatus = document.getElementById('fp-status');
    const fpWrap = document.getElementById('floating-player');

    if (isPlaying) {
      if (heroBtnLabel) heroBtnLabel.textContent = i18n[currentLang].hero_pause_vibe;
      if (heroIcon) heroIcon.textContent = '❚❚';
      if (eqText) eqText.textContent = i18n[currentLang].eq_pause_btn;
      if (eqIcon) eqIcon.textContent = '❚❚';
      if (fpToggle) fpToggle.textContent = '❚❚';
      if (fpStatus) fpStatus.textContent = 'Playing Neon Synth • Live EQ';
      fpWrap?.classList.add('playing');
    } else {
      if (heroBtnLabel) heroBtnLabel.textContent = i18n[currentLang].hero_play_vibe;
      if (heroIcon) heroIcon.textContent = '▶';
      if (eqText) eqText.textContent = i18n[currentLang].eq_play_btn;
      if (eqIcon) eqIcon.textContent = '▶';
      if (fpToggle) fpToggle.textContent = '▶';
      if (fpStatus) fpStatus.textContent = 'Offline Web Synth • Tap Play';
      fpWrap?.classList.remove('playing');
    }
  }

  function toggleSynth() {
    initAudioEngine();
    if (!audioCtx) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isPlaying = !isPlaying;
    if (isPlaying) {
      let step = 0;
      playSynthStep(step++);
      synthTimer = setInterval(() => playSynthStep(step++), 260);
    } else {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    syncAudioButtons();
  }

  document.getElementById('hero-synth-btn')?.addEventListener('click', toggleSynth);
  document.getElementById('eq-audio-btn')?.addEventListener('click', toggleSynth);
  document.getElementById('fp-toggle')?.addEventListener('click', toggleSynth);

  // ------------------------------------------------------------------------
  // 7. Equalizer Sliders, Presets & Frequency Response Curve
  // ------------------------------------------------------------------------
  const eqSliders = Array.from(document.querySelectorAll('.eq-slider'));
  const eqCurveCanvas = document.getElementById('eq-curve-canvas');
  const eqCtx = eqCurveCanvas?.getContext('2d');

  function updateEqAudioNodes() {
    if (bassFilter) {
      bassFilter.gain.value = (bassBoostLevel / 100) * 10;
    }
    eqFilters.forEach((f, idx) => {
      f.gain.value = bandValues[idx];
    });
  }

  function drawEqCurve() {
    if (!eqCtx || !eqCurveCanvas) return;
    const w = eqCurveCanvas.width;
    const h = eqCurveCanvas.height;
    const colors = accentColors[activeAccent];

    eqCtx.clearRect(0, 0, w, h);

    // Subtle grid
    eqCtx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    eqCtx.lineWidth = 1;
    for (let y = 25; y < h; y += 30) {
      eqCtx.beginPath();
      eqCtx.moveTo(0, y);
      eqCtx.lineTo(w, y);
      eqCtx.stroke();
    }

    const points = bandValues.map((val, i) => {
      const x = 60 + (i * (w - 120)) / (bandValues.length - 1);
      const norm = (val + 12) / 24;
      const y = h - 22 - norm * (h - 44);
      return { x, y };
    });

    // Area gradient
    const grad = eqCtx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, colors.main);
    grad.addColorStop(1, colors.secondary);

    eqCtx.beginPath();
    eqCtx.moveTo(0, points[0].y);
    for (let i = 0; i < points.length; i++) {
      if (i === 0) {
        eqCtx.lineTo(points[0].x, points[0].y);
      } else {
        const prev = points[i - 1];
        const curr = points[i];
        const cx = (prev.x + curr.x) / 2;
        eqCtx.bezierCurveTo(cx, prev.y, cx, curr.y, curr.x, curr.y);
      }
    }
    eqCtx.lineTo(w, points[points.length - 1].y);

    eqCtx.strokeStyle = grad;
    eqCtx.lineWidth = 3.5;
    eqCtx.shadowColor = colors.main;
    eqCtx.shadowBlur = 14;
    eqCtx.stroke();
    eqCtx.shadowBlur = 0;

    // Fill under curve
    eqCtx.lineTo(w, h);
    eqCtx.lineTo(0, h);
    eqCtx.closePath();
    const fillGrad = eqCtx.createLinearGradient(0, 0, 0, h);
    fillGrad.addColorStop(0, `${colors.main}44`);
    fillGrad.addColorStop(1, 'transparent');
    eqCtx.fillStyle = fillGrad;
    eqCtx.fill();

    // Nodes
    points.forEach((pt) => {
      eqCtx.beginPath();
      eqCtx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      eqCtx.fillStyle = '#050911';
      eqCtx.fill();
      eqCtx.lineWidth = 3;
      eqCtx.strokeStyle = colors.main;
      eqCtx.stroke();
    });
  }

  function applyPreset(name) {
    const vals = presets[name] || presets.normal;
    bandValues = [...vals];
    eqSliders.forEach((slider, idx) => {
      slider.value = vals[idx];
      const lbl = document.querySelector(`[data-db-for="${idx}"]`);
      if (lbl) lbl.textContent = `${vals[idx] >= 0 ? '+' : ''}${vals[idx]} dB`;
    });
    updateEqAudioNodes();
    drawEqCurve();
  }

  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      applyPreset(chip.getAttribute('data-preset'));
    });
  });

  eqSliders.forEach((slider) => {
    slider.addEventListener('input', () => {
      const idx = Number(slider.getAttribute('data-band'));
      const val = Number(slider.value);
      bandValues[idx] = val;
      const lbl = document.querySelector(`[data-db-for="${idx}"]`);
      if (lbl) lbl.textContent = `${val >= 0 ? '+' : ''}${val} dB`;
      document.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('active'));
      updateEqAudioNodes();
      drawEqCurve();
    });
  });

  document.getElementById('bass-slider')?.addEventListener('input', (e) => {
    bassBoostLevel = Number(e.target.value);
    const el = document.getElementById('bass-val');
    if (el) el.textContent = `${bassBoostLevel}%`;
    updateEqAudioNodes();
  });

  document.getElementById('virt-slider')?.addEventListener('input', (e) => {
    virtualizerLevel = Number(e.target.value);
    const el = document.getElementById('virt-val');
    if (el) el.textContent = `${virtualizerLevel}%`;
  });

  drawEqCurve();

  // ------------------------------------------------------------------------
  // 8. Canvas Animations: Background Neon Waves + Hero Spectrum Bars
  // ------------------------------------------------------------------------
  const bgCanvas = document.getElementById('bg-music-canvas');
  const bgCtx = bgCanvas?.getContext('2d');
  const heroSpecCanvas = document.getElementById('hero-spectrum-canvas');
  const specCtx = heroSpecCanvas?.getContext('2d');

  function resizeBgCanvas() {
    if (!bgCanvas) return;
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeBgCanvas);
  resizeBgCanvas();

  let tick = 0;
  function renderCanvases() {
    tick += 0.025;
    const colors = accentColors[activeAccent];

    // Live audio level energy
    let energy = 0.25;
    if (isPlaying && analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      for (let i = 0; i < freqData.length; i++) sum += freqData[i];
      energy = 0.25 + (sum / (freqData.length * 255)) * 1.15;
    }

    // 1) Background Ambient Soundwaves
    if (bgCtx && bgCanvas) {
      const w = bgCanvas.width;
      const h = bgCanvas.height;
      bgCtx.clearRect(0, 0, w, h);

      for (let wave = 0; wave < 3; wave++) {
        bgCtx.beginPath();
        const baseY = h * (0.34 + wave * 0.16);
        for (let x = 0; x <= w; x += 24) {
          const amp = (22 + wave * 12) * energy;
          const y = baseY + Math.sin(x * 0.0045 + tick + wave * 1.4) * amp;
          if (x === 0) bgCtx.moveTo(x, y);
          else bgCtx.lineTo(x, y);
        }
        bgCtx.strokeStyle = wave % 2 === 0 ? `${colors.main}18` : `${colors.secondary}16`;
        bgCtx.lineWidth = 1.6;
        bgCtx.stroke();
      }
    }

    // 2) Hero Spectrum Bars
    if (specCtx && heroSpecCanvas) {
      const w = heroSpecCanvas.width;
      const h = heroSpecCanvas.height;
      specCtx.clearRect(0, 0, w, h);

      const barCount = 42;
      const gap = 5;
      const barW = (w - gap * (barCount - 1)) / barCount;

      const grad = specCtx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, colors.secondary);
      grad.addColorStop(1, colors.main);
      specCtx.fillStyle = grad;

      for (let i = 0; i < barCount; i++) {
        let ratio;
        if (isPlaying && freqData) {
          const val = freqData[Math.min(i, freqData.length - 1)] || 0;
          ratio = Math.max(0.12, val / 255);
        } else {
          ratio =
            0.2 +
            0.35 * Math.abs(Math.sin(tick * 1.4 + i * 0.32)) +
            0.18 * Math.abs(Math.cos(tick * 0.9 - i * 0.2));
        }
        const barH = Math.max(6, ratio * (h - 8));
        const x = i * (barW + gap);
        const y = h - barH;
        specCtx.beginPath();
        specCtx.roundRect(x, y, barW, barH, 3);
        specCtx.fill();
      }
    }

    requestAnimationFrame(renderCanvases);
  }
  requestAnimationFrame(renderCanvases);

  // ------------------------------------------------------------------------
  // 9. Screenshot Lightbox
  // ------------------------------------------------------------------------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-lightbox');
      const cap = card.getAttribute('data-caption') || '';
      if (lightboxImg) lightboxImg.src = src;
      if (lightboxCaption) lightboxCaption.textContent = cap;
      lightbox?.removeAttribute('hidden');
    });
  });

  const closeLightbox = () => lightbox?.setAttribute('hidden', '');
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);

  // ------------------------------------------------------------------------
  // 10. Smart APK Download Handler (Direct APK if present, else Release Guide)
  // ------------------------------------------------------------------------
  const dlModal = document.getElementById('download-modal');
  const dlBody = document.getElementById('dl-modal-body');

  async function handleApkDownload() {
    let apkReady = false;
    try {
      const res = await fetch(APK_RELATIVE_PATH, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        apkReady = true;
      }
    } catch (_) {
      apkReady = false;
    }

    if (apkReady) {
      const link = document.createElement('a');
      link.href = APK_RELATIVE_PATH;
      link.download = 'JRS-Media-Player-v1.0.0.apk';
      document.body.appendChild(link);
      link.click();
      link.remove();

      if (dlBody) {
        dlBody.innerHTML = `
          <p>Your download of <strong>JRS-Media-Player-v1.0.0.apk</strong> has started!</p>
          <div class="dl-code-box">Package: com.jrs.mediaplayer<br/>Status: 100% Free • Zero Ads • Offline</div>
          <p>If the download did not start automatically, click the button below:</p>
          <a href="${APK_RELATIVE_PATH}" download="JRS-Media-Player-v1.0.0.apk" class="btn btn-primary" style="width:100%; justify-content:center;">Direct APK Download</a>
        `;
      }
      dlModal?.removeAttribute('hidden');
    } else {
      if (dlBody) {
        dlBody.innerHTML = `
          <p>To activate instant direct APK downloads on your GitHub Pages site, upload your built APK file to the repository at:</p>
          <div class="dl-code-box">${APK_RELATIVE_PATH}</div>
          <p>You can also publish it under GitHub Releases on <strong>@jakariya41jr</strong>.</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="${GITHUB_RELEASES_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1; justify-content:center;">Open GitHub (@jakariya41jr)</a>
            <a href="https://jakariya41jr.xyz" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="flex:1; justify-content:center;">jakariya41jr.xyz</a>
          </div>
        `;
      }
      dlModal?.removeAttribute('hidden');
    }
  }

  document.querySelectorAll('.js-download-trigger').forEach((btn) => {
    btn.addEventListener('click', handleApkDownload);
  });

  const closeDlModal = () => dlModal?.setAttribute('hidden', '');
  document.getElementById('dl-close')?.addEventListener('click', closeDlModal);
  document.getElementById('dl-backdrop')?.addEventListener('click', closeDlModal);

  // ------------------------------------------------------------------------
  // 11. Scroll Reveal Observer & Footer Year
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

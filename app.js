/* 一盏自习室 · 个人专注计时与本地小屋
 * 所有记录都在 localStorage，不上传。
 */
(function () {
  'use strict';

  const Art = window.YizhanArt;
  const STORAGE_KEY = 'yizhan-study-room-v1';
  const RING_CIRCUMFERENCE = 2 * Math.PI * 104;
  const MINUTE_OPTIONS = [25, 45, 60, 90];
  const GOAL_TEXT_MAX = 40;
  const GOAL_MAX_ITEMS = 20;
  const SOUND_NAMES = { off: '安静', rain: '雨夜', fire: '炉火', waves: '海浪', forest: '林间', cafe: '咖啡馆', white: '柔白' };
  const AMBIENT_KINDS = ['rain', 'fire', 'waves', 'forest', 'cafe', 'white'];
  const SOUND_START_TOASTS = {
    rain: '窗外的小雨声，轻轻响起来了。',
    fire: '炉火噼啪，屋里更暖了一点。',
    waves: '海浪慢慢推上岸，跟着呼吸放松一点。',
    forest: '风穿过树叶，远处偶尔传来一声鸟鸣。',
    cafe: '咖啡店的低声絮语里，偶尔有杯碟轻碰。',
    white: '柔柔的白噪音铺开了，把杂念盖住一点。'
  };
  const ROOM_THEMES = {
    rain: {
      name: '雨夜自习室', label: '雨夜场', caption: '今晚的灯，为你留着',
      desc: '一间暖色的书房，窗外下着夜雨。六位小人在书桌前安静学习，你的小人也坐在屋里。'
    },
    fire: {
      name: '炉火自习室', label: '炉火场', caption: '炉火噼啪，把夜烘得软软的',
      desc: '暖色的书房里，右侧立着一座从地面接到屋顶的砖砌壁炉，炉膛里跳着橘色的火焰，烟道一路向上。'
    },
    waves: {
      name: '听海自习室', label: '听海场', caption: '潮汐慢慢，陪你坐一会儿',
      desc: '月光洒在海面，远处有一叶小帆，海浪一层层漫上来又退去。'
    },
    forest: {
      name: '林间自习室', label: '林间场', caption: '风穿过树叶，鸟在远处应和',
      desc: '清晨的阳光穿过两棵树的绿荫，洒下几条暖暖的光，林间有小鸟和飘叶。'
    },
    cafe: {
      name: '咖啡馆自习室', label: '咖啡馆', caption: '杯碟轻碰，暖灯留在这张桌边',
      desc: '窗里是暖黄色的壁灯、CAFÉ 小招牌和柔和的暖光斑，像一间安静的咖啡馆。'
    },
    white: {
      name: '柔白自习室', label: '柔白场', caption: '风声轻轻，把心放安静',
      desc: '浅蓝的晨光穿过白纱帘，几朵云和蒲公英被微风轻轻吹过窗前。'
    }
  };
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const els = {
    roomSvg: $('#roomSvg'),
    seatsLayer: null,
    roomStage: $('#roomStage'),
    sidePanel: $('#sidePanel'),
    idleView: $('#idleView'),
    activeView: $('#activeView'),
    greetingTitle: $('#greetingTitle'),
    greetName: $('#greetName'),
    startForm: $('#startForm'),
    taskInput: $('#taskInput'),
    quickTasks: $('.quick-tasks'),
    durationOptions: $('#durationOptions'),
    startDuration: $('#startDuration'),
    activeTask: $('#activeTask'),
    timerRing: $('#timerRing'),
    ringProgress: $('#ringProgress'),
    timerLabel: $('#timerLabel'),
    timerDisplay: $('#timerDisplay'),
    timerHint: $('#timerHint'),
    activeEyebrow: $('#activeEyebrow'),
    activeWhisper: $('#activeWhisper'),
    pauseBtn: $('#pauseBtn'),
    pauseBtnText: $('#pauseBtnText'),
    endBtn: $('#endBtn'),
    focusFootText: $('#focusFootText'),
    roomSceneLabel: $('#roomSceneLabel'),
    roomCaptionText: $('#roomCaptionText'),
    todayTop: $('#todayTop'),
    statToday: $('#statToday'),
    statStreak: $('#statStreak'),
    statTotal: $('#statTotal'),
    buddyChips: $('#buddyChips'),
    roomPresence: $('#roomPresence'),
    soundBtn: $('#soundBtn'),
    pipBtn: $('#pipBtn'),
    phoneBtn: $('#phoneBtn'),
    fullBtn: $('#fullBtn'),
    settingsBtn: $('#settingsBtn'),
    todayPill: $('#todayPill'),
    goalsSection: $('#goalsSection'),
    goalsProgress: $('#goalsProgress'),
    goalsDone: $('#goalsDone'),
    goalsTotal: $('#goalsTotal'),
    goalsSummary: $('#goalsSummary'),
    goalsMeterFill: $('#goalsMeterFill'),
    goalsEmpty: $('#goalsEmpty'),
    goalList: $('#goalList'),
    goalForm: $('#goalForm'),
    goalInput: $('#goalInput'),
    toastRoot: $('#toastRoot'),
    settingsDialog: $('#settingsDialog'),
    settingsForm: $('#settingsForm'),
    nameInput: $('#nameInput'),
    avatarPicker: $('#avatarPicker'),
    volumeRange: $('#volumeRange'),
    volumeOutput: $('#volumeOutput'),
    resetDataBtn: $('#resetDataBtn'),
    endDialog: $('#endDialog'),
    endDescription: $('#endDescription'),
    keepGoingBtn: $('#keepGoingBtn'),
    confirmEndBtn: $('#confirmEndBtn'),
    celebrateDialog: $('#celebrateDialog'),
    celebrateSub: $('#celebrateSub'),
    celebrateTask: $('#celebrateTask'),
    celebrateToday: $('#celebrateToday'),
    againSub: $('#againSub'),
    restBtn: $('#restBtn'),
    againBtn: $('#againBtn'),
    laterBtn: $('#laterBtn'),
    confetti: $('#confetti'),
    historyDialog: $('#historyDialog'),
    historyTotal: $('#historyTotal'),
    historyRounds: $('#historyRounds'),
    historyBestStreak: $('#historyBestStreak'),
    historyPrevMonth: $('#historyPrevMonth'),
    historyNextMonth: $('#historyNextMonth'),
    historyTodayBtn: $('#historyTodayBtn'),
    historyMonthLabel: $('#historyMonthLabel'),
    historyCalendar: $('#historyCalendar'),
    dayDetailDate: $('#dayDetailDate'),
    dayDetailHeading: $('#dayDetailHeading'),
    dayTodayBadge: $('#dayTodayBadge'),
    dayDetailMinutes: $('#dayDetailMinutes'),
    dayDetailUnit: $('#dayDetailUnit'),
    dayDetailCount: $('#dayDetailCount'),
    dayDetailRounds: $('#dayDetailRounds'),
    dayDetailList: $('#dayDetailList'),
    phoneDialog: $('#phoneDialog'),
    phoneSub: $('#phoneSub'),
    phoneLoading: $('#phoneLoading'),
    phoneReady: $('#phoneReady'),
    phoneQr: $('#phoneQr'),
    phoneUrl: $('#phoneUrl'),
    phoneNetworkLabel: $('#phoneNetworkLabel'),
    phoneNetworkNote1: $('#phoneNetworkNote1'),
    phoneNetworkNote2: $('#phoneNetworkNote2'),
    phoneReadyBadgeText: $('#phoneReadyBadgeText'),
    phoneReadyTip: $('#phoneReadyTip'),
    phoneOther: $('#phoneOther'),
    copyPhoneUrl: $('#copyPhoneUrl'),
    phoneNotice: $('#phoneNotice'),
    phoneNoticeTitle: $('#phoneNoticeTitle'),
    phoneNoticeText: $('#phoneNoticeText'),
    phoneFootnote: $('#phoneFootnote')
  };

  /* ---------- 小工具 ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const randInt = (min, max) => Math.floor(min + Math.random() * (max - min + 1));

  function localDayKey(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dayKeyOffset(dayKey, amount) {
    const d = new Date(`${dayKey}T12:00:00`);
    d.setDate(d.getDate() + amount);
    return localDayKey(d.getTime());
  }
  function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
  }
  function formatDurationShort(seconds) {
    const s = Math.max(0, Math.round(seconds));
    if (s < 60) return `${s} 秒`;
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r === 0 ? `${m} 分钟` : `${m} 分 ${r} 秒`;
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return `round-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  /* ---------- 状态 ---------- */
  function defaultState() {
    return {
      version: 1,
      profile: { name: 'Destiny', avatar: 'maple' },
      settings: { sound: 'off', lastSound: 'rain', volume: 0.45 },
      seatId: 'front3',
      draft: { task: '', minutes: 25 },
      goals: { date: localDayKey(Date.now()), items: [] },
      sessions: [],
      active: null
    };
  }

  function normalizeState(raw) {
    const def = defaultState();
    if (!raw || typeof raw !== 'object') return def;
    const out = defaultState();
    out.profile.name = String(raw.profile && raw.profile.name || def.profile.name).trim().slice(0, 12) || def.profile.name;
    out.profile.avatar = raw.profile && Art.LOOKS[raw.profile.avatar] && Art.PICKER_IDS.includes(raw.profile.avatar) ? raw.profile.avatar : def.profile.avatar;
    const s = raw.settings || {};
    out.settings.sound = ['off', ...AMBIENT_KINDS].includes(s.sound) ? s.sound : 'off';
    out.settings.lastSound = AMBIENT_KINDS.includes(s.lastSound) ? s.lastSound : 'rain';
    out.settings.volume = typeof s.volume === 'number' && isFinite(s.volume) ? clamp(s.volume, 0, 1) : def.settings.volume;
    const occupiedByNpc = Art.NPC_DEFS.map((n) => n.seat);
    out.seatId = Art.SEATS.some((seat) => seat.id === raw.seatId) && !occupiedByNpc.includes(raw.seatId) ? raw.seatId : def.seatId;
    const d = raw.draft || {};
    out.draft.task = typeof d.task === 'string' ? d.task.slice(0, 32) : '';
    out.draft.minutes = MINUTE_OPTIONS.includes(Number(d.minutes)) ? Number(d.minutes) : 25;
    const g = raw.goals;
    if (g && g.date === out.goals.date && Array.isArray(g.items)) {
      const seenGoalIds = new Set();
      g.items.slice(0, GOAL_MAX_ITEMS).forEach((item) => {
        if (!item || typeof item !== 'object' || typeof item.text !== 'string') return;
        const text = item.text.replace(/\s+/g, ' ').trim().slice(0, GOAL_TEXT_MAX);
        if (!text) return;
        let id = typeof item.id === 'string' && item.id ? item.id.slice(0, 80) : makeId();
        while (seenGoalIds.has(id)) id = makeId();
        seenGoalIds.add(id);
        out.goals.items.push({ id, text, done: item.done === true });
      });
    }
    const sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
    out.sessions = sessions.filter((item) => item && typeof item === 'object' && Number.isFinite(item.focusedSec) && Number.isFinite(item.endedAt) && item.focusedSec > 0).map((item) => ({
      id: typeof item.id === 'string' ? item.id : makeId(),
      kind: 'focus',
      task: typeof item.task === 'string' && item.task.trim() ? item.task.trim().slice(0, 32) : '专注一会儿',
      plannedSec: Number.isFinite(item.plannedSec) ? Math.max(1, item.plannedSec) : Math.round(item.focusedSec),
      focusedSec: Math.max(1, Math.round(item.focusedSec)),
      startedAt: Number.isFinite(item.startedAt) ? item.startedAt : item.endedAt - item.focusedSec * 1000,
      endedAt: item.endedAt,
      completed: !!item.completed
    }));
    const a = raw.active;
    if (a && (a.kind === 'focus' || a.kind === 'break') && Number.isFinite(a.plannedSec) && a.plannedSec > 0 && a.plannedSec <= 86400 && (a.status === 'running' || a.status === 'paused')) {
      const validRun = a.status === 'running' ? Number.isFinite(a.startedAt) && a.startedAt <= Date.now() + 60000 : true;
      if (validRun) {
        out.active = {
          kind: a.kind,
          task: a.kind === 'break' ? '休息一下' : (typeof a.task === 'string' && a.task.trim() ? a.task.trim().slice(0, 32) : '专注一会儿'),
          plannedSec: Math.round(a.plannedSec),
          startedAt: Number.isFinite(a.startedAt) ? a.startedAt : Date.now(),
          firstStartedAt: Number.isFinite(a.firstStartedAt) ? a.firstStartedAt : (Number.isFinite(a.startedAt) ? a.startedAt : Date.now()),
          elapsedBefore: Number.isFinite(a.elapsedBefore) ? Math.max(0, a.elapsedBefore) : 0,
          status: a.status
        };
        if (out.active.elapsedBefore >= out.active.plannedSec) out.active = null;
      }
    }
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return normalizeState(JSON.parse(raw));
    } catch (error) {
      console.warn('读取记录失败，已使用新的小屋。', error);
      return defaultState();
    }
  }

  let saveFailed = false;
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveFailed = false;
    } catch (error) {
      if (!saveFailed) {
        saveFailed = true;
        showToast('这个浏览器没有允许保存本地记录，刷新后可能会丢失。');
      }
      console.warn('保存记录失败', error);
    }
  }

  let state = loadState();
  let pip = null;
  let lastDone = null;
  let editingGoalId = null;
  let historyYear = new Date().getFullYear();
  let historyMonth = new Date().getMonth();
  let historySelectedKey = localDayKey(Date.now());

  /* ---------- 本地学伴（仅用于画面氛围，不是真实联网用户） ---------- */
  let companions = [];
  let lastCompanionTick = Date.now();
  function resetCompanions() {
    companions = Art.NPC_DEFS.map((npc) => ({
      ...npc,
      state: npc.focusSec > 0 ? 'focus' : 'break',
      remaining: npc.focusSec > 0 ? npc.focusSec : npc.breakSec
    }));
    lastCompanionTick = Date.now();
  }
  resetCompanions();

  /* ---------- 声音：本地录制的环境音与完成提示音 ---------- */
  // 环境音全部是带出处的 CC0 真实录音，不再用噪声滤镜合成。
  // 优先播放无缝 Opus 循环；不支持 Opus 的浏览器回退到 AAC / 无损 FLAC。
  // 录音统一在约 -27 LUFS，播放时再留出约 -2 dB 余量，默认音量不会抢注意力。
  const SOUND_MASTER_TRIM = 0.78;
  const SOUND_ASSET_VERSION = '1226-repaired';
  const SOUND_FILES = {
    rain: { primary: `audio/rain.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/rain.m4a?v=${SOUND_ASSET_VERSION}` },
    fire: { primary: `audio/fire.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/fire.m4a?v=${SOUND_ASSET_VERSION}` },
    waves: { primary: `audio/waves.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/waves.m4a?v=${SOUND_ASSET_VERSION}` },
    forest: { primary: `audio/forest.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/forest.m4a?v=${SOUND_ASSET_VERSION}` },
    cafe: { primary: `audio/cafe.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/cafe.m4a?v=${SOUND_ASSET_VERSION}` },
    white: { primary: `audio/white.ogg?v=${SOUND_ASSET_VERSION}`, fallback: `audio/white.flac?v=${SOUND_ASSET_VERSION}` }
  };

  const Sound = (function () {
    let ctx = null;
    const players = {};
    let activeKind = 'off';
    let activeAudio = null;
    let activeVolume = 0.45;
    let transitionId = 0;
    const supportsOpus = (function () {
      try {
        const probe = document.createElement('audio');
        return !!(probe.canPlayType && probe.canPlayType('audio/ogg; codecs="opus"') !== '');
      } catch (error) { return false; }
    })();

    function ensure() {
      // AudioContext 现在只负责计时完成的短提示音；环境音由下面的 Audio 元素播放。
      if (ctx) {
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return true;
      } catch (error) {
        console.warn('提示音初始化失败', error);
        ctx = null;
        return false;
      }
    }

    function fade(audio, target, duration) {
      if (!audio) return;
      if (audio._yizhanFade) clearInterval(audio._yizhanFade);
      const token = (audio._yizhanFadeToken || 0) + 1;
      audio._yizhanFadeToken = token;
      const to = clamp(target, 0, 1);
      const from = clamp(Number(audio.volume) || 0, 0, 1);
      if (!duration || from === to) {
        audio.volume = to;
        audio._yizhanFade = null;
        return;
      }
      const startedAt = performance.now();
      audio._yizhanFade = setInterval(() => {
        if (audio._yizhanFadeToken !== token) return;
        const p = Math.min(1, (performance.now() - startedAt) / duration);
        const eased = p * p * (3 - 2 * p);
        audio.volume = clamp(from + (to - from) * eased, 0, 1);
        if (p >= 1) {
          clearInterval(audio._yizhanFade);
          audio._yizhanFade = null;
        }
      }, 30);
    }

    function getPlayer(kind) {
      if (players[kind]) return players[kind];
      const spec = SOUND_FILES[kind];
      if (!spec) return null;
      const audio = new Audio();
      audio.preload = 'auto';
      audio.loop = true;
      audio.volume = 0;
      audio.setAttribute('playsinline', '');
      audio.src = supportsOpus ? spec.primary : spec.fallback;
      audio.addEventListener('error', () => {
        console.warn('环境音加载失败：' + kind);
      });
      players[kind] = audio;
      return audio;
    }

    function start(kind, volume) {
      const audio = getPlayer(kind);
      if (!audio) return false;
      ensure();
      const targetVolume = clamp(Number(volume) || 0, 0, 1);
      const wasActive = activeAudio === audio;
      activeKind = kind;
      activeVolume = targetVolume;
      activeAudio = audio;
      const id = ++transitionId;

      Object.keys(players).forEach((key) => {
        const other = players[key];
        if (other === audio) return;
        fade(other, 0, 220);
        setTimeout(() => {
          if (activeAudio !== other) {
            other.pause();
            try { other.currentTime = 0; } catch (error) { /* 尚未加载元数据 */ }
          }
        }, 250);
      });

      // 轻淡入，不直接从有到无地砸出声音；同一段继续播放时只调整音量。
      if (!wasActive) audio.volume = 0;
      const playing = audio.play();
      if (playing && typeof playing.catch === 'function') {
        playing.catch((error) => {
          if (error && (error.name === 'AbortError' || error.name === 'NotAllowedError')) return;
          console.warn('环境音播放失败：' + kind, error && error.message);
        });
      }
      fade(audio, targetVolume * SOUND_MASTER_TRIM, wasActive ? 120 : 480);
      return true;
    }

    function stop() {
      transitionId++;
      activeKind = 'off';
      const old = activeAudio;
      activeAudio = null;
      if (!old) return;
      fade(old, 0, 200);
      setTimeout(() => {
        if (activeAudio !== old) {
          old.pause();
          try { old.currentTime = 0; } catch (error) { /* 尚未加载元数据 */ }
        }
      }, 230);
    }

    function setVolume(volume) {
      activeVolume = clamp(Number(volume) || 0, 0, 1);
      if (activeAudio) fade(activeAudio, activeVolume * SOUND_MASTER_TRIM, 100);
    }

    function preload(kinds) {
      (kinds || AMBIENT_KINDS).forEach((kind) => {
        const audio = getPlayer(kind);
        if (audio && audio.preload !== 'none') {
          try { audio.load(); } catch (error) { /* 浏览器会按需加载 */ }
        }
      });
    }

    function chime(kind) {
      // 若页面是在计时的途中重新打开的，第一个手势之前浏览器还不允许发声，此时安静地跳过提示音
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const notes = kind === 'break' ? [523.25, 659.25] : [659.25, 783.99, 1046.5];
      const t0 = ctx.currentTime + 0.05;
      notes.forEach((freq, index) => {
        const startAt = t0 + index * 0.16;
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        osc2.type = 'triangle'; osc2.frequency.value = freq * 2.003;
        const g2 = ctx.createGain(); g2.gain.value = 0.12;
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.16, startAt + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.5);
        osc.connect(gain); osc2.connect(g2); g2.connect(gain); gain.connect(ctx.destination);
        osc.start(startAt); osc2.start(startAt);
        osc.stop(startAt + 1.6); osc2.stop(startAt + 1.6);
      });
    }

    return { ensure, start, stop, chime, setVolume, preload };
  })();

  let wakeLock = null;
  async function acquireWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } catch (error) { /* 不支持或被浏览器省电策略拒绝时静默忽略 */ }
  }
  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release().catch(() => {});
      wakeLock = null;
    }
  }

  /* ---------- 时间与统计 ---------- */
  function activeElapsedMs(active, now) {
    if (!active) return 0;
    const running = active.status === 'running' ? Math.max(0, now - active.startedAt) : 0;
    return active.elapsedBefore * 1000 + running;
  }

  function stats() {
    const sessions = state.sessions.slice().sort((a, b) => a.endedAt - b.endedAt);
    const today = localDayKey(Date.now());
    let todaySec = 0;
    let totalSec = 0;
    let rounds = 0;
    const days = new Set();
    sessions.forEach((session) => {
      totalSec += session.focusedSec;
      if (localDayKey(session.endedAt) === today) todaySec += session.focusedSec;
      if (session.completed) rounds++;
      days.add(localDayKey(session.endedAt));
    });
    const sortedDays = Array.from(days).sort();
    let bestStreak = 0;
    let run = 0;
    let previous = null;
    sortedDays.forEach((day) => {
      run = previous && dayKeyOffset(previous, 1) === day ? run + 1 : 1;
      bestStreak = Math.max(bestStreak, run);
      previous = day;
    });
    let cursor = days.has(today) ? today : dayKeyOffset(today, -1);
    let streak = 0;
    while (days.has(cursor)) {
      streak++;
      cursor = dayKeyOffset(cursor, -1);
    }
    return {
      todaySec, totalSec, rounds, bestStreak, streak,
      todayMinutes: Math.floor(todaySec / 60),
      totalMinutes: Math.floor(totalSec / 60)
    };
  }

  function greetingWord() {
    const hour = new Date().getHours();
    if (hour >= 23 || hour < 5) return '夜深了';
    if (hour < 9) return '早上好';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  }

  /* ---------- 场景渲染 ---------- */
  function selfState() {
    const a = state.active;
    if (!a) return 'ready';
    if (a.kind === 'break') return 'break';
    return a.status === 'paused' ? 'paused' : 'focus';
  }

  function selfBubbleText(now) {
    const a = state.active;
    if (!a) return '在位 · 等你开始';
    const leftSec = Math.max(0, a.plannedSec - activeElapsedMs(a, now) / 1000);
    if (a.kind === 'break') return `歇一会儿 · ${formatClock(leftSec)}`;
    if (a.status === 'paused') return `暂停中 · ${formatClock(leftSec)}`;
    return `专注中 · ${formatClock(leftSec)}`;
  }

  function occupantForSeat(seat) {
    if (seat.id === state.seatId) {
      return { kind: 'self', name: state.profile.name, look: state.profile.avatar, state: selfState(), prop: 'book' };
    }
    const npc = companions.find((item) => item.seat === seat.id);
    if (npc) return { kind: 'npc', name: npc.name, look: npc.look, state: npc.state, prop: npc.prop };
    return null;
  }

  function renderSeats() {
    if (!els.seatsLayer) return;
    const occupants = Art.SEATS.map((seat) => {
      const who = occupantForSeat(seat);
      if (who && who.kind === 'self') who.bubble = selfBubbleText(Date.now());
      return { seat, who };
    });
    // 每一排先画完整的人和桌子，再统一补上这一排的杯子，避免右边同桌的桌面盖住左边人的杯柄。
    els.seatsLayer.innerHTML = ['back', 'front'].map((row) => {
      const line = occupants.filter((item) => item.seat.row === row);
      return line.map((item) => Art.seatMarkup(item.seat, item.who, true, { mug: false })).join('')
        + line.map((item) => Art.mugLayerMarkup(item.seat, item.who)).join('');
    }).join('');
  }

  function updateSelfBubble(now) {
    const text = document.getElementById('selfBubbleText');
    if (text) text.textContent = selfBubbleText(now);
  }

  function updateClock() {
    const now = new Date();
    const hourAngle = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
    const minuteAngle = now.getMinutes() * 6;
    const h = document.getElementById('clockHour');
    const m = document.getElementById('clockMinute');
    if (h) h.setAttribute('transform', `rotate(${hourAngle.toFixed(2)})`);
    if (m) m.setAttribute('transform', `rotate(${minuteAngle.toFixed(2)})`);
  }

  function renderBuddyChips() {
    els.buddyChips.innerHTML = companions.map((npc) => {
      const stateText = npc.state === 'focus' ? '正在专注' : '歇一小会儿';
      const title = `${npc.name} · ${stateText} · ${npc.task}`;
      return `<button type="button" class="buddy-chip ${npc.state === 'break' ? 'is-break' : ''}" data-npc="${npc.id}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}"><span class="buddy-dot"></span>${escapeHtml(npc.name)}</button>`;
    }).join('');
  }

  /* ---------- 今日目标：自定义清单，只保存在当天 ---------- */
  function cleanGoalText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, GOAL_TEXT_MAX);
  }

  function ensureTodayGoals(now) {
    const today = localDayKey(now);
    if (state.goals && state.goals.date === today) return false;
    state.goals = { date: today, items: [] };
    editingGoalId = null;
    saveState();
    return true;
  }

  function focusGoalControl(id, selector) {
    const row = Array.from(els.goalList.children).find((item) => item.dataset.goalId === id);
    const target = row && row.querySelector(selector || '.goal-toggle');
    if (target) target.focus({ preventScroll: true });
  }

  function goalItemMarkup(item) {
    const safeId = escapeHtml(item.id);
    const safeText = escapeHtml(item.text);
    if (editingGoalId === item.id) {
      return `<li class="goal-item is-editing" data-goal-id="${safeId}">
        <form class="goal-edit-form" novalidate>
          <input class="goal-edit-input" type="text" maxlength="${GOAL_TEXT_MAX}" value="${safeText}" aria-label="编辑目标" autocomplete="off" spellcheck="false">
          <button type="submit" class="goal-mini-btn goal-save-btn" aria-label="保存目标修改" title="保存"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.4 4.4L19 7.4"/></svg></button>
          <button type="button" class="goal-mini-btn goal-cancel-btn" data-goal-action="cancel" aria-label="取消编辑" title="取消"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </form>
      </li>`;
    }
    const stateLabel = item.done ? `标记「${item.text}」为未完成` : `标记「${item.text}」为已完成`;
    return `<li class="goal-item ${item.done ? 'is-done' : ''}" data-goal-id="${safeId}">
      <button type="button" class="goal-toggle" data-goal-action="toggle" role="checkbox" aria-checked="${item.done ? 'true' : 'false'}" aria-label="${escapeHtml(stateLabel)}">
        <span class="goal-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.4 4.4L19 7.4"/></svg></span>
        <span class="goal-text">${safeText}</span>
      </button>
      <span class="goal-actions">
        <button type="button" class="goal-mini-btn goal-edit" data-goal-action="edit" aria-label="编辑目标：${safeText}" title="编辑"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 19.5 4.2-1 9.9-9.9a1.9 1.9 0 0 0 0-2.7l-.5-.5a1.9 1.9 0 0 0-2.7 0l-9.9 9.9-1 4.2Z"/><path d="m13.6 6.6 3.8 3.8"/></svg></button>
        <button type="button" class="goal-mini-btn goal-delete" data-goal-action="delete" aria-label="删除目标：${safeText}" title="删除"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      </span>
    </li>`;
  }

  function renderGoals() {
    if (!els.goalList || !state.goals) return;
    const items = state.goals.items;
    const total = items.length;
    const done = items.filter((item) => item.done).length;
    const allDone = total > 0 && done === total;
    els.goalsSection.dataset.empty = total === 0 ? 'true' : 'false';
    els.goalsSection.dataset.allDone = allDone ? 'true' : 'false';
    els.goalsProgress.hidden = total === 0;
    els.goalsDone.textContent = String(done);
    els.goalsTotal.textContent = String(total);
    els.goalsSummary.textContent = allDone ? '全部完成' : '已完成';
    els.goalsMeterFill.style.width = total ? `${Math.round(done / total * 100)}%` : '0%';
    els.goalsEmpty.hidden = total > 0;
    els.goalList.innerHTML = items.map(goalItemMarkup).join('');
  }

  function addGoalFromInput() {
    const text = cleanGoalText(els.goalInput.value);
    if (!text) {
      showToast('先写下一个想完成的小目标吧。');
      els.goalInput.focus({ preventScroll: true });
      return;
    }
    if (state.goals.items.length >= GOAL_MAX_ITEMS) {
      showToast(`今天的清单最多放 ${GOAL_MAX_ITEMS} 条，先删掉一条再加吧。`);
      return;
    }
    state.goals.items.push({ id: makeId(), text, done: false });
    els.goalInput.value = '';
    saveState();
    renderGoals();
    els.goalInput.focus({ preventScroll: true });
  }

  function saveGoalEdit(id, input) {
    const item = state.goals.items.find((goal) => goal.id === id);
    if (!item) return;
    const text = cleanGoalText(input.value);
    if (!text) {
      showToast('目标里写点内容再保存吧。');
      input.focus({ preventScroll: true });
      return;
    }
    item.text = text;
    editingGoalId = null;
    saveState();
    renderGoals();
    focusGoalControl(id, '.goal-toggle');
  }

  function updateStatsUI() {
    const s = stats();
    els.todayTop.textContent = String(s.todayMinutes);
    els.statToday.textContent = String(s.todayMinutes);
    els.statStreak.textContent = String(s.streak);
    els.statTotal.textContent = String(s.totalMinutes);
    els.todayPill.title = `查看自习记录 · 今天已专注 ${s.todayMinutes} 分钟`;
    els.todayPill.setAttribute('aria-label', `自习记录：今天已专注 ${s.todayMinutes} 分钟，点击查看`);
    return s;
  }

  function updateTitle(now) {
    if (!state.active) {
      document.title = '一盏自习室 · 留一盏灯，陪你坐一会儿';
      return;
    }
    const leftSec = Math.max(0, state.active.plannedSec - activeElapsedMs(state.active, now) / 1000);
    const clock = formatClock(leftSec);
    if (state.active.kind === 'break') document.title = `${clock} · 歇一会儿 | 一盏自习室`;
    else if (state.active.status === 'paused') document.title = `已暂停 · ${clock} | 一盏自习室`;
    else document.title = `${clock} · 专注中 | 一盏自习室`;
  }

  /* ---------- 面板渲染 ---------- */
  function paintDraft() {
    els.taskInput.value = state.draft.task;
    els.startDuration.textContent = `${state.draft.minutes} 分钟`;
    $$('.duration-chip').forEach((chip) => {
      const selected = Number(chip.dataset.minutes) === state.draft.minutes;
      chip.classList.toggle('is-selected', selected);
      chip.setAttribute('aria-checked', selected ? 'true' : 'false');
      chip.tabIndex = selected ? 0 : -1;
    });
  }

  function showIdle() {
    els.idleView.hidden = false;
    els.activeView.hidden = true;
    els.activeView.classList.remove('is-paused');
    delete els.activeView.dataset.kind;
    // 待机时目标放在开始按钮和统计之间；专注时仍留在计时面板下方，随时可以打勾。
    const statsBlock = els.idleView.querySelector('.mini-stats');
    if (statsBlock) els.idleView.insertBefore(els.goalsSection, statsBlock);
    els.greetingTitle.childNodes[0].nodeValue = `${greetingWord()}，`;
    els.greetName.textContent = state.profile.name;
    paintDraft();
    renderBuddyChips();
    updateStatsUI();
    updateTitle();
  }

  function activeWhisperFor(active, elapsedMs) {
    if (active.status === 'paused') return '没关系，停一下也可以。准备好再接着坐。';
    if (active.kind === 'break') {
      const lines = [
        '肩膀放松一点，眼睛看看远处。',
        '去倒杯水吧，座位和小人都在等你回来。',
        '休息不是偷懒，是为了下一轮坐得更稳。'
      ];
      return lines[Math.floor(elapsedMs / 16000) % lines.length];
    }
    const lines = [
      '屋里很安静，只有翻书声和雨声。',
      '旁边的小人也在写自己的那一页，各忙各的，不打扰。',
      '不用写得很快，先坐稳这一小会儿。',
      '雨落在窗外，今天的进度慢慢落在你手里。',
      '抬起头的时候，你的小人还在桌前。'
    ];
    return lines[Math.floor(elapsedMs / 18000) % lines.length];
  }

  function updateActiveUI(elapsedMs) {
    const active = state.active;
    if (!active) return;
    const isBreak = active.kind === 'break';
    const plannedMs = active.plannedSec * 1000;
    const remainingMs = Math.max(0, plannedMs - elapsedMs);
    const fraction = clamp(elapsedMs / plannedMs, 0, 1);
    els.ringProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    els.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * fraction);
    els.timerDisplay.textContent = formatClock(remainingMs / 1000);
    els.timerRing.setAttribute('aria-label', `${isBreak ? '休息剩余' : '专注剩余'} ${formatClock(remainingMs / 1000)}`);
    if (isBreak) {
      els.timerLabel.textContent = '歇一会儿';
      els.timerHint.textContent = '放空一下 · 不用赶路';
    } else if (active.status === 'paused') {
      els.timerLabel.textContent = '已暂停';
      els.timerHint.textContent = '按继续，接着坐';
    } else {
      els.timerLabel.textContent = '专注中';
      els.timerHint.textContent = `这一轮 · ${Math.round(active.plannedSec / 60)} 分钟`;
    }
    els.activeWhisper.textContent = activeWhisperFor(active, elapsedMs);
    const s = stats();
    if (isBreak) els.focusFootText.textContent = `今天已坐 ${s.todayMinutes} 分钟 · 让小脑袋歇一歇`;
    else els.focusFootText.textContent = `今天已坐 ${s.todayMinutes} 分钟 · 这一轮正在慢慢攒着`;
    updateSelfBubble(Date.now());
    updateTitle(Date.now());
  }

  function renderActive() {
    const active = state.active;
    if (!active) return;
    els.idleView.hidden = true;
    els.activeView.hidden = false;
    if (els.goalsSection.parentElement !== els.sidePanel) els.sidePanel.appendChild(els.goalsSection);
    const isBreak = active.kind === 'break';
    els.activeView.dataset.kind = active.kind;
    els.activeView.classList.toggle('is-paused', !isBreak && active.status === 'paused');
    els.activeEyebrow.innerHTML = `<span class="eyebrow-dot"></span>${isBreak ? '休息时间 · BREAK' : '专注时间 · FOCUS'}`;
    els.activeTask.textContent = isBreak ? '喝口水，看看窗外。' : active.task;
    els.pauseBtn.hidden = isBreak;
    els.endBtn.textContent = isBreak ? '休息好了，回到书桌' : '提前结束';
    const paused = !isBreak && active.status === 'paused';
    els.pauseBtn.classList.toggle('is-resuming', paused);
    els.pauseBtn.innerHTML = paused
      ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.3 5.5c0-1 1.1-1.6 1.9-1.1l9.2 6.4c.7.5.7 1.6 0 2.1l-9.2 6.4c-.8.5-1.9-.1-1.9-1.1V5.5Z"/></svg><span id="pauseBtnText">继续这一轮</span>'
      : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg><span id="pauseBtnText">暂停一下</span>';
    els.pauseBtnText = $('#pauseBtnText');
    updateActiveUI(activeElapsedMs(active, Date.now()));
  }

  function renderState() {
    ensureTodayGoals(Date.now());
    renderSeats();
    if (state.active) renderActive();
    else showIdle();
    renderGoals();
    updatePip(Date.now());
  }

  /* ---------- 提示 ---------- */
  function showToast(message, duration = 2600) {
    if (!els.toastRoot) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastRoot.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  /* ---------- 专注 / 休息 ---------- */
  function ensureAudioForGesture() {
    const ok = Sound.ensure();
    if (ok && state.settings.sound !== 'off') Sound.start(state.settings.sound, state.settings.volume);
  }

  function applyRoomTheme(kind) {
    const themeKey = ROOM_THEMES[kind] ? kind : 'rain';
    const theme = ROOM_THEMES[themeKey];
    if (els.roomSvg) els.roomSvg.dataset.ambient = themeKey;
    if (els.roomStage) els.roomStage.dataset.ambient = themeKey;
    if (els.roomSceneLabel) els.roomSceneLabel.textContent = `一盏书屋 · ${theme.label}`;
    if (els.roomCaptionText) els.roomCaptionText.textContent = theme.caption;
    const title = document.getElementById('roomTitle');
    const desc = document.getElementById('roomDesc');
    if (title) title.textContent = theme.name;
    if (desc) desc.textContent = theme.desc;
  }

  function syncSoundButton() {
    const on = state.settings.sound !== 'off';
    els.soundBtn.classList.toggle('is-on', on);
    els.soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const currentName = SOUND_NAMES[state.settings.sound] || '雨夜';
    const nextName = SOUND_NAMES[state.settings.lastSound] || '雨夜';
    els.soundBtn.title = on ? `环境音：${currentName}（点击关闭）` : `环境音：关（点击开启${nextName}）`;
    // 安静时保留默认的雨夜书屋；选了环境音，就让房间背景和音色保持同一主题。
    applyRoomTheme(state.settings.sound === 'off' ? 'rain' : state.settings.sound);
  }

  function startFocus(taskRaw, minutes) {
    const task = String(taskRaw || '').trim().slice(0, 32) || '专注一会儿';
    const mins = MINUTE_OPTIONS.includes(Number(minutes)) ? Number(minutes) : 25;
    const now = Date.now();
    closeDialogs();
    lastDone = null;
    ensureAudioForGesture();
    state.active = {
      kind: 'focus', task, plannedSec: mins * 60,
      startedAt: now, firstStartedAt: now, elapsedBefore: 0, status: 'running'
    };
    state.draft.task = task === '专注一会儿' && !String(taskRaw || '').trim() ? '' : task;
    saveState();
    renderState();
    acquireWakeLock();
    tick();
  }

  function startBreak(minutes) {
    const now = Date.now();
    const mins = minutes || 5;
    lastDone = null;
    ensureAudioForGesture();
    state.active = {
      kind: 'break', task: '休息一下', plannedSec: mins * 60,
      startedAt: now, firstStartedAt: now, elapsedBefore: 0, status: 'running'
    };
    saveState();
    closeDialogs();
    renderState();
    acquireWakeLock();
    tick();
  }

  function pauseOrResume() {
    const active = state.active;
    if (!active || active.kind !== 'focus') return;
    const now = Date.now();
    if (active.status === 'running') {
      active.elapsedBefore += Math.max(0, (now - active.startedAt) / 1000);
      active.status = 'paused';
      releaseWakeLock();
      saveState();
      renderState();
      showToast('先歇一小会儿，这一轮给你留着。');
    } else {
      active.startedAt = now;
      active.status = 'running';
      ensureAudioForGesture();
      saveState();
      renderState();
      acquireWakeLock();
      tick();
    }
  }

  function recordFocus(active, endedAt, focusedSec, completed) {
    const plannedSec = active.plannedSec;
    const session = {
      id: makeId(), kind: 'focus', task: active.task, plannedSec,
      focusedSec: Math.max(1, Math.round(focusedSec)),
      startedAt: active.firstStartedAt || active.startedAt, endedAt,
      completed: !!completed
    };
    state.sessions.push(session);
    return session;
  }

  function finishFocusEarly() {
    const active = state.active;
    if (!active || active.kind !== 'focus') return;
    const now = Date.now();
    const elapsedMs = activeElapsedMs(active, now);
    const sec = Math.floor(elapsedMs / 1000);
    closeDialogs();
    if (sec >= 1) recordFocus(active, now, sec, false);
    state.active = null;
    lastDone = null;
    releaseWakeLock();
    saveState();
    renderState();
    showToast(sec >= 1 ? `这一轮的 ${formatDurationShort(sec)}，已经记进今天。` : '这一轮先不算。准备好了，随时重新坐下。');
  }

  function finishBreakEarly() {
    if (!state.active || state.active.kind !== 'break') return;
    closeDialogs();
    state.active = null;
    lastDone = null;
    releaseWakeLock();
    saveState();
    renderState();
    showToast('休息好了，回到书桌啦。');
  }

  let lastCelebrationSession = null;
  let lastConfettiSeed = 0;

  function openCelebrate(session) {
    lastCelebrationSession = session;
    const s = stats();
    els.celebrateSub.textContent = `${formatDurationShort(session.focusedSec)}，实打实地留在了今天。`;
    els.celebrateTask.textContent = session.task;
    els.celebrateToday.textContent = `今天已经坐了 ${s.todayMinutes} 分钟 · 这是第 ${s.rounds} 次坐满`;
    els.againSub.textContent = `同样的 ${Math.round(session.plannedSec / 60)} 分钟`;
    // 温柔的彩纸只落在弹窗里，不会遮住太久
    const colors = ['#E9A17F', '#F2CE8D', '#8FB6A0', '#D8A6B1', '#94AAC8', '#E8D0AE'];
    let pieces = '';
    lastConfettiSeed++;
    for (let i = 0; i < 18; i++) {
      const x = 5 + ((i * 37 + lastConfettiSeed * 13) % 90);
      const w = 5 + (i % 4) * 1.3;
      const h = 8 + (i % 3) * 3;
      const color = colors[i % colors.length];
      const delay = ((i * 137) % 900) / 1000;
      const dur = 2.3 + ((i * 71) % 1300) / 1000;
      const drift = -42 + ((i * 53) % 85);
      const r = (i * 47) % 180;
      pieces += `<i class="confetti-piece" style="--x:${x}%;--w:${w}px;--h:${h}px;--c:${color};--delay:${delay}s;--dur:${dur}s;--drift:${drift}px;--r:${r}deg;--rr:${r + 220 + i * 21}deg"></i>`;
    }
    els.confetti.innerHTML = pieces;
    closeDialogs();
    if (typeof els.celebrateDialog.showModal === 'function') els.celebrateDialog.showModal();
  }

  function completeFocus(active, endedAt) {
    const session = recordFocus(active, endedAt, active.plannedSec, true);
    state.active = null;
    lastDone = { at: Date.now(), task: session.task, minutes: Math.round(session.plannedSec / 60) };
    releaseWakeLock();
    saveState();
    renderState();
    Sound.chime('complete');
    if (navigator.vibrate) { try { navigator.vibrate([70, 50, 110]); } catch (error) { /* 忽略 */ } }
    openCelebrate(session);
  }

  function completeBreak() {
    state.active = null;
    releaseWakeLock();
    saveState();
    renderState();
    Sound.chime('break');
    showToast('休息结束啦。雨还在下，我们再坐一会儿？', 3600);
  }

  /* ---------- 桌面小卡：始终置顶的 Document Picture-in-Picture ---------- */
  function hasDocumentPip() {
    return !!(window.documentPictureInPicture && typeof window.documentPictureInPicture.requestWindow === 'function');
  }

  function syncPipButton() {
    if (!els.pipBtn) return;
    const open = !!(pip && pip.win && !pip.win.closed);
    els.pipBtn.classList.toggle('is-open', open);
    els.pipBtn.setAttribute('aria-pressed', open ? 'true' : 'false');
    if (!hasDocumentPip()) {
      els.pipBtn.title = '桌面小卡需要电脑版 Chrome / Edge（点击看说明）';
    } else {
      els.pipBtn.title = open ? '桌面小卡已打开，点击把焦点给它' : '打开桌面小卡（置顶浮窗）';
    }
  }

  function pipIcon(kind) {
    if (kind === 'pause') {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>';
    }
    if (kind === 'check') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.3 4.3L19 7"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.2 5.7c0-1 1.1-1.6 1.9-1.1l9.2 6.3c.7.5.7 1.6 0 2.1l-9.2 6.3c-.8.5-1.9-.1-1.9-1.1V5.7Z"/></svg>';
  }

  function pipArtMarkup(artState) {
    const seat = { id: 'pip', cx: 120, top: 4, row: 'pip' };
    const who = {
      kind: 'self', name: state.profile.name, look: state.profile.avatar,
      state: artState, prop: 'book', bubble: '专注中'
    };
    return `<svg viewBox="0 0 240 256" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2B282"/><stop offset="1" stop-color="#C68B60"/></linearGradient>
        <linearGradient id="deskFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B97752"/><stop offset="1" stop-color="#9D6042"/></linearGradient>
        <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      ${Art.seatMarkup(seat, who, true)}
    </svg>`;
  }

  function updatePip(now) {
    if (!pip || !pip.win || pip.win.closed) return;
    const els = pip.els;
    const active = state.active;
    const doneFresh = !active && lastDone && now - lastDone.at < 7000;
    let mode;
    let status;
    let time;
    let task;
    let progress;
    let primary;
    let icon;
    let artState;

    if (!active && doneFresh) {
      mode = 'done';
      status = '这一轮坐满啦';
      time = formatClock(lastDone.minutes * 60);
      task = lastDone.task;
      progress = 1;
      primary = '再坐一轮';
      icon = 'play';
      artState = 'ready';
    } else if (!active) {
      const minutes = state.draft.minutes;
      mode = 'ready';
      status = '在位 · 等你开始';
      time = formatClock(minutes * 60);
      task = state.draft.task.trim() || '专注一会儿';
      progress = 0;
      primary = `开始 ${minutes} 分钟`;
      icon = 'play';
      artState = 'ready';
    } else {
      const plannedMs = active.plannedSec * 1000;
      const elapsedMs = activeElapsedMs(active, now);
      const left = Math.max(0, plannedMs - elapsedMs);
      progress = clamp(elapsedMs / plannedMs, 0, 1);
      time = formatClock(left / 1000);
      if (active.kind === 'break') {
        mode = 'break';
        status = '歇一会儿';
        task = '喝口水，看看窗外。';
        primary = '回到书桌';
        icon = 'check';
        artState = 'break';
      } else if (active.status === 'paused') {
        mode = 'paused';
        status = '已暂停';
        task = active.task;
        primary = '继续这一轮';
        icon = 'play';
        artState = 'paused';
      } else {
        mode = 'focus';
        status = '专注中';
        task = active.task;
        primary = '暂停一下';
        icon = 'pause';
        artState = 'focus';
      }
    }

    if (els.card.dataset.mode !== mode) els.card.dataset.mode = mode;
    if (els.status.textContent !== status) els.status.textContent = status;
    if (els.time.textContent !== time) els.time.textContent = time;
    if (els.task.textContent !== task) els.task.textContent = task;
    const width = `${Math.round(progress * 1000) / 10}%`;
    if (els.progress.style.width !== width) els.progress.style.width = width;
    els.card.setAttribute('aria-label', `一盏自习室桌面小卡：${status}，${time}。${task}`);

    const artSig = `${state.profile.avatar}|${state.profile.name}|${artState}`;
    if (pip.artSig !== artSig) {
      els.art.innerHTML = pipArtMarkup(artState);
      pip.artSig = artSig;
    }
    const primarySig = `${icon}|${primary}`;
    if (pip.primarySig !== primarySig) {
      els.primary.innerHTML = `${pipIcon(icon)}<span>${escapeHtml(primary)}</span>`;
      pip.primarySig = primarySig;
    }
  }

  function handlePipPrimary() {
    const now = Date.now();
    if (!state.active && lastDone && now - lastDone.at < 7000) {
      const finished = lastDone;
      startFocus(finished.task, finished.minutes);
      return;
    }
    const active = state.active;
    if (!active) {
      closeDialogs();
      startFocus(state.draft.task, state.draft.minutes);
      return;
    }
    if (active.kind === 'break') {
      finishBreakEarly();
      return;
    }
    pauseOrResume();
  }

  async function openPip() {
    if (!hasDocumentPip()) {
      showToast('桌面小卡需要电脑版 Chrome / Edge；手机或 Firefox 暂时用不了。');
      return;
    }
    const dpip = window.documentPictureInPicture;
    const existing = dpip.window;
    if (existing && !existing.closed) {
      existing.focus();
      return;
    }
    if (pip && pip.win && !pip.win.closed) {
      pip.win.focus();
      return;
    }
    try {
      const win = await dpip.requestWindow({ width: 380, height: 256 });
      const doc = win.document;
      doc.documentElement.lang = 'zh-CN';
      doc.title = '一盏自习室 · 桌面小卡';
      const link = doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = new URL('pip.css', window.location.href).href;
      doc.head.appendChild(link);
      doc.body.innerHTML = `<main class="pip-card" id="pipCard" data-mode="ready">
        <div class="pip-top">
          <span class="pip-brand"><i></i>一盏书屋<em>桌面小卡</em></span>
          <button class="pip-close" id="pipClose" type="button" aria-label="收起桌面小卡"><span>收起</span> ×</button>
        </div>
        <div class="pip-main">
          <div class="pip-art" id="pipArt" aria-hidden="true"></div>
          <section class="pip-info">
            <div class="pip-status"><span class="pip-status-dot"></span><span id="pipStatus">在位 · 等你开始</span></div>
            <div class="pip-time" id="pipTime">25:00</div>
            <div class="pip-task" id="pipTask">专注一会儿</div>
            <div class="pip-progress" aria-hidden="true"><i id="pipProgress"></i></div>
          </section>
        </div>
        <div class="pip-actions">
          <button class="pip-btn pip-btn-main" id="pipPrimary" type="button"></button>
          <button class="pip-btn pip-btn-ghost" id="pipHome" type="button">回书屋</button>
        </div>
      </main>`;
      pip = {
        win, doc, artSig: '', primarySig: '',
        els: {
          card: doc.getElementById('pipCard'),
          art: doc.getElementById('pipArt'),
          status: doc.getElementById('pipStatus'),
          time: doc.getElementById('pipTime'),
          task: doc.getElementById('pipTask'),
          progress: doc.getElementById('pipProgress'),
          primary: doc.getElementById('pipPrimary')
        }
      };
      doc.getElementById('pipPrimary').addEventListener('click', handlePipPrimary);
      doc.getElementById('pipHome').addEventListener('click', () => window.focus());
      doc.getElementById('pipClose').addEventListener('click', () => win.close());
      win.addEventListener('pagehide', () => {
        if (pip && pip.win === win) {
          pip = null;
          syncPipButton();
        }
      }, { once: true });
      syncPipButton();
      updatePip(Date.now());
    } catch (error) {
      console.warn('桌面小卡没有打开', error);
      if (error && error.name === 'NotAllowedError') showToast('桌面小卡需要直接点按钮叫出来，再轻轻点一次试试。');
      else showToast('桌面小卡要先通过 启动自习室.cmd 打开网页，并用电脑版 Chrome / Edge。');
    }
  }

  /* ---------- 手机访问：局域网地址、复制与二维码 ---------- */
  let phoneAddresses = [];
  let phoneSelectedIndex = 0;
  let phoneRequestSeq = 0;
  const PHONE_SUB_LOCAL = '手机和电脑连上同一个 Wi‑Fi 或热点，扫一扫就能在手机浏览器里继续自习。';
  const PHONE_SUB_ONLINE = '用手机扫一扫或复制下面的网址，就能随时打开这间书屋，不用开着电脑。';
  const PHONE_TIP_LOCAL = '电脑要保持开机、不休眠，并让启动窗口开着。手机上的专注记录保存在手机自己的浏览器里。';
  const PHONE_TIP_ONLINE = '这是公开的在线地址，手机用流量或任何 Wi‑Fi 都能打开。专注记录仍然只保存在各自浏览器里，不会上传。';
  const PHONE_FOOTNOTE_LOCAL = '<strong>打不开？</strong>先确认手机和电脑在同一个 Wi‑Fi；校园网常会隔离设备，把电脑改连<em>手机开的热点</em>，再重新双击一次 <code>启动手机访问.cmd</code>，回到这里会显示新地址。';
  const PHONE_FOOTNOTE_ONLINE = '<strong>更像 App：</strong>在手机浏览器菜单里选「添加到主屏幕」，以后点图标就能直接进入书屋。手机和电脑的专注记录各自保存在自己的浏览器里，不云同步。';

  function resetPhoneCopyButton() {
    els.copyPhoneUrl.classList.remove('is-copied');
    els.copyPhoneUrl.textContent = '复制地址';
  }

  function showPhoneLoading() {
    els.phoneReady.hidden = true;
    els.phoneNotice.hidden = true;
    els.phoneLoading.hidden = false;
    els.phoneFootnote.hidden = false;
    els.phoneOther.hidden = true;
    els.phoneOther.innerHTML = '';
    els.phoneQr.innerHTML = '';
    els.phoneUrl.textContent = '';
    resetPhoneCopyButton();
    phoneAddresses = [];
    phoneSelectedIndex = 0;
    els.phoneNetworkNote1.textContent = '同一 Wi‑Fi / 热点';
    els.phoneNetworkNote2.textContent = '手机独立记录';
    els.phoneReadyBadgeText.textContent = '手机通道已开启';
    els.phoneReadyTip.textContent = PHONE_TIP_LOCAL;
    els.phoneFootnote.innerHTML = PHONE_FOOTNOTE_LOCAL;
  }

  function showPhoneNotice(tone, title, html, sub) {
    els.phoneLoading.hidden = true;
    els.phoneReady.hidden = true;
    els.phoneNotice.hidden = false;
    els.phoneNotice.dataset.tone = tone;
    els.phoneNoticeTitle.textContent = title;
    els.phoneNoticeText.innerHTML = html;
    if (sub) els.phoneSub.textContent = sub;
    els.phoneFootnote.hidden = true;
  }

  function makePhoneQrSvg(url) {
    if (typeof window.qrcode !== 'function') throw new Error('QR generator missing');
    const qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    const count = qr.getModuleCount();
    const quiet = 4;
    const total = count + quiet * 2;
    let path = '';
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.isDark(row, col)) path += `M${col + quiet} ${row + quiet}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="手机访问二维码" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#fff"/><path d="${path}" fill="#2f2925"/></svg>`;
  }

  function selectPhoneAddress(index) {
    const item = phoneAddresses[index];
    if (!item) return;
    phoneSelectedIndex = index;
    // wbr 只提供换行机会，不会进入 textContent / 剪贴板内容
    els.phoneUrl.innerHTML = escapeHtml(item.url).replace(/([\/_-])/g, '$1<wbr>');
    els.phoneUrl.title = item.url;
    els.phoneNetworkLabel.textContent = item.name || '局域网';
    resetPhoneCopyButton();
    try {
      els.phoneQr.innerHTML = makePhoneQrSvg(item.url);
    } catch (error) {
      console.warn('二维码生成失败', error);
      els.phoneQr.innerHTML = '<span style="display:grid;place-items:center;height:100%;padding:16px;text-align:center;color:#8d8072;font-size:12px;line-height:1.8;">二维码没生成出来，请复制右侧地址到手机浏览器。</span>';
    }
    Array.from(els.phoneOther.querySelectorAll('.phone-alt-btn')).forEach((button, i) => {
      button.classList.toggle('is-selected', i === index);
      button.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  }

  async function openPhoneDialog() {
    const seq = ++phoneRequestSeq;
    els.phoneSub.textContent = PHONE_SUB_LOCAL;
    showPhoneLoading();
    openDialog(els.phoneDialog);
    const localNames = ['127.0.0.1', 'localhost', '::1', '[::1]'];
    const isOnlineHosted = window.location.protocol === 'https:' && !localNames.includes(window.location.hostname);
    if (isOnlineHosted) {
      // 已经发布到 GitHub Pages 等 HTTPS 静态托管：手机不需要连同一 Wi-Fi，直接分享当前公网地址
      phoneAddresses = [{
        name: '在线书屋',
        address: window.location.hostname,
        url: new URL('./', window.location.href).href
      }];
      phoneSelectedIndex = 0;
      els.phoneSub.textContent = PHONE_SUB_ONLINE;
      els.phoneLoading.hidden = true;
      els.phoneNotice.hidden = true;
      els.phoneReady.hidden = false;
      els.phoneFootnote.hidden = false;
      els.phoneReadyBadgeText.textContent = '在线书屋已就绪';
      els.phoneNetworkNote1.textContent = '无需开着电脑';
      els.phoneNetworkNote2.textContent = '手机独立记录';
      els.phoneReadyTip.textContent = PHONE_TIP_ONLINE;
      els.phoneFootnote.innerHTML = PHONE_FOOTNOTE_ONLINE;
      els.phoneOther.hidden = true;
      els.phoneOther.innerHTML = '';
      selectPhoneAddress(0);
      return;
    }
    try {
      const response = await fetch(new URL('__phone-info', window.location.href).href, { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`phone info HTTP ${response.status}`);
      const info = await response.json();
      if (seq !== phoneRequestSeq || !els.phoneDialog.open) return;

      if (!info.lanMode) {
        showPhoneNotice(
          'warn',
          '手机通道还没打开',
          '你现在用的是<b>电脑专用模式</b>，只监听 127.0.0.1，所以手机还进不来。<br>请关掉电脑上的自习室窗口，双击 <code>启动手机访问.cmd</code> 重新打开；再点这里的「手机访问」，地址和二维码就会出现。',
          '现在还只有电脑能打开。先把启动方式换成「启动手机访问.cmd」，手机入口就会亮起来。'
        );
        return;
      }

      const addresses = Array.isArray(info.addresses) ? info.addresses.filter((item) => item && item.address) : [];
      if (!addresses.length) {
        showPhoneNotice(
          'warn',
          '没有找到这台电脑的 Wi‑Fi 地址',
          '请确认电脑已连接 Wi‑Fi 或手机热点，然后重新双击 <code>启动手机访问.cmd</code>，再回来点一次。',
          '手机入口还没找到可用的局域网地址。'
        );
        return;
      }

      phoneAddresses = addresses.map((item) => ({
        name: item.name || '局域网',
        address: item.address,
        url: `http://${item.address}:${info.port}/`
      }));
      phoneSelectedIndex = 0;
      els.phoneLoading.hidden = true;
      els.phoneNotice.hidden = true;
      els.phoneReady.hidden = false;
      els.phoneFootnote.hidden = false;
      if (phoneAddresses.length > 1) {
        els.phoneOther.hidden = false;
        els.phoneOther.innerHTML = '<span>换一个网卡：</span>' + phoneAddresses.map((item, i) => `<button type="button" class="phone-alt-btn" data-phone-index="${i}" aria-pressed="false" title="${escapeHtml(item.address)}">${escapeHtml(item.name)}</button>`).join('');
      } else {
        els.phoneOther.hidden = true;
        els.phoneOther.innerHTML = '';
      }
      selectPhoneAddress(0);
    } catch (error) {
      if (seq !== phoneRequestSeq || !els.phoneDialog.open) return;
      console.warn('读取手机入口信息失败', error);
      showPhoneNotice(
        'warn',
        '手机入口要从小服务器打开',
        '你现在可能是直接双击了网页文件，或者小服务器没有开着。<br>请回到文件夹，双击 <code>启动手机访问.cmd</code>，用它打开电脑页面后再点「手机访问」。',
        '这个页面现在联系不上小服务器，暂时拿不到手机地址。'
      );
    }
  }

  async function copyPhoneAddress() {
    const text = els.phoneUrl.textContent;
    if (!text) return;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (error) { /* 使用下面的旧方法兜底 */ }
    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      helper.style.pointerEvents = 'none';
      document.body.appendChild(helper);
      helper.select();
      try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
      helper.remove();
    }
    if (copied) {
      els.copyPhoneUrl.classList.add('is-copied');
      els.copyPhoneUrl.textContent = '已复制 ✓';
      showToast('手机地址已复制，去手机浏览器粘贴打开吧。');
      window.setTimeout(resetPhoneCopyButton, 2300);
    } else {
      try {
        const range = document.createRange();
        range.selectNodeContents(els.phoneUrl);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      } catch (error) { /* 忽略 */ }
      showToast('浏览器不允许自动复制，地址已经选中，手动复制一下。');
    }
  }

  /* ---------- 每秒更新 ---------- */
  let lastMinuteKey = '';
  function updateCompanions(now) {
    let delta = Math.floor((now - lastCompanionTick) / 1000);
    if (delta <= 0) return;
    lastCompanionTick += delta * 1000;
    let changed = false;
    companions.forEach((npc) => {
      let remaining = npc.remaining;
      while (delta > 0) {
        if (delta < remaining) {
          remaining -= delta;
          delta = 0;
          break;
        }
        delta -= remaining;
        if (npc.state === 'focus') {
          npc.state = 'break';
          remaining = randInt(26, 48);
        } else {
          npc.state = 'focus';
          remaining = randInt(9 * 60, 23 * 60);
        }
        changed = true;
      }
      npc.remaining = Math.max(1, remaining);
    });
    if (changed) {
      renderSeats();
      renderBuddyChips();
    }
  }

  function tick() {
    const now = Date.now();
    if (ensureTodayGoals(now)) renderGoals();
    const minuteKey = localDayKey(now) + ' ' + new Date(now).getHours() + ':' + new Date(now).getMinutes();
    if (minuteKey !== lastMinuteKey) {
      lastMinuteKey = minuteKey;
      updateClock();
      if (!state.active) {
        els.greetingTitle.childNodes[0].nodeValue = `${greetingWord()}，`;
        updateStatsUI();
      }
    }
    updateCompanions(now);
    const active = state.active;
    if (!active) {
      updatePip(now);
      return;
    }
    const elapsedMs = activeElapsedMs(active, now);
    const plannedMs = active.plannedSec * 1000;
    if (active.status === 'running' && elapsedMs >= plannedMs) {
      if (active.kind === 'focus') {
        const plannedEndAt = active.startedAt + (plannedMs - active.elapsedBefore * 1000);
        completeFocus(active, plannedEndAt);
      } else {
        completeBreak();
      }
      return;
    }
    updateActiveUI(elapsedMs);
    updatePip(now);
  }

  /* ---------- 设置 ---------- */
  let pendingAvatar = state.profile.avatar;
  let resetArmed = false;
  let resetTimer = null;
  let lastSelectedSound = state.settings.sound;

  function buildAvatarPicker() {
    els.avatarPicker.innerHTML = Art.PICKER_IDS.map((id) => {
      const look = Art.LOOKS[id];
      return `<button type="button" class="avatar-choice ${id === pendingAvatar ? 'is-selected' : ''}" data-avatar="${id}" role="radio" aria-checked="${id === pendingAvatar ? 'true' : 'false'}" aria-label="${escapeHtml(look.name)}"><span class="avatar-choice-art">${Art.avatarPreview(id)}</span><span>${escapeHtml(look.name)}</span></button>`;
    }).join('');
  }

  function resetResetButton() {
    resetArmed = false;
    els.resetDataBtn.classList.remove('is-confirming');
    els.resetDataBtn.textContent = '清空我的全部记录';
    if (resetTimer) { clearTimeout(resetTimer); resetTimer = null; }
  }

  function openSettings() {
    pendingAvatar = state.profile.avatar;
    els.nameInput.value = state.profile.name;
    buildAvatarPicker();
    const radios = $$('input[name="ambient"]');
    radios.forEach((radio) => { radio.checked = radio.value === state.settings.sound; });
    lastSelectedSound = state.settings.sound;
    els.volumeRange.value = String(Math.round(state.settings.volume * 100));
    els.volumeOutput.textContent = `${Math.round(state.settings.volume * 100)}%`;
    resetResetButton();
    Sound.preload();
    openDialog(els.settingsDialog);
  }

  function applySettingsFromForm() {
    state.profile.name = els.nameInput.value.trim().slice(0, 12) || '同学';
    state.profile.avatar = pendingAvatar;
    const checked = $('input[name="ambient"]:checked');
    state.settings.sound = checked ? checked.value : 'off';
    if (state.settings.sound !== 'off') state.settings.lastSound = state.settings.sound;
    state.settings.volume = Number(els.volumeRange.value) / 100;
    saveState();
    syncSoundButton();
    if (state.settings.sound === 'off') Sound.stop();
    else {
      Sound.ensure();
      Sound.start(state.settings.sound, state.settings.volume);
    }
    closeDialogs();
    renderState();
    showToast('收好啦，小屋已经是你的样子。');
  }

  function resetEverything() {
    const keepName = state.profile.name;
    state = defaultState();
    state.profile.name = keepName || 'Destiny';
    lastDone = null;
    editingGoalId = null;
    Sound.stop();
    releaseWakeLock();
    closeDialogs();
    resetCompanions();
    resetResetButton();
    saveState();
    syncSoundButton();
    renderState();
    lastMinuteKey = '';
    tick();
    showToast('记录已经清空，书桌还在原地。');
  }

  /* ---------- 自习记录：月份日历 + 当天明细 ---------- */
  function historyByDay() {
    const map = new Map();
    state.sessions.forEach((session) => {
      const key = localDayKey(session.endedAt);
      if (!map.has(key)) map.set(key, { sessions: [], totalSec: 0, rounds: 0 });
      const bucket = map.get(key);
      bucket.sessions.push(session);
      bucket.totalSec += session.focusedSec;
      if (session.completed) bucket.rounds++;
    });
    return map;
  }

  function historyLevel(totalSec) {
    if (totalSec <= 0) return 0;
    const minutes = totalSec / 60;
    if (minutes < 20) return 1;
    if (minutes < 45) return 2;
    if (minutes < 90) return 3;
    return 4;
  }

  function renderHistoryCalendar(byDay, todayKey) {
    const now = new Date();
    const isCurrentMonth = historyYear === now.getFullYear() && historyMonth === now.getMonth();
    els.historyMonthLabel.textContent = `${historyYear} 年 ${historyMonth + 1} 月`;
    els.historyNextMonth.disabled = historyYear > now.getFullYear() || (historyYear === now.getFullYear() && historyMonth >= now.getMonth());
    els.historyTodayBtn.hidden = isCurrentMonth && historySelectedKey === todayKey;
    els.historyCalendar.setAttribute('aria-label', `${historyYear} 年 ${historyMonth + 1} 月学习记录日历`);

    const firstWeekday = (new Date(historyYear, historyMonth, 1).getDay() + 6) % 7; // 周一作为一周的开始
    const totalDays = new Date(historyYear, historyMonth + 1, 0).getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const cells = [];
    for (let i = 0; i < firstWeekday; i++) cells.push('<span class="calendar-day is-blank" aria-hidden="true"></span>');
    for (let day = 1; day <= totalDays; day++) {
      const key = `${historyYear}-${pad2(historyMonth + 1)}-${pad2(day)}`;
      const date = new Date(historyYear, historyMonth, day, 12);
      const bucket = byDay.get(key);
      const sec = bucket ? bucket.totalSec : 0;
      const level = historyLevel(sec);
      const isToday = key === todayKey;
      const isFuture = key > todayKey;
      const selected = key === historySelectedKey;
      const minutesLabel = sec > 0 ? (sec < 60 ? '<1' : String(Math.floor(sec / 60))) : '';
      const summary = sec > 0 ? `累计专注 ${formatDurationShort(sec)}，${bucket.sessions.length} 段记录` : '没有专注记录';
      const label = `${historyMonth + 1} 月 ${day} 日，${weekdays[date.getDay()]}，${summary}${isToday ? '，今天' : ''}`;
      cells.push(`<button type="button" class="calendar-day level-${level}${selected ? ' is-selected' : ''}${isToday ? ' is-today' : ''}" data-day="${key}" data-level="${level}" aria-label="${label}" aria-pressed="${selected ? 'true' : 'false'}"${isToday ? ' aria-current="date"' : ''}${isFuture ? ' disabled' : ''}>
        <span class="day-number">${day}</span>
        ${sec > 0 ? `<span class="day-minutes">${minutesLabel}<small>分</small></span>` : ''}
      </button>`);
    }
    while (cells.length % 7 !== 0) cells.push('<span class="calendar-day is-blank" aria-hidden="true"></span>');
    els.historyCalendar.innerHTML = cells.join('');
  }

  function renderHistoryDetail(byDay, todayKey) {
    const key = historySelectedKey;
    const parts = key.split('-').map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2], 12);
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const bucket = byDay.get(key);
    const totalSec = bucket ? bucket.totalSec : 0;
    const sessions = bucket ? bucket.sessions.slice().sort((a, b) => b.endedAt - a.endedAt) : [];
    const rounds = bucket ? bucket.rounds : 0;
    const isToday = key === todayKey;
    els.dayDetailDate.textContent = `${parts[1]} 月 ${parts[2]} 日 · ${weekdays[date.getDay()]}`;
    els.dayDetailHeading.textContent = isToday ? '今天的记录' : (sessions.length ? '这一天的记录' : '没有留下记录');
    els.dayTodayBadge.hidden = !isToday;
    const underOneMinute = totalSec > 0 && totalSec < 60;
    els.dayDetailMinutes.textContent = underOneMinute ? String(Math.round(totalSec)) : String(Math.floor(totalSec / 60));
    els.dayDetailUnit.textContent = underOneMinute ? '秒' : '分钟';
    els.dayDetailCount.textContent = `${sessions.length} 段自习`;
    els.dayDetailRounds.textContent = `完整坐满 ${rounds} 轮`;
    if (!sessions.length) {
      els.dayDetailList.innerHTML = `<div class="day-empty">
        <span class="day-empty-art" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" fill="#F8F0E1"/><path d="M24 34V22" stroke="#7B9D89" stroke-width="2"/><path d="M24 25c-7 0-10-4-11-9c8 0 11 3 11 9Z" fill="#9ABCA6"/><path d="M24 22c1-6 4-9 10-10c0 7-4 10-10 10Z" fill="#6E9B84"/><path d="M18 34h12" stroke="#DBA77E" stroke-width="2" stroke-linecap="round"/></svg></span>
        <strong>${isToday ? '今天还是一张白纸' : '这一天没有专注记录'}</strong>
        <p>${isToday ? '没关系，铺开书，从一小轮开始就好。' : '空白也没关系，每一天都有自己的节奏。'}</p>
      </div>`;
      return;
    }
    els.dayDetailList.innerHTML = sessions.map((session) => {
      const started = new Date(session.startedAt);
      const startLabel = `${pad2(started.getHours())}:${pad2(started.getMinutes())}`;
      const status = session.completed ? '完整坐满' : '提前收尾';
      return `<article class="day-session ${session.completed ? '' : 'is-early'}">
        <div class="day-session-time"><strong>${startLabel}</strong><span>开始</span></div>
        <div class="day-session-main">
          <div class="day-session-task">${escapeHtml(session.task)}</div>
          <div class="day-session-meta">${status} · ${formatDurationShort(session.focusedSec)}</div>
        </div>
        <span class="day-session-mark" aria-hidden="true">${session.completed
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.4 4.4L19 7.4"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-8 0-13 3.2-13 9a4.7 4.7 0 0 0 4.8 4.8C16 18.8 19 13 19 5Z"/><path d="M5 20c2.6-4.8 6.2-8.1 10.5-10.5"/></svg>'}</span>
      </article>`;
    }).join('');
  }

  function renderHistory() {
    const s = stats();
    els.historyTotal.innerHTML = `${s.totalMinutes}<small>分钟</small>`;
    els.historyRounds.innerHTML = `${s.rounds}<small>轮</small>`;
    els.historyBestStreak.innerHTML = `${s.bestStreak}<small>天</small>`;
    const todayKey = localDayKey(Date.now());
    if (!historySelectedKey) historySelectedKey = todayKey;
    const byDay = historyByDay();
    renderHistoryCalendar(byDay, todayKey);
    renderHistoryDetail(byDay, todayKey);
  }

  function openStudyHistory() {
    const now = new Date();
    historyYear = now.getFullYear();
    historyMonth = now.getMonth();
    historySelectedKey = localDayKey(now.getTime());
    renderHistory();
    openDialog(els.historyDialog);
  }

  function shiftHistoryMonth(delta) {
    const target = new Date(historyYear, historyMonth + delta, 1);
    const now = new Date();
    if (target.getFullYear() > now.getFullYear() || (target.getFullYear() === now.getFullYear() && target.getMonth() > now.getMonth())) return;
    const previousDay = Number(historySelectedKey.slice(8, 10)) || 1;
    historyYear = target.getFullYear();
    historyMonth = target.getMonth();
    if (historyYear === now.getFullYear() && historyMonth === now.getMonth()) {
      historySelectedKey = localDayKey(now.getTime());
    } else {
      const maxDay = new Date(historyYear, historyMonth + 1, 0).getDate();
      historySelectedKey = `${historyYear}-${pad2(historyMonth + 1)}-${pad2(Math.min(previousDay, maxDay))}`;
    }
    renderHistory();
  }

  /* ---------- 弹窗辅助 ---------- */
  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  function closeDialogs() {
    $$('dialog[open]').forEach((dialog) => {
      try { dialog.close(); } catch (error) { dialog.removeAttribute('open'); }
    });
  }

  /* ---------- 事件 ---------- */
  function bindEvents() {
    els.seatsLayer = document.getElementById('seatsLayer');
    els.roomSvg.addEventListener('click', (event) => {
      const seatEl = event.target.closest('.seat');
      if (!seatEl) return;
      const seatId = seatEl.dataset.seat;
      const selfTurn = seatId === state.seatId;
      if (selfTurn) {
        if (!state.active) {
          els.taskInput.focus();
          showToast('这就是你的书桌。写下目标，右侧点开始就好。');
        } else {
          showToast(state.active.kind === 'break' ? '歇一会儿，再回到这一轮。' : '你正坐在这儿，慢慢来。');
        }
        return;
      }
      const npc = companions.find((item) => item.seat === seatId);
      if (npc) {
        showToast(npc.state === 'focus' ? `${npc.name} 正在${npc.task}。` : `${npc.name} 起身喝了口水，马上回来。`);
        return;
      }
      if (state.active) {
        showToast('这一轮先不换座，等会儿再搬也不迟。');
        return;
      }
      state.seatId = seatId;
      saveState();
      renderSeats();
      const seat = Art.SEATS.find((item) => item.id === seatId);
      const row = seat && seat.row === 'front' ? '前排' : '后排';
      showToast(`搬到${row}的新座位啦，同桌也换了。`);
    });
    els.roomSvg.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const seatEl = event.target.closest && event.target.closest('.seat.is-empty');
      if (seatEl) {
        event.preventDefault();
        seatEl.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
    els.buddyChips.addEventListener('click', (event) => {
      const chip = event.target.closest('.buddy-chip');
      if (!chip) return;
      const npc = companions.find((item) => item.id === chip.dataset.npc);
      if (!npc) return;
      showToast(npc.state === 'focus' ? `${npc.name} 正在${npc.task}。` : `${npc.name} 起身喝了口水，马上回来。`);
    });

    els.taskInput.addEventListener('input', () => {
      state.draft.task = els.taskInput.value.slice(0, 32);
      saveState();
    });
    els.taskInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        els.startForm.requestSubmit();
      }
    });
    els.quickTasks.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-task]');
      if (!button) return;
      state.draft.task = button.dataset.task;
      els.taskInput.value = state.draft.task;
      saveState();
      els.taskInput.focus();
    });
    els.durationOptions.addEventListener('click', (event) => {
      const button = event.target.closest('.duration-chip');
      if (!button) return;
      state.draft.minutes = Number(button.dataset.minutes);
      saveState();
      paintDraft();
    });
    els.durationOptions.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
      if (!keys.includes(event.key)) return;
      const current = state.draft.minutes;
      const index = MINUTE_OPTIONS.indexOf(current);
      let nextIndex = index + (event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : -1);
      nextIndex = (nextIndex + MINUTE_OPTIONS.length) % MINUTE_OPTIONS.length;
      state.draft.minutes = MINUTE_OPTIONS[nextIndex];
      saveState();
      paintDraft();
      const nextChip = $(`.duration-chip[data-minutes="${state.draft.minutes}"]`);
      if (nextChip) nextChip.focus();
      event.preventDefault();
    });
    els.startForm.addEventListener('submit', (event) => {
      event.preventDefault();
      startFocus(state.draft.task, state.draft.minutes);
    });

    els.pauseBtn.addEventListener('click', pauseOrResume);
    els.endBtn.addEventListener('click', () => {
      if (!state.active) return;
      if (state.active.kind === 'break') {
        finishBreakEarly();
        return;
      }
      const elapsed = activeElapsedMs(state.active, Date.now()) / 1000;
      els.endDescription.textContent = elapsed >= 1
        ? `已经坐实的 ${formatDurationShort(Math.floor(elapsed))}会留在今天，只是这一轮不算完整坐满。`
        : '这一轮才刚刚开始，结束不会记入专注时间。';
      openDialog(els.endDialog);
    });
    els.keepGoingBtn.addEventListener('click', () => els.endDialog.close());
    els.confirmEndBtn.addEventListener('click', finishFocusEarly);

    els.restBtn.addEventListener('click', () => {
      if (!lastCelebrationSession) return;
      startBreak(5);
    });
    els.againBtn.addEventListener('click', () => {
      if (!lastCelebrationSession) return;
      const session = lastCelebrationSession;
      const mins = Math.round(session.plannedSec / 60);
      closeDialogs();
      startFocus(session.task, mins);
      showToast('又坐下一轮啦，还是刚才那件小事。');
    });
    els.laterBtn.addEventListener('click', () => {
      closeDialogs();
      showToast('辛苦啦。这一轮已经稳稳留在了今天。');
    });

    els.settingsBtn.addEventListener('click', openSettings);
    els.todayPill.addEventListener('click', openStudyHistory);
    els.historyPrevMonth.addEventListener('click', () => shiftHistoryMonth(-1));
    els.historyNextMonth.addEventListener('click', () => shiftHistoryMonth(1));
    els.historyTodayBtn.addEventListener('click', () => {
      openStudyHistory();
      const todayCell = Array.from(els.historyCalendar.children).find((cell) => cell.dataset.day === historySelectedKey);
      if (todayCell) todayCell.focus({ preventScroll: true });
    });
    els.historyCalendar.addEventListener('click', (event) => {
      const cell = event.target.closest('.calendar-day[data-day]');
      if (!cell || cell.disabled) return;
      historySelectedKey = cell.dataset.day;
      renderHistory();
      const next = Array.from(els.historyCalendar.children).find((item) => item.dataset.day === historySelectedKey);
      if (next) next.focus({ preventScroll: true });
    });
    els.goalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      addGoalFromInput();
    });
    els.goalList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-goal-action]');
      const row = button && button.closest('[data-goal-id]');
      if (!button || !row || !els.goalList.contains(button)) return;
      const id = row.dataset.goalId;
      const item = state.goals.items.find((goal) => goal.id === id);
      if (!item) return;
      const action = button.dataset.goalAction;
      if (action === 'toggle') {
        item.done = !item.done;
        saveState();
        renderGoals();
        focusGoalControl(id, '.goal-toggle');
        if (item.done && state.goals.items.every((goal) => goal.done)) {
          showToast(`今天的 ${state.goals.items.length} 个小目标全部打勾啦。`);
        }
      } else if (action === 'edit') {
        editingGoalId = id;
        renderGoals();
        const input = els.goalList.querySelector('.goal-edit-input');
        if (input) {
          input.focus({ preventScroll: true });
          input.select();
        }
      } else if (action === 'cancel') {
        editingGoalId = null;
        renderGoals();
        focusGoalControl(id, '.goal-edit');
      } else if (action === 'delete') {
        const index = state.goals.items.findIndex((goal) => goal.id === id);
        if (index < 0) return;
        state.goals.items.splice(index, 1);
        if (editingGoalId === id) editingGoalId = null;
        saveState();
        renderGoals();
        const next = state.goals.items[index] || state.goals.items[index - 1];
        if (next) focusGoalControl(next.id, '.goal-toggle');
        else els.goalInput.focus({ preventScroll: true });
      }
    });
    els.goalList.addEventListener('submit', (event) => {
      const form = event.target.closest('.goal-edit-form');
      if (!form) return;
      event.preventDefault();
      const row = form.closest('[data-goal-id]');
      const input = form.querySelector('.goal-edit-input');
      if (row && input) saveGoalEdit(row.dataset.goalId, input);
    });
    els.goalList.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !event.target.classList.contains('goal-edit-input')) return;
      event.preventDefault();
      event.stopPropagation();
      const row = event.target.closest('[data-goal-id]');
      const id = row && row.dataset.goalId;
      editingGoalId = null;
      renderGoals();
      if (id) focusGoalControl(id, '.goal-edit');
    });
    els.avatarPicker.addEventListener('click', (event) => {
      const choice = event.target.closest('.avatar-choice');
      if (!choice) return;
      pendingAvatar = choice.dataset.avatar;
      $$('.avatar-choice', els.avatarPicker).forEach((item) => {
        const on = item.dataset.avatar === pendingAvatar;
        item.classList.toggle('is-selected', on);
        item.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    });
    els.avatarPicker.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      const buttons = $$('.avatar-choice', els.avatarPicker);
      const current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      const direction = (event.key === 'ArrowRight' || event.key === 'ArrowDown') ? 1 : -1;
      const next = (current + direction + buttons.length) % buttons.length;
      buttons[next].focus();
      event.preventDefault();
    });
    els.volumeRange.addEventListener('input', () => {
      els.volumeOutput.textContent = `${els.volumeRange.value}%`;
      Sound.setVolume(Number(els.volumeRange.value) / 100);
    });
    els.soundOptions = $('#soundOptions');
    els.soundOptions.addEventListener('change', () => {
      const checked = $('input[name="ambient"]:checked');
      lastSelectedSound = checked ? checked.value : 'off';
      // 设置里换声音时立即预览对应的书房；取消设置会在 close 时随已保存音色恢复。
      applyRoomTheme(lastSelectedSound === 'off' ? 'rain' : lastSelectedSound);
      if (lastSelectedSound === 'off') {
        Sound.stop();
      } else {
        Sound.ensure();
        Sound.start(lastSelectedSound, Number(els.volumeRange.value) / 100);
      }
    });
    els.settingsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applySettingsFromForm();
    });
    els.resetDataBtn.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        els.resetDataBtn.classList.add('is-confirming');
        els.resetDataBtn.textContent = '再点一次，确认全部清空';
        resetTimer = setTimeout(resetResetButton, 3500);
        return;
      }
      resetEverything();
    });

    els.soundBtn.addEventListener('click', () => {
      Sound.ensure();
      if (state.settings.sound === 'off') {
        state.settings.sound = state.settings.lastSound || 'rain';
        if (state.settings.sound === 'off') state.settings.sound = 'rain';
        state.settings.lastSound = state.settings.sound;
        Sound.start(state.settings.sound, state.settings.volume);
        showToast(SOUND_START_TOASTS[state.settings.sound] || '环境音轻轻响起来了。');
      } else {
        state.settings.lastSound = state.settings.sound;
        state.settings.sound = 'off';
        Sound.stop();
        showToast('环境音关掉了，安静也很好。');
      }
      saveState();
      syncSoundButton();
    });
    els.pipBtn.addEventListener('click', openPip);
    els.phoneBtn.addEventListener('click', openPhoneDialog);
    els.copyPhoneUrl.addEventListener('click', copyPhoneAddress);
    els.phoneOther.addEventListener('click', (event) => {
      const button = event.target.closest('.phone-alt-btn');
      if (!button) return;
      selectPhoneAddress(Number(button.dataset.phoneIndex));
    });
    els.phoneDialog.addEventListener('close', () => {
      phoneRequestSeq++;
      resetPhoneCopyButton();
    });
    els.fullBtn.addEventListener('click', () => {
      if (!document.fullscreenEnabled) {
        showToast('这个浏览器不支持网页全屏，可以用浏览器的全屏阅读模式。');
        return;
      }
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => showToast('没有进入全屏，不过书桌一直在这里。'));
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
    document.addEventListener('fullscreenchange', () => {
      els.fullBtn.title = document.fullscreenElement ? '退出全屏' : '全屏自习';
      els.fullBtn.setAttribute('aria-label', document.fullscreenElement ? '退出全屏' : '全屏自习');
    });

    $$('[data-close-dialog]').forEach((button) => {
      button.addEventListener('click', () => {
        const dialog = document.getElementById(button.dataset.closeDialog);
        if (dialog && dialog.open) dialog.close();
      });
    });
    $$('dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    });
    els.settingsDialog.addEventListener('close', () => {
      resetResetButton();
      // 取消设置时，如果刚才只是试听了环境音，恢复成已保存的状态
      if (state.settings.sound === 'off') Sound.stop();
      else {
        Sound.ensure();
        Sound.start(state.settings.sound, state.settings.volume);
      }
      syncSoundButton();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        tick();
        if (state.active && state.active.status === 'running') acquireWakeLock();
      }
    });
    window.addEventListener('beforeunload', () => {
      // 主动把正在跑的时间点保存一次，暂停状态之外的进度完全由时间戳推导
      saveState();
    });
    document.addEventListener('pointerdown', function firstGesture() {
      if (state.settings.sound !== 'off' && !document.hidden) {
        Sound.ensure();
        Sound.start(state.settings.sound, state.settings.volume);
      }
    }, { once: true, capture: true });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        // 原生 dialog 自己会处理 Esc；这里不再额外拦截
      }
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    els.roomSvg.innerHTML = Art.roomBase();
    els.seatsLayer = document.getElementById('seatsLayer');
    bindEvents();
    syncSoundButton();
    syncPipButton();
    renderState();
    tick();
    window.setInterval(tick, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

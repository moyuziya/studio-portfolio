/* Defy Fate v5.0 — Tier-1 Online 2-4P Same-Fate Racing Arena + Tier-3 Offline 10-Char Challenge Code Module
 * Pure Chrome 61+ ES5, zero native text boxes, zero network APIs, zero external URLs, zero competitor names!
 * Real-time transport is dynamically discovered ONLY via global.YumoOnlineArena when injected by package_game.py.
 */
(function (global) {
  'use strict';

  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var GAME_ID = 'life-simulator';
  var MAX_PLAYERS = 4;

  var PRESET_NICKS_CN = ['青莲散修', '星海天骄', '沪上财阀', '大漠寻龙客', '墨羽书生', '紫霄剑尊'];
  var PRESET_NICKS_EN = ['Lotus Sage', 'Starborne', 'Apex Mogul', 'Relic Seeker', 'Ink Blade', 'Jade Sovereign'];

  var BOT_ROSTER_CN = [
    { nick: '青云剑客', bias: 'xianxia', style: '稳健冲仙' },
    { nick: '沪上风投王', bias: 'finance', style: '险中爆富' },
    { nick: '星海炼丹师', bias: 'cosmos', style: '极速跃迁' }
  ];
  var BOT_ROSTER_EN = [
    { nick: 'Azure Blade', bias: 'xianxia', style: 'Ascension' },
    { nick: 'Apex Mogul', bias: 'finance', style: 'High-Roller' },
    { nick: 'Star Alchemist', bias: 'cosmos', style: 'Starship' }
  ];

  var EMOTE_TEXT_CN = { ascend: '飞升了！', rich: '爆富啦！', rip: '寄了寄了', duel: '不服来战！' };
  var EMOTE_TEXT_EN = { ascend: 'Ascended!', rich: 'Rich!', rip: 'RIP!', duel: 'Duel me!' };

  var FATE_BUREAUS = [
    { id: 1, num: '01', cn: '寒门逆袭', en: 'Rags to Crown', seed: 31249 },
    { id: 2, num: '02', cn: '绝地修仙', en: 'Arcane Ascent', seed: 39168 },
    { id: 3, num: '03', cn: '商海称王', en: 'Capital Titan', seed: 47087 },
    { id: 4, num: '04', cn: '星海远征', en: 'Mars Horizon', seed: 55006 },
    { id: 5, num: '05', cn: '乐圣殿堂', en: 'Virtuoso Hall', seed: 62925 },
    { id: 6, num: '06', cn: '大漠寻龙', en: 'Relic Seeker', seed: 11844 },
    { id: 7, num: '07', cn: '豪门试炼', en: 'Gilded Trial', seed: 19763 },
    { id: 8, num: '08', cn: '独游封神', en: 'Indie Legend', seed: 27682 },
    { id: 9, num: '09', cn: '锦鲤天选', en: 'Golden Koi', seed: 35601 },
    { id: 10, num: '10', cn: '岁时狂澜', en: 'Midnight Tide', seed: 43520 },
    { id: 11, num: '11', cn: '双骄博弈', en: 'Twin Rivals', seed: 51439 },
    { id: 12, num: '12', cn: '百年终局', en: 'Century Apex', seed: 59358 }
  ];

  function isEn() {
    var C = global.LIFE_CONTENT;
    return !!(C && C.lang === 'en');
  }

  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function mkEl(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }

  function hashSeed(str, roundNum) {
    var s = String(str || 'FATE') + '#' + String(roundNum || 1);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return ((h % 65530) + 1) & 0xffff;
  }

  function fmtNum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function getArena() {
    return (global.YumoOnlineArena && typeof global.YumoOnlineArena.isAvailable === 'function' && global.YumoOnlineArena.isAvailable())
      ? global.YumoOnlineArena
      : null;
  }

  // ==================== SHARED CONTROLLER STATE ====================
  var hooks = null;
  var nickIdx = 0;
  var keypadMode = 'room';
  var keypadBuf = '';
  var keypadCallback = null;

  var activeBureau = null; // selected from FATE_BUREAUS (zero-code cross-city same-fate trial!)
  var lastFateStamp = '';
  var lastChallengeVerdict = '';

  var arena = {
    active: false,
    inRoom: false,
    inRace: false,
    roomCode: '',
    matchRound: 1,
    sharedSeed: 0,
    mySeat: 1,
    isHost: true,
    seats: {},
    botTimer: null,
    emoteTimers: {},
    lastReportedDecade: -1
  };

  // ==================== DOM REFS ====================
  var btnModeArena = null;
  var elArenaPanel = null;
  var btnArenaNick = null;
  var btnArenaQuick = null;
  var btnArenaCreate = null;
  var btnArenaJoin = null;
  var elArenaStatus = null;
  var elArenaLobby = null;
  var elArenaRoomCode = null;
  var elArenaInvite = null;
  var elArenaSeatsList = null;
  var btnArenaStartNow = null;
  var btnArenaLeave = null;

  var elChallengeTargetBanner = null;
  var elLifeChallengeBanner = null;
  var elBureauGrid = null;
  var elEndChallengeVerdict = null;
  var elEndChallengeCard = null;
  var elEndChallengeCode = null;
  var elEndChallengeTip = null;

  var elRaceHud = null;
  var elRaceSeats = null;
  var elRaceTicker = null;
  var elEmoteRow = null;

  var modalKeypad = null;
  var elKeypadTitle = null;
  var elKeypadSub = null;
  var elKeypadDisplay = null;
  var elKeypadError = null;
  var elKeypadGrid = null;
  var btnKeypadClose = null;
  var btnKeypadBack = null;
  var btnKeypadClear = null;
  var btnKeypadConfirm = null;

  var modalArenaResult = null;
  var elArenaResSub = null;
  var elArenaPodiumList = null;
  var btnArenaResClose = null;
  var btnArenaRematch = null;
  var btnArenaPoster = null;
  var btnArenaExit = null;

  function myNick() {
    var list = isEn() ? PRESET_NICKS_EN : PRESET_NICKS_CN;
    return list[nickIdx % list.length];
  }

  function updateNickButton() {
    if (!btnArenaNick) return;
    btnArenaNick.textContent = (isEn() ? 'Alias: ' : '道号：') + myNick();
  }

  // ==================== ZERO-INPUT 4-CHAR ROOM BUTTON KEYPAD ====================
  function renderKeypadDisplay() {
    if (!elKeypadDisplay) return;
    var padded = keypadBuf;
    while (padded.length < 4) padded += '_';
    elKeypadDisplay.textContent = padded.split('').join(' ');
  }

  function showKeypadError(msg) {
    if (!elKeypadError) return;
    if (!msg) {
      elKeypadError.classList.add('is-hidden');
      return;
    }
    elKeypadError.textContent = msg;
    elKeypadError.classList.remove('is-hidden');
  }

  function buildKeypadGrid() {
    if (!elKeypadGrid) return;
    clearEl(elKeypadGrid);
    for (var i = 0; i < ALPHABET.length; i++) {
      (function (ch) {
        var btn = mkEl('button', 'kp-key', ch);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          if (keypadBuf.length < 4) {
            keypadBuf += ch;
            renderKeypadDisplay();
            showKeypadError('');
          }
        });
        elKeypadGrid.appendChild(btn);
      })(ALPHABET.charAt(i));
    }
  }

  function openKeypad(mode, onSubmit) {
    keypadMode = 'room';
    keypadBuf = '';
    keypadCallback = onSubmit || null;
    if (elKeypadTitle) {
      elKeypadTitle.textContent = isEn() ? 'Enter 4-Char Room Code' : '输入 4 位在线房号';
    }
    if (elKeypadSub) {
      elKeypadSub.textContent = isEn() ? 'Tap 4 characters to join your friends live!' : '点选 4 位房号直接进入同命盘竞速房';
    }
    if (btnKeypadConfirm) {
      btnKeypadConfirm.textContent = isEn() ? 'Join Room' : '立即进房';
    }
    renderKeypadDisplay();
    showKeypadError('');
    if (modalKeypad) modalKeypad.classList.remove('is-hidden');
  }

  function closeKeypad() {
    if (modalKeypad) modalKeypad.classList.add('is-hidden');
  }

  function submitKeypad() {
    if (keypadBuf.length < 4) {
      showKeypadError(isEn() ? 'Please enter all 4 characters' : '请输入完整 4 位房号');
      return;
    }
    var code4 = keypadBuf.slice(0, 4);
    closeKeypad();
    if (typeof keypadCallback === 'function') keypadCallback(code4);
  }

  // ==================== TIER-3 ZERO-CODE CROSS-CITY NAMED FATE BUREAUS (#01-#12) ====================
  function formatBureauLabel(b) {
    if (!b) return '';
    return isEn() ? ('Trial #' + b.num + ' · ' + b.en) : ('天命第' + b.num + '局 · ' + b.cn);
  }

  function renderBureauGrid() {
    if (!elBureauGrid) return;
    clearEl(elBureauGrid);
    for (var i = 0; i < FATE_BUREAUS.length; i++) {
      (function (b) {
        var isAct = !!(activeBureau && activeBureau.id === b.id);
        var btn = mkEl('button', 'bureau-btn' + (isAct ? ' is-active' : ''), '#' + b.num + ' ' + (isEn() ? b.en : b.cn));
        btn.type = 'button';
        btn.addEventListener('click', function () {
          selectFateBureau(b);
        });
        elBureauGrid.appendChild(btn);
      })(FATE_BUREAUS[i]);
    }
  }

  function renderChallengeTargetBanners() {
    var text = '';
    if (activeBureau) {
      text = isEn()
        ? ('CROSS-CITY ' + formatBureauLabel(activeBureau) + ' · Exact same 10-card draft & century seed worldwide!')
        : ('异地零口令同盘 · 【' + formatBureauLabel(activeBureau) + '】· 好友选同一局号即共享完全相同十抽卡池！');
    }
    if (elChallengeTargetBanner) {
      elChallengeTargetBanner.textContent = text;
      elChallengeTargetBanner.classList.toggle('is-hidden', !text);
    }
    if (elLifeChallengeBanner) {
      elLifeChallengeBanner.textContent = text;
      elLifeChallengeBanner.classList.toggle('is-hidden', !text);
    }
  }

  function selectFateBureau(b) {
    if (!b) return;
    leaveArenaRoom(true);
    activeBureau = b;
    renderBureauGrid();
    renderChallengeTargetBanners();
    if (hooks && typeof hooks.startChallengeSetup === 'function') {
      hooks.startChallengeSetup(b);
    }
  }

  function clearChallengeTarget() {
    activeBureau = null;
    renderBureauGrid();
    renderChallengeTargetBanners();
  }

  function buildRunFateStamp(info) {
    if (!info) return '';
    if (arena.inRace) {
      return isEn() ? 'Live 2-4P Same-Fate Race' : '在线 2–4 人同命盘竞速房';
    }
    if (activeBureau) {
      return (isEn() ? 'Same-Fate ' : '异地同盘 · ') + formatBureauLabel(activeBureau);
    }
    if (info.mode === 'daily') {
      return isEn()
        ? ('Global Daily Fate · ' + (info.todayLabel || ''))
        : ('今日全服同命盘 · ' + (info.todayLabel || ''));
    }
    return isEn()
      ? ('Gen ' + (info.gen || 1) + ' Defy Fate Legend')
      : ('第' + (info.gen || 1) + '代逆天改命 · 百年档案');
  }

  // ==================== TIER-1 ONLINE 2-4P SAME-FATE RACING ARENA ====================
  function setArenaStatus(msg) {
    if (!elArenaStatus) return;
    if (!msg) { elArenaStatus.classList.add('is-hidden'); return; }
    elArenaStatus.textContent = msg;
    elArenaStatus.classList.remove('is-hidden');
  }

  function renderLobbySeats() {
    if (!elArenaSeatsList) return;
    clearEl(elArenaSeatsList);
    for (var s = 1; s <= MAX_PLAYERS; s++) {
      var p = arena.seats[s];
      var cls = 'arena-seat-chip' + (p ? ' is-filled' : '');
      var label = p
        ? ('P' + s + ' · ' + p.nick + (s === arena.mySeat ? (isEn() ? ' (You)' : '（我）') : '') + (p.isBot ? (isEn() ? ' [AI]' : ' · 修士') : ''))
        : ('P' + s + ' · ' + (isEn() ? 'Open Seat' : '虚位以待'));
      elArenaSeatsList.appendChild(mkEl('div', cls, label));
    }
  }

  function renderRaceHud() {
    if (!elRaceHud || !elRaceSeats) return;
    if (!arena.inRace) {
      elRaceHud.classList.add('is-hidden');
      return;
    }
    elRaceHud.classList.remove('is-hidden');
    clearEl(elRaceSeats);
    var seatIds = Object.keys(arena.seats).sort();
    for (var i = 0; i < seatIds.length; i++) {
      var p = arena.seats[seatIds[i]];
      if (!p) continue;
      var cls = 'race-seat';
      if (p.seat === arena.mySeat) cls += ' is-me';
      if (p.diedEarly) cls += ' is-dead';
      else if (p.track === 'xianxia') cls += ' is-ascend';
      var card = mkEl('div', cls);
      var top = mkEl('div', 'race-seat-top');
      top.appendChild(mkEl('span', '', p.nick + (p.seat === arena.mySeat ? (isEn() ? '(Me)' : '(我)') : '')));
      top.appendChild(mkEl('span', '', (isEn() ? ('Age ' + (p.age || 0)) : ((p.age || 0) + '岁')) + (p.ended ? ' ✓' : '')));
      card.appendChild(top);
      var subText = p.diedEarly
        ? (isEn() ? 'Early Fall!' : '中途暴毙！')
        : ((p.trackLabel || (isEn() ? 'Rising' : '初入世')) + ' · ' + (isEn() ? ('W ' + (p.wealth || 0)) : ('家境' + (p.wealth || 0))) + (p.score ? (' · ' + fmtNum(p.score)) : ''));
      card.appendChild(mkEl('div', 'race-seat-sub', subText));
      if (p.emoteText) {
        card.appendChild(mkEl('span', 'race-emote-pop', p.emoteText));
      }
      elRaceSeats.appendChild(card);
    }
  }

  function setTicker(msg) {
    if (elRaceTicker && msg) elRaceTicker.textContent = msg;
  }

  function popSeatEmote(seat, emoteId) {
    var p = arena.seats[seat];
    if (!p) return;
    var dict = isEn() ? EMOTE_TEXT_EN : EMOTE_TEXT_CN;
    p.emoteText = dict[emoteId] || dict.duel;
    renderRaceHud();
    if (arena.emoteTimers[seat]) clearTimeout(arena.emoteTimers[seat]);
    arena.emoteTimers[seat] = setTimeout(function () {
      if (arena.seats[seat]) {
        arena.seats[seat].emoteText = '';
        renderRaceHud();
      }
    }, 2600);
  }

  function stopBotTicker() {
    if (arena.botTimer) {
      clearInterval(arena.botTimer);
      arena.botTimer = null;
    }
  }

  function makeDetRng(seedInt) {
    var s = (seedInt | 0) || 777;
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul ? Math.imul(s ^ (s >>> 15), 1 | s) : ((s ^ (s >>> 15)) * (1 | s));
      t = (t + (Math.imul ? Math.imul(t ^ (t >>> 7), 61 | t) : ((t ^ (t >>> 7)) * (61 | t)))) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fillMissingSeatsWithBots() {
    var roster = isEn() ? BOT_ROSTER_EN : BOT_ROSTER_CN;
    var bi = 0;
    for (var s = 1; s <= MAX_PLAYERS; s++) {
      if (!arena.seats[s]) {
        var tpl = roster[bi % roster.length];
        bi++;
        var rng = makeDetRng(arena.sharedSeed + s * 997);
        var willDieEarly = (bi === 3) ? (rng() < 0.55) : (rng() < 0.14);
        var willAscend = !willDieEarly && tpl.bias === 'xianxia';
        var finalAge = willDieEarly ? (32 + Math.floor(rng() * 14)) : (willAscend ? (116 + Math.floor(rng() * 34)) : (78 + Math.floor(rng() * 24)));
        var track = willAscend ? 'xianxia' : tpl.bias;
        var wealthPeak = willDieEarly
          ? (18 + Math.floor(rng() * 14))
          : (tpl.bias === 'finance' ? (86 + Math.floor(rng() * 28)) : (48 + Math.floor(rng() * 30)));
        arena.seats[s] = {
          seat: s,
          nick: tpl.nick,
          isBot: true,
          age: 0,
          wealth: 10 + Math.floor(rng() * 8),
          mood: 75,
          track: 'none',
          trackLabel: isEn() ? 'Drafting' : '开局三抽',
          score: 0,
          ended: false,
          diedEarly: false,
          endingName: '',
          endingTier: 'A',
          emoteText: '',
          _plan: {
            finalAge: finalAge,
            willDieEarly: willDieEarly,
            track: track,
            wealthPeak: wealthPeak,
            finalScore: willDieEarly ? (6800 + Math.floor(rng() * 4200)) : (willAscend ? (21500 + Math.floor(rng() * 8500)) : (17500 + Math.floor(rng() * 10500))),
            emoteRoll: rng()
          }
        };
      }
    }
  }

  function botEndingForPlan(plan) {
    if (plan.willDieEarly) {
      return { name: isEn() ? 'Speedrun Encore' : '中途暴毙 · 速通重开', tier: 'C' };
    }
    if (plan.track === 'xianxia') {
      return { name: isEn() ? 'Eternal Sword Sovereign' : '万古剑尊 · 羽化飞升', tier: 'SSR' };
    }
    if (plan.track === 'cosmos') {
      return { name: isEn() ? 'Interstellar Navigator' : '星海领航员 · 文明先驱', tier: 'SSR' };
    }
    if (plan.wealthPeak >= 85) {
      return { name: isEn() ? 'Global Capital Titan' : '资本巨擘 · 万亿首富', tier: 'S' };
    }
    return { name: isEn() ? 'Legendary Tycoon' : '一代宗师 · 传奇名宿', tier: 'S' };
  }

  function startBotRaceSimulation() {
    stopBotTicker();
    arena.botTimer = setInterval(function () {
      if (!arena.inRace) { stopBotTicker(); return; }
      var anyRunning = false;
      for (var s = 1; s <= MAX_PLAYERS; s++) {
        var p = arena.seats[s];
        if (!p || !p.isBot || p.ended) continue;
        anyRunning = true;
        var plan = p._plan;
        p.age = Math.min(plan.finalAge, (p.age || 0) + 10);
        var ratio = Math.min(1, p.age / Math.max(1, plan.finalAge));
        p.wealth = Math.round(10 + (plan.wealthPeak - 10) * ratio);
        p.score = Math.round(plan.finalScore * ratio);
        if (p.age >= 28 && p.track === 'none') {
          p.track = plan.track;
          var C = global.LIFE_CONTENT;
          p.trackLabel = (C && C.UI && C.UI.trackNames && C.UI.trackNames[plan.track]) || (isEn() ? 'Rising' : '逆袭崛起');
          if (plan.track === 'xianxia') {
            setTicker(isEn() ? (p.nick + ' entered Hidden Arcane Ascension at Age ' + p.age + '!') : (p.nick + ' ' + p.age + '岁误入仙洞，踏上【修仙飞升线】！'));
            popSeatEmote(s, 'ascend');
          } else if (p.wealth >= 60) {
            setTicker(isEn() ? (p.nick + ' surged to Wealth ' + p.wealth + ' at Age ' + p.age + '!') : (p.nick + ' ' + p.age + '岁家境暴涨至 ' + p.wealth + '，冲刺首富！'));
            if (plan.emoteRoll > 0.5) popSeatEmote(s, 'rich');
          }
        }
        if (p.age >= plan.finalAge) {
          p.ended = true;
          p.diedEarly = !!plan.willDieEarly;
          var endInfo = botEndingForPlan(plan);
          p.endingName = endInfo.name;
          p.endingTier = endInfo.tier;
          p.score = plan.finalScore;
          if (p.diedEarly) {
            setTicker(isEn() ? (p.nick + ' fell early at Age ' + p.age + '!') : (p.nick + ' ' + p.age + '岁中途暴毙，提前出局！'));
            popSeatEmote(s, 'rip');
          } else {
            setTicker(isEn() ? (p.nick + ' finished [' + p.endingName + '] (' + fmtNum(p.score) + ')!') : (p.nick + ' 结卷【' + p.endingName + '】· ' + fmtNum(p.score) + ' 战力！'));
          }
        }
      }
      renderRaceHud();
      if (modalArenaResult && !modalArenaResult.classList.contains('is-hidden')) {
        renderArenaPodiumModal();
      }
      if (!anyRunning) stopBotTicker();
    }, 2200);
  }

  function launchArenaRaceMatch(roomCode, playersArr, mySeatNum) {
    arena.active = true;
    arena.inRoom = true;
    arena.inRace = true;
    arena.roomCode = roomCode || arena.roomCode || 'RACE';
    arena.mySeat = mySeatNum || arena.mySeat || 1;
    arena.sharedSeed = hashSeed(arena.roomCode, arena.matchRound);
    arena.lastReportedDecade = -1;

    var nextSeats = {};
    if (Array.isArray(playersArr) && playersArr.length > 0) {
      for (var i = 0; i < playersArr.length; i++) {
        var pl = playersArr[i];
        var sn = pl.seat || (i + 1);
        nextSeats[sn] = {
          seat: sn,
          nick: pl.nick || pl.nickname || ((isEn() ? 'Rival ' : '道友') + sn),
          isBot: false,
          age: 0,
          wealth: 10,
          mood: 70,
          track: 'none',
          trackLabel: isEn() ? 'Drafting' : '开局三抽',
          score: 0,
          ended: false,
          diedEarly: false,
          endingName: '',
          endingTier: 'B',
          emoteText: ''
        };
      }
    }
    if (!nextSeats[arena.mySeat]) {
      nextSeats[arena.mySeat] = {
        seat: arena.mySeat,
        nick: myNick(),
        isBot: false,
        age: 0,
        wealth: 10,
        mood: 70,
        track: 'none',
        trackLabel: isEn() ? 'Drafting' : '开局三抽',
        score: 0,
        ended: false,
        diedEarly: false,
        endingName: '',
        endingTier: 'B',
        emoteText: ''
      };
    }
    arena.seats = nextSeats;
    fillMissingSeatsWithBots();
    if (elArenaLobby) elArenaLobby.classList.add('is-hidden');
    setArenaStatus(isEn()
      ? ('Room [' + arena.roomCode + '] matched! Lock your 3 Fate Cards & begin!')
      : ('竞速房【' + arena.roomCode + '】已开盘！全房共享相同十抽卡池，快锁 3 张神卡发车！'));
    renderRaceHud();
    if (hooks && typeof hooks.onArenaSeedReady === 'function') {
      hooks.onArenaSeedReady(arena.sharedSeed, arena.roomCode);
    }
  }

  function buildArenaHandlers() {
    var title = isEn() ? 'Defy Fate: 3 Draws to Legend' : '逆天改命：开局三抽定百年';
    return {
      maxPlayers: MAX_PLAYERS,
      autoStart: false,
      gameTitle: title,
      nickname: myNick(),
      elo: hooks && hooks.getBestScore ? hooks.getBestScore() : 1000,
      fallbackMs: 3500,
      onQueued: function () {
        setArenaStatus(isEn() ? 'Matching live rivals (3.5s auto-fill AI cultivators)...' : '正在匹配全服同命道友（3.5 秒无人将由拟真高阶修士补位）...');
      },
      onQuietQueue: function () {
        var A = getArena();
        if (A) A.leave();
        var simCode = 'R' + String(100 + Math.floor(Math.random() * 899));
        arena.matchRound = 1;
        launchArenaRaceMatch(simCode, [{ seat: 1, nick: myNick() }], 1);
      },
      onMatched: function (msg) {
        setArenaStatus(isEn() ? ('Matched into Room [' + msg.roomCode + ']! Connecting...') : ('匹配成功！正在进入竞速房【' + msg.roomCode + '】...'));
      },
      onWaiting: function (msg) {
        arena.inRoom = true;
        arena.isHost = true;
        arena.mySeat = msg.seat || 1;
        arena.roomCode = msg.roomCode || arena.roomCode;
        arena.seats = {};
        arena.seats[arena.mySeat] = { seat: arena.mySeat, nick: myNick(), isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
        if (elArenaRoomCode) elArenaRoomCode.textContent = arena.roomCode;
        if (elArenaInvite) elArenaInvite.textContent = msg.inviteText || ((isEn() ? 'Room Code: ' : '房号：') + arena.roomCode);
        if (elArenaLobby) elArenaLobby.classList.remove('is-hidden');
        if (btnArenaStartNow) btnArenaStartNow.classList.remove('is-hidden');
        renderLobbySeats();
        setArenaStatus(isEn() ? 'Room created! Share code or launch now with AI rivals.' : '房间已建好！发房号给好友，或直接点下方立即发车！');
      },
      onRoomJoined: function (msg) {
        arena.inRoom = true;
        arena.isHost = false;
        arena.mySeat = msg.seat || 2;
        arena.roomCode = msg.roomCode || arena.roomCode;
        arena.seats = {};
        var list = msg.players || [];
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          arena.seats[p.seat] = { seat: p.seat, nick: p.nick || ('P' + p.seat), isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
        }
        if (elArenaRoomCode) elArenaRoomCode.textContent = arena.roomCode;
        if (elArenaInvite) elArenaInvite.textContent = (isEn() ? 'Joined Room [' : '已加入房间【') + arena.roomCode + (isEn() ? '] · Waiting for Host to launch...' : '】· 等待房主点击发车...');
        if (elArenaLobby) elArenaLobby.classList.remove('is-hidden');
        if (btnArenaStartNow) btnArenaStartNow.classList.add('is-hidden');
        renderLobbySeats();
        setArenaStatus('');
      },
      onPlayerJoined: function (msg) {
        var list = msg.players || [];
        for (var i = 0; i < list.length; i++) {
          var p = list[i];
          if (!arena.seats[p.seat]) {
            arena.seats[p.seat] = { seat: p.seat, nick: p.nick || ('P' + p.seat), isBot: false, age: 0, wealth: 10, mood: 70, track: 'none', score: 0, ended: false };
          }
        }
        renderLobbySeats();
        setArenaStatus(isEn() ? ('Player joined! (' + list.length + '/' + MAX_PLAYERS + ')') : ('道友已入座！（当前 ' + list.length + '/' + MAX_PLAYERS + ' 人）'));
      },
      onMatchStart: function (msg) {
        launchArenaRaceMatch(msg.roomCode || arena.roomCode, msg.players || [], msg.mySeat || arena.mySeat);
      },
      onStateSync: function (msg) {
        var snap = msg && msg.snapshot;
        if (!snap || !snap.seat) return;
        var s = snap.seat;
        if (!arena.seats[s]) arena.seats[s] = { seat: s, nick: snap.nick || ('P' + s), isBot: false };
        var cur = arena.seats[s];
        cur.nick = snap.nick || cur.nick;
        cur.age = snap.age || 0;
        cur.wealth = snap.wealth || 0;
        cur.mood = snap.mood || 0;
        cur.track = snap.track || 'none';
        cur.trackLabel = snap.trackLabel || cur.trackLabel;
        cur.score = snap.score || 0;
        cur.ended = !!snap.ended;
        cur.diedEarly = !!snap.diedEarly;
        cur.endingName = snap.endingName || cur.endingName;
        cur.endingTier = snap.endingTier || cur.endingTier;
        if (snap.eventNote) setTicker(snap.eventNote);
        renderRaceHud();
        if (modalArenaResult && !modalArenaResult.classList.contains('is-hidden')) {
          renderArenaPodiumModal();
        }
      },
      onAction: function (msg) {
        var p = msg && msg.payload;
        if (p && p.kind === 'decade' && p.note) setTicker(p.note);
      },
      onEmote: function (msg) {
        if (msg && msg.seat) popSeatEmote(msg.seat, msg.emoteId || 'duel');
      },
      onRematchStart: function (msg) {
        arena.matchRound += 1;
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        launchArenaRaceMatch(msg.roomCode || arena.roomCode, msg.players || [], msg.mySeat || arena.mySeat);
      },
      onPlayerLeft: function (msg) {
        if (msg && msg.seat && arena.seats[msg.seat]) {
          setTicker(isEn() ? (arena.seats[msg.seat].nick + ' left the room') : (arena.seats[msg.seat].nick + ' 离开了竞速房'));
        }
      },
      onError: function (err) {
        setArenaStatus((err && err.message) || (isEn() ? 'Online room unavailable; use Daily Fate, 12 Trials, or AI race.' : '联机房暂不可用，可一键 AI 竞速或切「同盘对决」12 大天命局'));
      },
      onFallback: function (err) {
        var A = getArena();
        if (A) A.leave();
        var fallbackCode = arena.roomCode || ('F' + String(100 + Math.floor(Math.random() * 899)));
        arena.matchRound = 1;
        launchArenaRaceMatch(fallbackCode, [{ seat: 1, nick: myNick() }], 1);
        setArenaStatus((err && err.message) || (isEn() ? 'Switched to Same-Fate 4P AI Rival Race!' : '联机线路暂不可达，已秒切同命盘 4 人拟真修士竞速！'));
      },
      onDisconnect: function () {
        if (arena.inRoom && !arena.inRace) {
          setArenaStatus(isEn() ? 'Disconnected from lobby.' : '联机连接已断开，可重连或直接随机秒匹');
        }
      }
    };
  }

  function leaveArenaRoom(silent) {
    stopBotTicker();
    var A = getArena();
    if (A) A.leave();
    arena.active = false;
    arena.inRoom = false;
    arena.inRace = false;
    arena.roomCode = '';
    arena.seats = {};
    if (elArenaLobby) elArenaLobby.classList.add('is-hidden');
    if (elRaceHud) elRaceHud.classList.add('is-hidden');
    if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
    if (!silent) setArenaStatus('');
  }

  function renderArenaPodiumModal() {
    if (!elArenaPodiumList) return;
    clearEl(elArenaPodiumList);
    var arr = [];
    var maxWealth = -1;
    var keys = Object.keys(arena.seats);
    for (var i = 0; i < keys.length; i++) {
      var p = arena.seats[keys[i]];
      if (!p) continue;
      arr.push(p);
      if ((p.wealth || 0) > maxWealth) maxWealth = p.wealth || 0;
    }
    arr.sort(function (a, b) {
      if (!!a.ended !== !!b.ended) return a.ended ? -1 : 1;
      return (b.score || 0) - (a.score || 0);
    });
    if (elArenaResSub) {
      elArenaResSub.textContent = (isEn() ? 'Room [' : '房间【') + arena.roomCode + (isEn() ? '] · Same 10-Card Seed Results' : '】· 全房同命盘 2–4 人并排揭晓');
    }
    for (var idx = 0; idx < arr.length; idx++) {
      var r = arr[idx];
      var row = mkEl('div', 'podium-row' + (idx === 0 ? ' is-first' : ''));
      var head = mkEl('div', 'podium-row-head');
      var rankLbl = '#' + (idx + 1) + '  ' + r.nick + (r.seat === arena.mySeat ? (isEn() ? ' (You)' : '（我）') : '');
      head.appendChild(mkEl('span', 'podium-rank', rankLbl));

      var badgeText = '';
      var badgeCls = 'podium-badge';
      if (r.diedEarly) {
        badgeText = isEn() ? 'Early Fall' : '中途暴毙';
        badgeCls += ' is-dead';
      } else if (r.track === 'xianxia') {
        badgeText = isEn() ? 'Ascended First' : '飞升成仙';
        badgeCls += ' is-ascend';
      } else if ((r.wealth || 0) >= maxWealth && maxWealth >= 40) {
        badgeText = isEn() ? 'Richest Mogul' : '爆富成首富';
        badgeCls += ' is-rich';
      } else if (idx === 0) {
        badgeText = isEn() ? 'Century #1' : '百年封神榜首';
      } else {
        badgeText = r.ended ? (r.endingTier || 'A') : (isEn() ? 'Racing...' : '冲刺中');
      }
      head.appendChild(mkEl('span', badgeCls, badgeText));
      row.appendChild(head);

      var detail = r.ended
        ? ((r.endingName || (isEn() ? 'Finished' : '已结卷')) + ' · ' + (isEn() ? ('Age ' + r.age) : ('享年' + r.age + '岁')) + ' · ' + (isEn() ? ('Wealth ' + r.wealth) : ('家境' + r.wealth)) + ' · ' + fmtNum(r.score) + (isEn() ? ' Power' : ' 战力'))
        : ((isEn() ? ('Racing at Age ' + r.age) : ('正在冲刺 ' + r.age + ' 岁')) + ' · ' + (r.trackLabel || '') + ' · ' + (isEn() ? ('Wealth ' + r.wealth) : ('家境' + r.wealth)));
      row.appendChild(mkEl('div', 'podium-meta', detail));
      elArenaPodiumList.appendChild(row);
    }
  }

  // ==================== PUBLIC HOOKS CALLED BY ENGINE.JS ====================
  function init(engineHooks) {
    hooks = engineHooks || {};
    btnModeArena = document.getElementById('btn-mode-arena');
    elArenaPanel = document.getElementById('online-arena-panel');
    btnArenaNick = document.getElementById('btn-arena-nick');
    btnArenaQuick = document.getElementById('btn-arena-quick');
    btnArenaCreate = document.getElementById('btn-arena-create');
    btnArenaJoin = document.getElementById('btn-arena-join');
    elArenaStatus = document.getElementById('arena-status-line');
    elArenaLobby = document.getElementById('arena-lobby-box');
    elArenaRoomCode = document.getElementById('arena-room-code');
    elArenaInvite = document.getElementById('arena-invite-box');
    elArenaSeatsList = document.getElementById('arena-seats-list');
    btnArenaStartNow = document.getElementById('btn-arena-start-now');
    btnArenaLeave = document.getElementById('btn-arena-leave');

    elChallengeTargetBanner = document.getElementById('challenge-target-banner');
    elLifeChallengeBanner = document.getElementById('life-challenge-banner');
    elBureauGrid = document.getElementById('bureau-grid');
    elEndChallengeVerdict = document.getElementById('end-challenge-verdict');
    elEndChallengeCard = document.getElementById('end-challenge-card');
    elEndChallengeCode = document.getElementById('end-challenge-code');
    elEndChallengeTip = document.getElementById('end-challenge-tip');

    elRaceHud = document.getElementById('arena-race-hud');
    elRaceSeats = document.getElementById('arena-race-seats');
    elRaceTicker = document.getElementById('arena-race-ticker');
    elEmoteRow = document.getElementById('arena-emote-row');

    modalKeypad = document.getElementById('modal-keypad');
    elKeypadTitle = document.getElementById('keypad-title');
    elKeypadSub = document.getElementById('keypad-sub');
    elKeypadDisplay = document.getElementById('keypad-display');
    elKeypadError = document.getElementById('keypad-error');
    elKeypadGrid = document.getElementById('keypad-grid');
    btnKeypadClose = document.getElementById('btn-keypad-close');
    btnKeypadBack = document.getElementById('btn-keypad-back');
    btnKeypadClear = document.getElementById('btn-keypad-clear');
    btnKeypadConfirm = document.getElementById('btn-keypad-confirm');

    modalArenaResult = document.getElementById('modal-arena-result');
    elArenaResSub = document.getElementById('arena-res-sub');
    elArenaPodiumList = document.getElementById('arena-podium-list');
    btnArenaResClose = document.getElementById('btn-arena-res-close');
    btnArenaRematch = document.getElementById('btn-arena-rematch');
    btnArenaPoster = document.getElementById('btn-arena-poster');
    btnArenaExit = document.getElementById('btn-arena-exit');

    buildKeypadGrid();
    renderBureauGrid();
    updateNickButton();

    if (btnKeypadClose) btnKeypadClose.addEventListener('click', closeKeypad);
    if (btnKeypadBack) btnKeypadBack.addEventListener('click', function () {
      if (keypadBuf.length > 0) { keypadBuf = keypadBuf.slice(0, keypadBuf.length - 1); renderKeypadDisplay(); showKeypadError(''); }
    });
    if (btnKeypadClear) btnKeypadClear.addEventListener('click', function () {
      keypadBuf = ''; renderKeypadDisplay(); showKeypadError('');
    });
    if (btnKeypadConfirm) btnKeypadConfirm.addEventListener('click', submitKeypad);

    if (btnArenaNick) {
      btnArenaNick.addEventListener('click', function () {
        nickIdx = (nickIdx + 1) % PRESET_NICKS_CN.length;
        updateNickButton();
      });
    }

    var A = getArena();
    if (A && btnModeArena) {
      btnModeArena.classList.remove('is-hidden');
      btnModeArena.addEventListener('click', function () {
        if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
      });
    }

    if (btnArenaQuick) {
      btnArenaQuick.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        clearChallengeTarget();
        ar.quickMatch(GAME_ID, buildArenaHandlers());
      });
    }
    if (btnArenaCreate) {
      btnArenaCreate.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        clearChallengeTarget();
        arena.matchRound = 1;
        ar.createRoom(GAME_ID, buildArenaHandlers());
      });
    }
    if (btnArenaJoin) {
      btnArenaJoin.addEventListener('click', function () {
        var ar = getArena();
        if (!ar) return;
        openKeypad('room', function (code4) {
          clearChallengeTarget();
          arena.matchRound = 1;
          ar.joinRoom(GAME_ID, code4, buildArenaHandlers());
        });
      });
    }
    if (btnArenaStartNow) {
      btnArenaStartNow.addEventListener('click', function () {
        var ar = getArena();
        var humanCnt = Object.keys(arena.seats).length;
        if (ar && humanCnt > 1) {
          ar.startMatch();
        } else {
          if (ar) ar.leave();
          launchArenaRaceMatch(arena.roomCode || 'FATE', [{ seat: arena.mySeat, nick: myNick() }], arena.mySeat);
        }
      });
    }
    if (btnArenaLeave) {
      btnArenaLeave.addEventListener('click', function () { leaveArenaRoom(false); });
    }

    if (elEmoteRow) {
      var btns = elEmoteRow.querySelectorAll('.arena-emote-btn');
      for (var ei = 0; ei < btns.length; ei++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var eid = btn.getAttribute('data-emote') || 'duel';
            popSeatEmote(arena.mySeat, eid);
            var ar = getArena();
            if (ar) ar.sendEmote(eid);
          });
        })(btns[ei]);
      }
    }

    if (btnArenaResClose) {
      btnArenaResClose.addEventListener('click', function () {
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        if (hooks && typeof hooks.openSoloEnding === 'function') hooks.openSoloEnding();
      });
    }
    if (btnArenaRematch) {
      btnArenaRematch.addEventListener('click', function () {
        var ar = getArena();
        if (ar && arena.inRoom) ar.requestRematch();
        arena.matchRound += 1;
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        launchArenaRaceMatch(arena.roomCode || 'FATE', [{ seat: arena.mySeat, nick: myNick() }], arena.mySeat);
      });
    }
    if (btnArenaPoster) {
      btnArenaPoster.addEventListener('click', function () {
        if (modalArenaResult) modalArenaResult.classList.add('is-hidden');
        if (hooks && typeof hooks.openPoster === 'function') hooks.openPoster();
      });
    }
    if (btnArenaExit) {
      btnArenaExit.addEventListener('click', function () {
        leaveArenaRoom(false);
        if (hooks && typeof hooks.backToSetup === 'function') hooks.backToSetup();
      });
    }

    // Auto-join ?room=XXXX invite URL if online arena is available!
    if (A && typeof A.getUrlRoomCode === 'function') {
      var urlRoom = A.getUrlRoomCode();
      if (urlRoom && urlRoom.length >= 4) {
        if (hooks && typeof hooks.switchToArenaMode === 'function') hooks.switchToArenaMode();
        A.joinRoom(GAME_ID, urlRoom, buildArenaHandlers());
      }
    }
  }

  function onModeChange(mode) {
    if (elArenaPanel) elArenaPanel.classList.toggle('is-hidden', mode !== 'arena');
    if (btnModeArena) btnModeArena.classList.toggle('is-active', mode === 'arena');
    if (mode !== 'arena' && arena.inRoom) {
      leaveArenaRoom(true);
    }
    if (mode !== 'free' && mode !== 'challenge') {
      // keep challenge target only in challenge/free runs
    }
  }

  function onRaceLifeStarted() {
    if (arena.inRace) {
      arena.lastReportedDecade = 0;
      renderRaceHud();
      startBotRaceSimulation();
    }
    renderChallengeTargetBanners();
  }

  function onYearProgress(info) {
    if (!arena.inRace || !info) return;
    var me = arena.seats[arena.mySeat];
    if (me) {
      me.age = info.age || 0;
      me.wealth = info.wealth || 0;
      me.mood = info.mood || 0;
      me.track = info.track || 'none';
      me.trackLabel = info.trackLabel || me.trackLabel;
      me.score = info.approxScore || 0;
    }
    var decade = Math.floor((info.age || 0) / 10);
    var shouldBroadcast = (decade > arena.lastReportedDecade && (info.age % 10 === 0)) || !!info.majorEvent;
    if (shouldBroadcast) {
      arena.lastReportedDecade = Math.max(arena.lastReportedDecade, decade);
      var note = info.majorEvent
        ? (myNick() + ' ' + info.age + (isEn() ? 'y: ' : '岁 ') + info.majorEvent)
        : (isEn()
          ? (myNick() + ' hit Age ' + info.age + ' · Wealth ' + info.wealth + ' · ' + (info.trackLabel || ''))
          : (myNick() + ' 已满 ' + info.age + ' 岁 · 家境 ' + info.wealth + ' · ' + (info.trackLabel || '')));
      setTicker(note);
      var A = getArena();
      if (A) {
        A.syncState({
          seat: arena.mySeat,
          nick: myNick(),
          age: info.age,
          wealth: info.wealth,
          mood: info.mood,
          track: info.track,
          trackLabel: info.trackLabel,
          score: info.approxScore || 0,
          ended: false,
          diedEarly: false,
          eventNote: note
        });
        A.sendAction({ kind: 'decade', note: note });
      }
    }
    renderRaceHud();
  }

  function onRunFinished(info) {
    lastFateStamp = buildRunFateStamp(info);
    lastChallengeVerdict = activeBureau
      ? (isEn() ? ('Cleared ' + formatBureauLabel(activeBureau) + '!') : ('已通关【' + formatBureauLabel(activeBureau) + '】· 晒图叫板好友同局比拼！'))
      : '';

    if (arena.inRace) {
      var me = arena.seats[arena.mySeat];
      var diedEarly = (info.age || 0) < 50;
      if (me) {
        me.age = info.age || 0;
        me.wealth = info.wealth || 0;
        me.mood = info.mood || 0;
        me.track = info.track || 'none';
        me.trackLabel = info.trackLabel || '';
        me.score = info.score || 0;
        me.ended = true;
        me.diedEarly = diedEarly;
        me.endingName = info.endingName || '';
        me.endingTier = info.endingTier || 'A';
      }
      // Fast-complete remaining AI bots within 1.2s so podium feels crisp & exciting
      for (var s = 1; s <= MAX_PLAYERS; s++) {
        var b = arena.seats[s];
        if (b && b.isBot && !b.ended && b._plan) {
          b.age = b._plan.finalAge;
          b.wealth = b._plan.wealthPeak;
          b.track = b._plan.track;
          b.score = b._plan.finalScore;
          b.ended = true;
          b.diedEarly = !!b._plan.willDieEarly;
          var eInfo = botEndingForPlan(b._plan);
          b.endingName = eInfo.name;
          b.endingTier = eInfo.tier;
        }
      }
      stopBotTicker();
      var A = getArena();
      if (A) {
        A.syncState({
          seat: arena.mySeat,
          nick: myNick(),
          age: info.age,
          wealth: info.wealth,
          mood: info.mood,
          track: info.track,
          trackLabel: info.trackLabel,
          score: info.score,
          ended: true,
          diedEarly: diedEarly,
          endingName: info.endingName,
          endingTier: info.endingTier,
          eventNote: myNick() + (isEn() ? (' finished [' + info.endingName + ']!') : (' 封神【' + info.endingName + '】！'))
        });
      }
      renderRaceHud();
      renderArenaPodiumModal();
      if (modalArenaResult) modalArenaResult.classList.remove('is-hidden');
    }
  }

  function syncEndingModal() {
    if (elEndChallengeVerdict) {
      elEndChallengeVerdict.textContent = lastChallengeVerdict;
      elEndChallengeVerdict.classList.toggle('is-hidden', !lastChallengeVerdict);
    }
    if (elEndChallengeCard && elEndChallengeCode) {
      elEndChallengeCode.textContent = lastFateStamp || '';
      elEndChallengeCard.classList.toggle('is-hidden', !lastFateStamp);
    }
  }

  function getActiveSeedOverride() {
    if (arena.inRace && arena.sharedSeed) return arena.sharedSeed;
    if (activeBureau && activeBureau.seed) return activeBureau.seed;
    return 0;
  }

  global.LifeMultiplayer = {
    init: init,
    onModeChange: onModeChange,
    onRaceLifeStarted: onRaceLifeStarted,
    onYearProgress: onYearProgress,
    onRunFinished: onRunFinished,
    syncEndingModal: syncEndingModal,
    openKeypad: openKeypad,
    selectFateBureau: selectFateBureau,
    clearChallengeTarget: clearChallengeTarget,
    getChallengeTarget: function () { return activeBureau; },
    getLastFateStamp: function () { return lastFateStamp; },
    getLastChallengeVerdict: function () { return lastChallengeVerdict; },
    getActiveSeedOverride: getActiveSeedOverride,
    getRoomCode: function () { return arena.roomCode || ''; },
    isInArenaRace: function () { return !!arena.inRace; },
    leaveArena: function () { leaveArenaRoom(true); },
    launchDemoArena: function () {
      arena.matchRound = 1;
      launchArenaRaceMatch('DEMO', [{ seat: 1, nick: myNick() }], 1);
    },
    openDemoKeypad: function () {
      openKeypad('room', function () {});
    },
    openPodiumModal: function () {
      renderArenaPodiumModal();
      if (modalArenaResult) modalArenaResult.classList.remove('is-hidden');
    }
  };
})(window);

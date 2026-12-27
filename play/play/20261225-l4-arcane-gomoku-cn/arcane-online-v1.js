/* YU MO Arcane Gomoku — Universal Online Arena + 3.5s Quickmatch Adapter v4.4
 * Strictly injected ONLY into Web Hub (moyuziya.github.io/play) and Bilibili Toy builds!
 * NEVER bundled into Xiaohongshu offline ZIP or Douyin offline static mirror.
 * Connects to free universal engine `yumo-online-arena` via window.YumoOnlineArena
 * (wss://yumo-online-arena.yumo-site-telemetry.workers.dev/ws/quickmatch/arcane-gomoku & /ws/room/arcane-gomoku/:code).
 * Pure ES5 (Chrome 61+ / iOS Safari 12+ compatible).
 */
(function (global) {
  'use strict';

  var GAME_ID = 'arcane-gomoku';
  var GHOST_NICKS_CN = [
    '寒江孤弈', '天元九段', '赤焰棋狂', '沧澜剑圣',
    '紫檀听雨', '青岚散人', '墨池破阵', '昆仑棋隐',
    '飞沙断魂', '霜月弈客', '龙渊棋痴', '星河弈手'
  ];
  var GHOST_NICKS_EN = [
    'Jade Master', '9-Dan Ghost', 'Crimson Blade', 'Frost Sage',
    'Celestial Hand', 'Obsidian Fox', 'Storm Gambits', 'Ink Ronin',
    'Lotus Warden', 'Sunless Crown', 'Azure Seer', 'Star Sovereign'
  ];

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : '';
    return /^en/i.test(lang);
  }

  function getEngine() {
    return global.__ARCANE_GOMOKU_ENGINE || null;
  }

  function getArena() {
    return global.YumoOnlineArena || null;
  }

  function pickGhostProfile(playerElo) {
    var pool = isEnglish() ? GHOST_NICKS_EN : GHOST_NICKS_CN;
    var base = Math.max(980, Number(playerElo || 1100) || 1100);
    var delta = Math.round((Math.random() - 0.35) * 140);
    var oppElo = Math.max(1020, Math.min(2400, base + delta));
    var nick = pool[Math.floor(Math.random() * pool.length)];
    var tag = 'QM' + String(10 + Math.floor(Math.random() * 89));
    return {
      roomCode: tag,
      opponentName: nick + ' (' + oppElo + ')',
      oppElo: oppElo,
      isGhost: true
    };
  }

  function findOpponentName(msg, mySeat) {
    var list = (msg && Array.isArray(msg.players)) ? msg.players : [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p && p.seat !== mySeat && p.nick) {
        return String(p.nick) + (p.elo ? (' (' + p.elo + ')') : '');
      }
    }
    if (msg && msg.opponentName) return String(msg.opponentName);
    return isEnglish() ? 'Live Rival' : '在线棋友';
  }

  function buildArenaHandlers(eng) {
    var arena = getArena();
    return {
      maxPlayers: 2,
      autoStart: true,
      fallbackMs: 3500,
      gameTitle: isEnglish() ? 'Arcane Gomoku' : '技能五子棋',
      onQueued: function () {
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? 'Scanning global Grandmaster lobby (auto-match in 3.5s)...'
            : '正在匹配全服高段棋圣（3.5秒极速开战）...'
        });
      },
      onMatched: function (msg) {
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? ('Opponent found! Entering Room [' + (msg.roomCode || 'LIVE') + ']...')
            : ('已秒匹到对手！正在进入对局房【' + (msg.roomCode || 'LIVE') + '】...')
        });
      },
      onWaiting: function (msg) {
        var code = (msg && msg.roomCode) || (arena && arena.getMeta().roomCode) || '';
        eng.onOnlineStatus({
          status: 'waiting',
          roomCode: code,
          inviteText: (msg && msg.inviteText) || (arena ? arena.buildInviteText(isEnglish() ? 'Arcane Gomoku' : '技能五子棋', code) : code)
        });
      },
      onMatchStart: function (msg) {
        var mySeat = (msg && msg.mySeat) ? Number(msg.mySeat) : (arena ? arena.getMeta().seat : 1);
        var myColor = mySeat === 2 ? 2 : 1;
        var code = (msg && msg.roomCode) || (arena && arena.getMeta().roomCode) || 'LIVE';
        eng.startOnlineMatch({
          roomCode: code,
          myColor: myColor,
          opponentName: findOpponentName(msg, mySeat),
          turnSeconds: 20,
          isGhost: false
        });
      },
      onAction: function (msg) {
        if (msg && msg.payload) eng.applyRemoteAction(msg.payload);
      },
      onEmote: function (msg) {
        if (msg && typeof msg.emoteId !== 'undefined') {
          var idx = Number(msg.emoteId);
          eng.applyRemoteAction({ type: 'emote', idx: isFinite(idx) ? idx : 0, text: String(msg.emoteId) });
        }
      },
      onRematchOffer: function () {
        eng.applyRemoteAction({ type: 'rematch_offer' });
      },
      onRematchStart: function (msg) {
        var mySeat = (msg && msg.mySeat) ? Number(msg.mySeat) : (arena ? arena.getMeta().seat : 1);
        // Alternate Black/White smoothly on rematch!
        var swapped = (msg && typeof msg.round === 'number' && msg.round % 2 === 0) ? (mySeat === 1 ? 2 : 1) : (mySeat === 2 ? 2 : 1);
        eng.applyRemoteAction({ type: 'rematch_start', myColor: swapped });
      },
      onPlayerLeft: function () {
        eng.onOnlineStatus({ status: 'opponent_left' });
      },
      onDisconnect: function (info) {
        eng.onOnlineStatus({
          status: 'disconnected',
          message: (info && info.message) || (isEnglish() ? 'Disconnected from room' : '联机连接已断开')
        });
      },
      onError: function (info) {
        eng.onOnlineStatus({
          status: 'error',
          message: (info && info.message) || (isEnglish() ? 'Room error' : '房间异常，请重试或一键全服秒匹')
        });
      },
      onQuietQueue: function () {
        if (arena) arena.leave();
        var prof = (typeof eng.getLocalProfile === 'function') ? eng.getLocalProfile() : { elo: 1100 };
        var ghost = pickGhostProfile(prof.elo);
        if (typeof eng.startGhostQuickMatch === 'function') {
          eng.startGhostQuickMatch(ghost);
        }
      }
    };
  }

  function boot() {
    var eng = getEngine();
    var arena = getArena();
    if (!eng || typeof eng.registerOnlineTransport !== 'function' || !arena) return;
    if (typeof arena.isAvailable === 'function' && !arena.isAvailable()) return;

    eng.registerOnlineTransport({
      quickMatch: function (opts) {
        var h = buildArenaHandlers(eng);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        eng.onOnlineStatus({
          status: 'searching',
          message: isEnglish()
            ? 'Scanning global Grandmaster lobby (auto-match in 3.5s)...'
            : '正在匹配全服高段棋圣（3.5秒极速开战）...'
        });
        arena.quickMatch(GAME_ID, h);
      },
      createRoom: function (opts) {
        var h = buildArenaHandlers(eng);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        arena.createRoom(GAME_ID, h);
      },
      joinRoom: function (code, opts) {
        var h = buildArenaHandlers(eng);
        h.nickname = (opts && opts.nickname) || '';
        h.elo = (opts && opts.elo) || 1000;
        arena.joinRoom(GAME_ID, code, h);
      },
      leaveRoom: function () {
        arena.leave();
      },
      sendAction: function (payload) {
        if (payload && payload.type === 'emote') {
          arena.sendEmote(typeof payload.idx === 'number' ? payload.idx : payload.text);
          return;
        }
        arena.sendAction(payload);
      },
      requestRematch: function () {
        arena.requestRematch();
      }
    });

    // Auto-prefill room code if opened via ?room=XXXX share link!
    var urlCode = arena.getUrlRoomCode();
    if (urlCode && typeof eng.prefillJoinCode === 'function') {
      eng.prefillJoinCode(urlCode);
    }
  }

  if (document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);

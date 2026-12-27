/* YU MO Online Arena — Universal Shared Client Transport Adapter v1.2.0 (Dual-Region)
 *
 * STRICT BUILD ISOLATION:
 *   Injected ONLY into Web Hub (moyuziya.github.io/play) and Bilibili Toy (bilibili_dir/)!
 *   NEVER bundled into Xiaohongshu offline ZIPs (xhs_*.zip) or Douyin Xiaozhan packages!
 *
 * DUAL-REGION AUTO-ROUTING (v1.2):
 *   - Mainland China builds (Bilibili Toy & CN Web Hub, !isEnglish()):
 *       wss://takeout.nextrat.cn/arena   (Domestic Aliyun Shanghai ICP-filed HTTPS, ~50ms, ZERO VPN!)
 *   - Overseas English builds (EN Web Hub for TikTok/YouTube/Global, isEnglish()):
 *       wss://yumo-online-arena.yumo-site-telemetry.workers.dev  (Cloudflare Global Edge, free tier)
 *   - Override via window.YUMO_ARENA_ENDPOINT if needed.
 *   - Enforces a hard 2500ms connect timeout so restricted/offline networks NEVER hang;
 *     immediately triggers onFallback / onQuietQueue to switch to Daily Seed / #1 Champion / Ghost!
 *
 * Pure ES5 (Chrome 61+ / iOS Safari 12+ compatible).
 */
(function (global) {
  'use strict';

  var CN_ENDPOINT = 'wss://takeout.nextrat.cn/arena';
  var GLOBAL_ENDPOINT = 'wss://yumo-online-arena.yumo-site-telemetry.workers.dev';
  var ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var CONNECT_TIMEOUT_MS = 2500;

  var roomWs = null;
  var lobbyWs = null;
  var pingTimer = null;
  var connectTimer = null;
  var fallbackTimer = null;
  var activeHandlers = {};
  var activeMeta = { gameId: '', roomCode: '', seat: 0, isHost: false, maxPlayers: 2 };
  var manualClose = false;

  function isEnglish() {
    var lang = (document && document.documentElement && document.documentElement.lang) ? document.documentElement.lang : '';
    return /^en/i.test(lang);
  }

  function resolveEndpoint() {
    if (global && typeof global.YUMO_ARENA_ENDPOINT === 'string' && global.YUMO_ARENA_ENDPOINT) {
      return global.YUMO_ARENA_ENDPOINT.replace(/\/+$/, '');
    }
    return isEnglish() ? GLOBAL_ENDPOINT : CN_ENDPOINT;
  }

  var ENDPOINT = resolveEndpoint();
  var HTTP_ENDPOINT = ENDPOINT.replace(/^wss:/i, 'https:').replace(/^ws:/i, 'http:');

  function genCode(len) {
    var n = len || 4;
    var out = '';
    for (var i = 0; i < n; i++) {
      out += ROOM_CHARS.charAt(Math.floor(Math.random() * ROOM_CHARS.length));
    }
    return out;
  }

  function cleanCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 6);
  }

  function isAvailable() {
    if (typeof global.WebSocket !== 'function') return false;
    // Defensive guard: never open external sockets inside XHS offline sandbox
    if (typeof global.xhs !== 'undefined' && global.xhs && global.xhs.miniTool) return false;
    return true;
  }

  function getUrlRoomCode() {
    var search = (global.location && global.location.search) ? global.location.search : '';
    var m = search.match(/[?&]room=([A-Za-z0-9]{4,6})\b/);
    return m && m[1] ? cleanCode(m[1]) : '';
  }

  function buildInviteUrl(code) {
    var loc = global.location;
    if (loc && /^https?:/i.test(loc.protocol || '') && !/127\.0\.0\.1|localhost/i.test(loc.hostname || '')) {
      return loc.origin + loc.pathname + '?room=' + encodeURIComponent(cleanCode(code));
    }
    return '';
  }

  function buildInviteText(gameTitle, code) {
    var c = cleanCode(code);
    var url = buildInviteUrl(c);
    var title = gameTitle || (isEnglish() ? 'YU MO Arena' : '墨羽联机对战');
    if (url) {
      return isEnglish()
        ? ('Play ' + title + ' live with me! Room [' + c + ']: ' + url)
        : ('来《' + title + '》跟我在线实时开黑！房号【' + c + '】点链接直进：' + url);
    }
    return isEnglish()
      ? ('Play ' + title + ' live with me! Open Online Room & enter code: ' + c)
      : ('来《' + title + '》跟我在线实时开黑！点「在线联机→进房」输房号：' + c);
  }

  function resolveNick(fallbackNick) {
    var base = String(fallbackNick || (isEnglish() ? 'Player' : '江湖玩家')).trim().slice(0, 14);
    var toy = (typeof global.toy !== 'undefined' && global.toy) ? global.toy : null;
    if (toy && typeof toy.getIdentityToken === 'function') {
      return Promise.resolve(toy.getIdentityToken()).then(function (res) {
        if (res && (res.nickname || res.uname)) return String(res.nickname || res.uname).slice(0, 14);
        return base;
      }, function () {
        return base;
      });
    }
    return Promise.resolve(base);
  }

  function cleanupRoom() {
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (connectTimer) { clearTimeout(connectTimer); connectTimer = null; }
    if (roomWs) {
      try { roomWs.onopen = roomWs.onmessage = roomWs.onerror = roomWs.onclose = null; roomWs.close(); } catch (e) {}
      roomWs = null;
    }
  }

  function cleanupLobby() {
    if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
    if (lobbyWs) {
      try { lobbyWs.onopen = lobbyWs.onmessage = lobbyWs.onerror = lobbyWs.onclose = null; lobbyWs.close(); } catch (e) {}
      lobbyWs = null;
    }
  }

  function emit(name, data) {
    var fn = activeHandlers && activeHandlers[name];
    if (typeof fn === 'function') {
      try { fn(data); } catch (e) {}
    }
  }

  function connectRoomInternal(gameId, code, isCreate, opts) {
    opts = opts || {};
    activeHandlers = opts;
    if (!isAvailable()) {
      emit('onError', {
        code: 'UNAVAILABLE',
        message: isEnglish() ? 'Real-time online room unavailable in this container; use Challenge Code!' : '当前容器不支持实时联网，请使用「异地战局挑战码」或同屏双人！'
      });
      return;
    }
    var clean = cleanCode(code);
    if (clean.length < 4) {
      emit('onError', { code: 'INVALID_CODE', message: isEnglish() ? 'Enter a valid 4-char room code' : '请输入有效 4 位房间号' });
      return;
    }

    manualClose = true;
    cleanupLobby();
    cleanupRoom();
    manualClose = false;

    var maxP = Math.max(2, Math.min(8, Number(opts.maxPlayers || 2) || 2));
    var autoStart = opts.autoStart === false ? '0' : '1';
    activeMeta = { gameId: gameId, roomCode: clean, seat: 0, isHost: !!isCreate, maxPlayers: maxP };

    resolveNick(opts.nickname).then(function (nick) {
      var elo = Number(opts.elo || 1000) || 1000;
      var wsUrl = ENDPOINT + '/ws/room/' + encodeURIComponent(gameId) + '/' + encodeURIComponent(clean) +
        '?create=' + (isCreate ? '1' : '0') +
        '&max=' + encodeURIComponent(String(maxP)) +
        '&autostart=' + autoStart +
        '&nick=' + encodeURIComponent(nick) +
        '&elo=' + encodeURIComponent(String(elo));

      try {
        roomWs = new global.WebSocket(wsUrl);
      } catch (err) {
        emit('onFallback', { code: 'CONNECT_FAIL', message: isEnglish() ? 'Live room unavailable; switched to Daily Seed / Ghost Rival.' : '实时联机暂不可达，已自动切换每日全服同题 / 榜一擂台' });
        emit('onError', { code: 'CONNECT_FAIL', message: isEnglish() ? 'Could not open room' : '联机连接失败，已自动切每日同题/榜一擂台' });
        return;
      }

      var opened = false;
      connectTimer = setTimeout(function () {
        if (!opened && roomWs && roomWs.readyState !== 1) {
          manualClose = true;
          cleanupRoom();
          manualClose = false;
          emit('onFallback', { code: 'TIMEOUT', message: isEnglish() ? 'Live room timed out (2.5s); switched to Daily Seed / Ghost Rival.' : '实时联机线路超时，已秒切每日全服同题 / 榜一擂台' });
          emit('onError', { code: 'TIMEOUT', message: isEnglish() ? 'Room connect timeout' : '联机线路暂不可达，已秒切每日同题/榜一擂台' });
        }
      }, Number(opts.connectTimeoutMs || CONNECT_TIMEOUT_MS) || CONNECT_TIMEOUT_MS);

      roomWs.onopen = function () {
        opened = true;
        if (connectTimer) { clearTimeout(connectTimer); connectTimer = null; }
        // Plain "ping" uses Cloudflare zero-cost Hibernation auto-response ("pong")
        pingTimer = setInterval(function () {
          if (roomWs && roomWs.readyState === 1) {
            try { roomWs.send('ping'); } catch (e) {}
          }
        }, 25000);
      };

      roomWs.onmessage = function (ev) {
        if (ev.data === 'pong') return;
        var msg = null;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'waiting') {
          activeMeta.seat = msg.seat || 1;
          activeMeta.isHost = true;
          msg.inviteUrl = buildInviteUrl(msg.roomCode || clean);
          msg.inviteText = buildInviteText(opts.gameTitle, msg.roomCode || clean);
          emit('onWaiting', msg);
        } else if (msg.type === 'room_joined') {
          activeMeta.seat = msg.seat || 2;
          activeMeta.isHost = false;
          emit('onRoomJoined', msg);
        } else if (msg.type === 'player_joined') {
          emit('onPlayerJoined', msg);
        } else if (msg.type === 'match_start') {
          activeMeta.seat = msg.mySeat || activeMeta.seat;
          activeMeta.isHost = (msg.hostSeat === activeMeta.seat);
          emit('onMatchStart', msg);
        } else if (msg.type === 'action') {
          emit('onAction', msg);
        } else if (msg.type === 'state_sync') {
          emit('onStateSync', msg);
        } else if (msg.type === 'emote') {
          emit('onEmote', msg);
        } else if (msg.type === 'rematch_offer') {
          emit('onRematchOffer', msg);
        } else if (msg.type === 'rematch_start') {
          emit('onRematchStart', msg);
        } else if (msg.type === 'player_left') {
          activeMeta.isHost = (msg.hostSeat === activeMeta.seat);
          emit('onPlayerLeft', msg);
        } else if (msg.type === 'error') {
          emit('onError', msg);
        }
      };

      roomWs.onerror = function () {
        if (!manualClose) {
          emit('onDisconnect', { reason: 'error', message: isEnglish() ? 'Network interrupted' : '网络波动，可重连或改用异地挑战码' });
        }
      };

      roomWs.onclose = function () {
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        if (!manualClose && activeMeta.roomCode) {
          emit('onDisconnect', { reason: 'closed', message: isEnglish() ? 'Disconnected from room' : '已断开联机房连接' });
        }
      };
    });
  }

  function createRoom(gameId, opts) {
    var code = (opts && opts.roomCode) ? cleanCode(opts.roomCode) : genCode(4);
    connectRoomInternal(gameId, code, true, opts);
    return code;
  }

  function joinRoom(gameId, code, opts) {
    connectRoomInternal(gameId, code, false, opts);
  }

  function quickMatch(gameId, opts) {
    opts = opts || {};
    activeHandlers = opts;
    if (!isAvailable()) {
      emit('onQuietQueue', { reason: 'unavailable' });
      return;
    }

    manualClose = true;
    cleanupLobby();
    cleanupRoom();
    manualClose = false;

    var maxP = Math.max(2, Math.min(8, Number(opts.maxPlayers || 2) || 2));
    var fallbackMs = Math.min(2500, Number(opts.fallbackMs || 2500) || 2500);

    resolveNick(opts.nickname).then(function (nick) {
      var elo = Number(opts.elo || 1000) || 1000;
      var wsUrl = ENDPOINT + '/ws/quickmatch/' + encodeURIComponent(gameId) +
        '?max=' + encodeURIComponent(String(maxP)) +
        '&nick=' + encodeURIComponent(nick) +
        '&elo=' + encodeURIComponent(String(elo));

      try {
        lobbyWs = new global.WebSocket(wsUrl);
      } catch (e) {
        emit('onQuietQueue', { reason: 'connect_fail' });
        return;
      }

      fallbackTimer = setTimeout(function () {
        if (lobbyWs && lobbyWs.readyState <= 1) {
          emit('onQuietQueue', { reason: 'timeout', waitedMs: fallbackMs });
        }
      }, fallbackMs);

      lobbyWs.onmessage = function (ev) {
        if (ev.data === 'pong') return;
        var msg = null;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg) return;
        if (msg.type === 'queued') {
          emit('onQueued', msg);
        } else if (msg.type === 'matched' && msg.roomCode) {
          cleanupLobby();
          emit('onMatched', msg);
          // Seat 1 creates immediately; Seat 2+ joins after tiny stagger so room exists
          var delay = msg.create ? 0 : 120;
          setTimeout(function () {
            connectRoomInternal(gameId, msg.roomCode, !!msg.create, opts);
          }, delay);
        }
      };

      lobbyWs.onerror = function () {
        cleanupLobby();
        emit('onQuietQueue', { reason: 'error' });
      };
    });
  }

  function sendJson(obj) {
    if (roomWs && roomWs.readyState === 1) {
      try { roomWs.send(JSON.stringify(obj)); return true; } catch (e) {}
    }
    return false;
  }

  function sendAction(payload, targetSeat) {
    var msg = { type: 'action', payload: payload };
    if (targetSeat) msg.targetSeat = targetSeat;
    return sendJson(msg);
  }

  function syncState(snapshot) {
    return sendJson({ type: 'state_sync', snapshot: snapshot });
  }

  function sendEmote(emoteId) {
    return sendJson({ type: 'emote', emoteId: emoteId });
  }

  function startMatch() {
    return sendJson({ type: 'start_match' });
  }

  function requestRematch() {
    return sendJson({ type: 'rematch' });
  }

  function leave() {
    manualClose = true;
    activeMeta.roomCode = '';
    cleanupLobby();
    cleanupRoom();
  }

  function fetchRaidState(gameId) {
    if (!isAvailable() || typeof global.fetch !== 'function') return Promise.resolve(null);
    return global.fetch(HTTP_ENDPOINT + '/api/raid/' + encodeURIComponent(gameId))
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && d.ok ? d.raid : null; })
      .catch(function () { return null; });
  }

  function submitRaidHit(gameId, damage, nick) {
    if (!isAvailable() || typeof global.fetch !== 'function') return Promise.resolve(null);
    return global.fetch(HTTP_ENDPOINT + '/api/raid/' + encodeURIComponent(gameId) + '/hit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ damage: damage, nick: nick || '' })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && d.ok ? d.raid : null; })
      .catch(function () { return null; });
  }

  global.YumoOnlineArena = {
    version: '1.2.0',
    region: isEnglish() ? 'global-cf' : 'cn-aliyun',
    endpoint: ENDPOINT,
    isAvailable: isAvailable,
    getUrlRoomCode: getUrlRoomCode,
    buildInviteUrl: buildInviteUrl,
    buildInviteText: buildInviteText,
    createRoom: createRoom,
    joinRoom: joinRoom,
    quickMatch: quickMatch,
    sendAction: sendAction,
    syncState: syncState,
    sendEmote: sendEmote,
    startMatch: startMatch,
    requestRematch: requestRematch,
    leave: leave,
    getMeta: function () { return activeMeta; },
    fetchRaidState: fetchRaidState,
    submitRaidHit: submitRaidHit
  };
})(window);

(function () {
  'use strict';

  var R = window.SnakeRules;
  var S = window.SnakeState;
  var P = R.PALETTE;

  var SWIPE_THRESHOLD = 20;   // CSS px，仅画布内生效
  var EAT_FX_MS = 140;
  var RECORD_FX_MS = 160;
  var SPEED_FX_MS = 140;
  var DEATH_INVERT_MS = 120;
  var NOTICE_MS = 1100;

  var els = {
    stage: document.getElementById('stage'),
    canvas: document.getElementById('lcd'),
    overlay: document.getElementById('overlay'),
    ovTitle: document.getElementById('ovTitle'),
    ovBody: document.getElementById('ovBody'),
    ovPrompt: document.getElementById('ovPrompt'),
    ovSecondary: document.getElementById('ovSecondary'),
    confirmDialog: document.getElementById('confirmDialog'),
    confirmDesc: document.getElementById('confirmDesc'),
    confirmCancel: document.getElementById('confirmCancel'),
    confirmOk: document.getElementById('confirmOk'),
    hudMute: document.getElementById('hudMute'),
    hudNotice: document.getElementById('hudNotice'),
    hudLen: document.getElementById('hudLen'),
    hudLevel: document.getElementById('hudLevel'),
    score: document.getElementById('score'),
    hi: document.getElementById('hi'),
    srLive: document.getElementById('srLive'),
    srAlert: document.getElementById('srAlert'),
    btnA: document.getElementById('btnA'),
    btnB: document.getElementById('btnB'),
    btnStart: document.getElementById('btnStart'),
    btnSelect: document.getElementById('btnSelect'),
    dpad: document.getElementById('dpad')
  };
  var ctx = els.canvas.getContext('2d');

  // ---------- 本地存储（兼容原最高分键 gb-snake-hi） ----------
  function readStorage(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function writeStorage(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* 隐私模式忽略 */ }
  }
  function readHi() {
    var v = parseInt(readStorage(R.HI_KEY), 10);
    return (isFinite(v) && v > 0) ? v : 0;
  }
  function writeHi(v) { writeStorage(R.HI_KEY, String(v)); }
  function readMuted() { return readStorage(R.MUTE_KEY) === '1'; }
  function writeMuted(muted) { writeStorage(R.MUTE_KEY, muted ? '1' : '0'); }

  // ---------- 音频与运行时状态 ----------
  var audio = window.SnakeAudio.createAudio({ enabled: !readMuted() });

  var state = S.READY;
  var hi = readHi();
  var game = R.createGame();
  var confirmOpen = false;
  var resultRevealed = true;
  var result = null;
  var pendingRevealTimer = 0;
  var deathInvertAt = 0;
  var lastTime = 0;
  var acc = 0;
  var beatHi = false;
  var newRecordThisGame = false;
  var noticeTimer = 0;
  var fx = { eat: null, recordAt: -1, speedAt: -1 };
  var swipe = null;
  var k = 0;
  var reducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  function pad(n) {
    return ('0000' + (Number(n) || 0)).slice(-4);
  }

  function setState(next) {
    state = next;
    document.documentElement.dataset.state = state;
  }

  // ---------- 读屏播报 ----------
  function announce(el, text) {
    el.textContent = '';
    window.clearTimeout(el._announceTimer);
    el._announceTimer = window.setTimeout(function () {
      el.textContent = text;
    }, 20);
  }
  function announceLive(text) { announce(els.srLive, text); }
  function announceAlert(text) { announce(els.srAlert, text); }

  // ---------- HUD ----------
  function updateHud() {
    els.score.textContent = pad(game.score);
    els.hi.textContent = pad(hi);
    els.hudLen.textContent = 'LEN ' + game.snake.length;
    els.hudLevel.textContent = 'LV ' + R.levelForScore(game.score);
  }

  function updateMuteHud() {
    var on = audio.isEnabled();
    els.hudMute.textContent = on ? '♪ 开' : '♪ 关';
    els.hudMute.classList.toggle('muted', !on);
    els.hudMute.setAttribute('aria-label', on ? '声音：开' : '声音：关');
  }

  function showNotice(text, ms) {
    els.hudNotice.textContent = text;
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(function () {
      els.hudNotice.textContent = '';
      noticeTimer = 0;
    }, ms || NOTICE_MS);
  }

  function clearNotice() {
    window.clearTimeout(noticeTimer);
    noticeTimer = 0;
    els.hudNotice.textContent = '';
  }

  // ---------- 覆盖层（仅盖画布） ----------
  function setOverlayContent(title, body, prompt, secondary) {
    els.ovTitle.textContent = title;
    els.ovBody.textContent = body;
    els.ovPrompt.textContent = prompt;
    els.ovSecondary.textContent = secondary;
  }

  function showOverlay() { els.overlay.hidden = false; }
  function hideOverlay() { els.overlay.hidden = true; }

  function renderReadyOverlay() {
    setOverlayContent(
      'SNAKE',
      '吃豆变长 · 越吃越快\n撞墙或撞到自己结束',
      '按 A 按钮 / 空格 / START 开始',
      '方向键 / WASD 或滑动转向'
    );
    showOverlay();
  }

  function renderPausedOverlay() {
    setOverlayContent(
      'PAUSED',
      '得分 ' + pad(game.score) + ' · 最高分 ' + pad(hi) +
        '\n长度 ' + game.snake.length + ' · 速度 LV ' + R.levelForScore(game.score),
      '按 A 按钮 / 空格 / START 继续',
      '按 B / R 重开 · M / SELECT 静音'
    );
    showOverlay();
  }

  function causeText(cause) {
    if (cause === 'wall') return '撞到墙壁';
    if (cause === 'self') return '撞到自己';
    return '满屏通关';
  }

  function renderOverOverlay() {
    var won = result && result.won;
    var title = won ? 'PERFECT!' : 'GAME OVER';
    var body;
    if (won) {
      body = '满屏通关！\n得分 ' + pad(result.score) + ' · 最高分 ' + pad(result.hi) +
        (result.newRecord ? ' · 新纪录！' : '');
    } else {
      body = '得分 ' + pad(result.score) + ' · 最高分 ' + pad(result.hi) +
        '\n长度 ' + result.length + ' · ' + causeText(result.cause) +
        (result.newRecord ? ' · 新纪录！' : '');
    }
    setOverlayContent(title, body, '按 A 按钮 / 空格 / START 重开', '按 B / R 也可重开');
    showOverlay();
  }

  // ---------- 自适应整数倍缩放 ----------
  function computeScale(w, h) {
    var landscape = w >= 552 && w > h;
    var kk;
    if (landscape) {
      var maxK = (w >= 1500 && h >= 950) ? 4 : 3;
      var compact = h <= 420;
      var availW = w - 228;                  // 96 dpad + 104 右侧 + 间距/边框
      var availH = h - (compact ? 24 : 90);  // 屏外提示与机身上下装饰
      kk = Math.min(maxK, Math.floor(availW / 160), Math.floor(availH / 144));
    } else {
      var horizontalPad = w <= 340 ? 0 : (w <= 380 ? 16 : 24);
      var verticalChrome = w <= 340 ? 220 : 210;
      kk = Math.min(4,
        Math.floor((w - horizontalPad) / 160),
        Math.floor((h - verticalChrome) / 144));
    }
    if (kk < 2) kk = 2;
    if (kk > 4) kk = 4;
    return kk;
  }

  function applyScale(nextK) {
    if (nextK === k && els.canvas.width === 160 * nextK) return;
    k = nextK;
    document.documentElement.style.setProperty('--k', String(k));
    document.documentElement.dataset.k = String(k);
    els.canvas.width = 160 * k;
    els.canvas.height = 128 * k;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function updateLayout() {
    var w = document.documentElement.clientWidth || window.innerWidth;
    var h = window.innerHeight || document.documentElement.clientHeight;
    var landscape = w >= 552 && w > h;
    document.documentElement.dataset.layout = landscape ? 'landscape' : 'portrait';
    applyScale(computeScale(w, h));
  }

  // ---------- 渲染（逻辑坐标 160×128，画布缓冲 160k×128k） ----------
  function draw(now) {
    var inverted = state === S.OVER && !resultRevealed && deathInvertAt &&
      (now - deathInvertAt) < DEATH_INVERT_MS;
    var bg = inverted ? P.L0 : P.L3;
    var ink = inverted ? P.L3 : P.L0;

    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 160, 128);

    if (game.food) {
      var fx0 = game.food.x * R.CELL;
      var fy0 = game.food.y * R.CELL;
      ctx.fillStyle = ink;
      ctx.fillRect(fx0 + 2, fy0 + 2, 4, 4);
      ctx.fillRect(fx0 + 1, fy0 + 3, 6, 2);
      ctx.fillRect(fx0 + 3, fy0 + 1, 2, 6);
    }

    for (var i = 0; i < game.snake.length; i++) {
      var s = game.snake[i];
      var x = s.x * R.CELL;
      var y = s.y * R.CELL;
      ctx.fillStyle = ink;
      ctx.fillRect(x, y, R.CELL, R.CELL);
      if (i === 0) {
        var eyes;
        if (game.dir.x === 1) eyes = [[5, 1], [5, 5]];
        else if (game.dir.x === -1) eyes = [[1, 1], [1, 5]];
        else if (game.dir.y === 1) eyes = [[1, 5], [5, 5]];
        else eyes = [[1, 1], [5, 1]];
        ctx.fillStyle = bg;
        for (var e = 0; e < eyes.length; e++) {
          ctx.fillRect(x + eyes[e][0], y + eyes[e][1], 2, 2);
        }
      }
    }

    if (inverted) return;

    // 减弱动效：逐项降级局内像素反馈（吃 / 新纪录 / 加速）
    if (reducedMotion.matches) return;

    // 吃食物像素反馈（≤160ms）
    if (fx.eat) {
      var ea = now - fx.eat.at;
      if (ea >= 0 && ea < EAT_FX_MS) {
        var stage = Math.min(2, Math.floor(ea / 47));
        var spread = 5 + stage * 3;
        var cx = fx.eat.x * R.CELL + 4;
        var cy = fx.eat.y * R.CELL + 4;
        ctx.fillStyle = P.L1;
        ctx.fillRect(cx - 1 - spread, cy - 1, 2, 2);
        ctx.fillRect(cx - 1 + spread, cy - 1, 2, 2);
        ctx.fillRect(cx - 1, cy - 1 - spread, 2, 2);
        ctx.fillRect(cx - 1, cy - 1 + spread, 2, 2);
      } else if (ea >= EAT_FX_MS) {
        fx.eat = null;
      }
    }

    // 加速像素反馈：四角角标（≤160ms）
    if (fx.speedAt >= 0) {
      var sa = now - fx.speedAt;
      if (sa >= 0 && sa < SPEED_FX_MS) {
        ctx.fillStyle = P.L1;
        var len = 7;
        ctx.fillRect(0, 0, len, 2);
        ctx.fillRect(0, 0, 2, len);
        ctx.fillRect(160 - len, 0, len, 2);
        ctx.fillRect(158, 0, 2, len);
        ctx.fillRect(0, 126, len, 2);
        ctx.fillRect(0, 128 - len, 2, len);
        ctx.fillRect(160 - len, 126, len, 2);
        ctx.fillRect(158, 128 - len, 2, len);
      } else if (sa >= SPEED_FX_MS) {
        fx.speedAt = -1;
      }
    }

    // 新纪录像素反馈：画布内边框（≤160ms）
    if (fx.recordAt >= 0) {
      var ra = now - fx.recordAt;
      if (ra >= 0 && ra < RECORD_FX_MS) {
        ctx.fillStyle = P.L1;
        ctx.fillRect(0, 0, 160, 2);
        ctx.fillRect(0, 126, 160, 2);
        ctx.fillRect(0, 0, 2, 128);
        ctx.fillRect(158, 0, 2, 128);
      } else if (ra >= RECORD_FX_MS) {
        fx.recordAt = -1;
      }
    }
  }

  // ---------- 规则推进 ----------
  function turn(nx, ny) {
    if (confirmOpen || !S.canTurn(state)) return;
    R.queueTurn(game.queue, game.dir, nx, ny);
  }

  function finishGame(opts) {
    if (state !== S.RUNNING) return;
    game.queue.length = 0;
    setState(S.transition(state, 'finish'));
    result = {
      won: !!opts.won,
      cause: opts.cause || (opts.won ? 'perfect' : 'wall'),
      score: game.score,
      hi: hi,
      length: game.snake.length,
      newRecord: newRecordThisGame
    };
    resultRevealed = false;
    audio.stopMusic();
    audio.sfxOver();
    resetSwipe();
    updateHud();
    if (pendingRevealTimer) {
      window.clearTimeout(pendingRevealTimer);
      pendingRevealTimer = 0;
    }
    if (!opts.won && !reducedMotion.matches) {
      deathInvertAt = performance.now();
      pendingRevealTimer = window.setTimeout(function () {
        pendingRevealTimer = 0;
        revealResult();
      }, DEATH_INVERT_MS);
    } else {
      deathInvertAt = 0;
      revealResult();
    }
  }

  function revealResult() {
    if (state !== S.OVER || resultRevealed || !result) return;
    resultRevealed = true;
    deathInvertAt = 0;
    renderOverOverlay();
    var suffix = result.newRecord ? '，新纪录' : '';
    var text;
    if (result.won) {
      text = '满屏通关！得分 ' + result.score + '，最高分 ' + result.hi + suffix +
        '。按 A 按钮或空格重新开始。';
    } else {
      text = '游戏结束，' + causeText(result.cause) + '。得分 ' + result.score +
        '，最高分 ' + result.hi + suffix + '。按 A 按钮或空格重新开始。';
    }
    announceAlert(text);
  }

  function stepOnce(now) {
    if (state !== S.RUNNING) return;
    var ev = R.stepGame(game, Math.random, { hi: hi });
    if (ev.died) {
      finishGame({ won: false, cause: ev.cause });
      return;
    }
    if (ev.ate) {
      fx.eat = { x: ev.foodEaten.x, y: ev.foodEaten.y, at: now };
      var messages = [];
      if (!ev.win) audio.sfxEat();
      if (ev.newRecord) {
        hi = game.score;
        writeHi(hi);
        if (!beatHi) {
          beatHi = true;
          newRecordThisGame = true;
          fx.recordAt = now;
          showNotice('新纪录!', NOTICE_MS);
          messages.push('新纪录！最高分 ' + hi);
        }
      }
      if (ev.speedUp) {
        fx.speedAt = now;
        showNotice('加速!', NOTICE_MS);
        messages.push('加速！速度等级 ' + R.levelForScore(game.score));
      }
      updateHud();
      if (ev.win) {
        finishGame({ won: true, cause: 'perfect' });
        return;
      }
      messages.push('得分 ' + game.score);
      announceLive(messages.join('，'));
    }
  }

  // ---------- 主循环 ----------
  function frame(t) {
    window.requestAnimationFrame(frame);
    if (state === S.RUNNING) {
      if (!lastTime) lastTime = t;
      var dt = t - lastTime;
      lastTime = t;
      if (dt < 0) dt = 0;
      if (dt > 200) dt = 200;
      acc += dt;
      var now = performance.now();
      while (acc >= game.stepMs && state === S.RUNNING) {
        acc -= game.stepMs;
        stepOnce(now);
      }
    } else {
      lastTime = 0;
      acc = 0;
    }
    draw(performance.now());
  }

  // ---------- 状态操作 ----------
  function clearPendingReveal() {
    if (pendingRevealTimer) {
      window.clearTimeout(pendingRevealTimer);
      pendingRevealTimer = 0;
    }
  }

  function startNewGame() {
    clearPendingReveal();
    if (confirmOpen) closeConfirmSilently();
    clearNotice();
    game = R.createGame();
    beatHi = false;
    newRecordThisGame = false;
    result = null;
    resultRevealed = true;
    deathInvertAt = 0;
    fx = { eat: null, recordAt: -1, speedAt: -1 };
    acc = 0;
    lastTime = 0;
    resetSwipe();
    updateHud();
    hideOverlay();
    setState(S.RUNNING);
    audio.unlock();
    audio.sfxStart();
    audio.startMusic(true);
    announceLive('游戏开始');
  }

  function doPause() {
    if (state !== S.RUNNING) return;
    game.queue.length = 0;
    setState(S.transition(state, 'pause'));
    audio.pauseMusic();
    resetSwipe();
    renderPausedOverlay();
    announceLive('已暂停');
  }

  function doResume() {
    if (state !== S.PAUSED || confirmOpen) return;
    setState(S.transition(state, 'resume'));
    acc = 0;
    lastTime = 0;
    resetSwipe();
    hideOverlay();
    audio.resumeMusic();
    announceLive('继续游戏');
  }

  function primary() {
    if (confirmOpen) return;
    if (state === S.READY) startNewGame();
    else if (state === S.RUNNING) doPause();
    else if (state === S.PAUSED) doResume();
    else if (state === S.OVER) {
      if (resultRevealed) startNewGame();
    }
  }

  // ---------- 重开与二次确认 ----------
  function openConfirm() {
    if (confirmOpen) return;
    confirmOpen = true;
    resetSwipe();
    els.confirmDesc.textContent = '当前进度将丢失 · 得分 ' + pad(game.score);
    els.confirmDialog.hidden = false;
    try { els.confirmCancel.focus({ preventScroll: true }); }
    catch (err) { els.confirmCancel.focus(); }
    announceLive('重开确认已打开，当前得分 ' + game.score + '。选择继续游戏或确认重开。');
  }

  function closeConfirmSilently() {
    confirmOpen = false;
    els.confirmDialog.hidden = true;
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
  }

  function cancelConfirm() {
    if (!confirmOpen) return;
    closeConfirmSilently();
    if (state === S.PAUSED) {
      renderPausedOverlay();
      announceLive('已取消重开，游戏保持暂停');
    }
  }

  function acceptConfirm() {
    if (!confirmOpen) return;
    closeConfirmSilently();
    startNewGame();
  }

  function requestRestart() {
    if (confirmOpen) return;
    if (state === S.READY) { startNewGame(); return; }
    if (state === S.OVER) {
      if (resultRevealed) startNewGame();
      return;
    }
    if (S.restartNeedsConfirm(state)) {
      if (state === S.RUNNING) doPause();
      openConfirm();
    }
  }

  // ---------- 静音 ----------
  function toggleMute() {
    var next = !audio.isEnabled();
    audio.setEnabled(next);
    writeMuted(!next);
    updateMuteHud();
    announceLive(next ? '已开启声音' : '已静音');
  }

  // ---------- 输入：键盘 ----------
  var KEY_DIRS = {
    ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
    KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0]
  };

  function isButtonTarget(target) {
    if (!target) return false;
    var el = target.nodeType === 1 ? target : target.parentElement;
    return !!(el && el.closest && el.closest('button'));
  }

  function dialogButtons() {
    return [els.confirmCancel, els.confirmOk];
  }

  function trapDialogFocus(e) {
    var list = dialogButtons();
    var idx = list.indexOf(document.activeElement);
    e.preventDefault();
    if (e.shiftKey) {
      if (idx <= 0) list[list.length - 1].focus();
      else list[idx - 1].focus();
    } else {
      if (idx === -1 || idx >= list.length - 1) list[0].focus();
      else list[idx + 1].focus();
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.repeat) return;

    if (confirmOpen) {
      if (e.code === 'Escape' || e.code === 'KeyN') {
        e.preventDefault();
        cancelConfirm();
        return;
      }
      if (e.code === 'KeyY') {
        e.preventDefault();
        acceptConfirm();
        return;
      }
      if (e.code === 'KeyM') {
        e.preventDefault();
        toggleMute();
        return;
      }
      if (e.code === 'Tab') {
        trapDialogFocus(e);
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        // 交给对话框内按钮原生激活（焦点默认在“继续游戏”）
        return;
      }
      if (KEY_DIRS[e.code] || e.code === 'KeyR' || e.code === 'KeyP') {
        e.preventDefault();
      }
      return;
    }

    if (KEY_DIRS[e.code]) {
      audio.unlock();
      e.preventDefault();
      turn(KEY_DIRS[e.code][0], KEY_DIRS[e.code][1]);
      return;
    }
    if (e.code === 'Space' || e.code === 'Enter') {
      if (isButtonTarget(e.target)) return;
      audio.unlock();
      e.preventDefault();
      primary();
      return;
    }
    if (e.code === 'KeyR') {
      audio.unlock();
      e.preventDefault();
      requestRestart();
      return;
    }
    if (e.code === 'KeyP') {
      audio.unlock();
      e.preventDefault();
      if (state === S.RUNNING) doPause();
      else if (state === S.PAUSED) doResume();
      return;
    }
    if (e.code === 'KeyM') {
      audio.unlock();
      e.preventDefault();
      toggleMute();
      return;
    }
  }, false);

  // ---------- 输入：按键（D-pad / A / B / SELECT / START） ----------
  function dirDelta(name) {
    if (name === 'up') return [0, -1];
    if (name === 'down') return [0, 1];
    if (name === 'left') return [-1, 0];
    return [1, 0];
  }

  var dirButtons = document.querySelectorAll('[data-dir]');
  Array.prototype.forEach.call(dirButtons, function (btn) {
    btn.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      flashPressed(btn);
      var d = dirDelta(btn.getAttribute('data-dir'));
      turn(d[0], d[1]);
    });
    btn.addEventListener('click', function (e) {
      if (e.detail === 0) { // 键盘 / 读屏激活
        var d = dirDelta(btn.getAttribute('data-dir'));
        turn(d[0], d[1]);
      }
    });
  });

  // 十字底板兜底：点在菱形热区之外（十字臂边缘）也按最近方向响应
  els.dpad.addEventListener('pointerdown', function (e) {
    if (e.target !== els.dpad) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    var rect = els.dpad.getBoundingClientRect();
    var dx = e.clientX - (rect.left + rect.width / 2);
    var dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
    if (Math.abs(dx) >= Math.abs(dy)) turn(dx > 0 ? 1 : -1, 0);
    else turn(0, dy > 0 ? 1 : -1);
  });

  // 指针按下即响应（每次按下只触发一次），click 只处理键盘/读屏的 detail===0 激活
  function flashPressed(btn) {
    btn.classList.add('pressed');
    var cleared = false;
    function clear() {
      if (cleared) return;
      cleared = true;
      btn.classList.remove('pressed');
      btn.removeEventListener('pointerup', clear);
      btn.removeEventListener('pointercancel', clear);
      btn.removeEventListener('pointerleave', clear);
      btn.removeEventListener('lostpointercapture', clear);
    }
    btn.addEventListener('pointerup', clear);
    btn.addEventListener('pointercancel', clear);
    btn.addEventListener('pointerleave', clear);
    btn.addEventListener('lostpointercapture', clear);
    window.setTimeout(clear, 80);
  }

  function bindPress(btn, handler) {
    btn.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      flashPressed(btn);
      audio.unlock();
      handler();
    });
    btn.addEventListener('click', function (e) {
      if (e.detail === 0) {
        audio.unlock();
        handler();
      }
    });
  }

  bindPress(els.btnA, function () { if (!confirmOpen) primary(); });
  bindPress(els.btnB, function () { if (!confirmOpen) requestRestart(); });
  bindPress(els.btnStart, function () { if (!confirmOpen) primary(); });
  bindPress(els.btnSelect, function () { toggleMute(); });

  bindPress(els.confirmCancel, function () { cancelConfirm(); });
  bindPress(els.confirmOk, function () { acceptConfirm(); });
  els.confirmDialog.addEventListener('pointerdown', function (e) {
    if (e.target === els.confirmDialog) {
      e.preventDefault();
      cancelConfirm();
    }
  });

  // ---------- 输入：画布滑动（20px 阈值，一次最多转向一次） ----------
  function resetSwipe() {
    swipe = null;
  }

  els.canvas.addEventListener('pointerdown', function (e) {
    if (confirmOpen || state !== S.RUNNING) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (swipe) return; // 只跟踪单指滑动，忽略额外触点
    e.preventDefault();
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, turned: false };
    try { els.canvas.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
  });

  els.canvas.addEventListener('pointermove', function (e) {
    if (!swipe || e.pointerId !== swipe.id || swipe.turned) return;
    if (state !== S.RUNNING || confirmOpen) {
      resetSwipe();
      return;
    }
    var dx = e.clientX - swipe.x;
    var dy = e.clientY - swipe.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD && Math.abs(dy) < SWIPE_THRESHOLD) return;
    swipe.turned = true;
    if (Math.abs(dx) >= Math.abs(dy)) turn(dx > 0 ? 1 : -1, 0);
    else turn(0, dy > 0 ? 1 : -1);
  });

  function endSwipe(e) {
    if (!swipe) return;
    if (e && e.pointerId !== undefined && e.pointerId !== swipe.id) return;
    swipe = null;
  }
  els.canvas.addEventListener('pointerup', endSwipe);
  els.canvas.addEventListener('pointercancel', endSwipe);
  els.canvas.addEventListener('lostpointercapture', endSwipe);

  // 触屏设备优先显示触控提示；首次交互解锁音频并在指针类型变化时切换提示
  if (navigator.maxTouchPoints > 0 && window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches) {
    document.documentElement.classList.add('is-touch');
  }
  document.addEventListener('pointerdown', function (e) {
    audio.unlock();
    if (e.pointerType === 'touch') document.documentElement.classList.add('is-touch');
    else if (e.pointerType === 'mouse') document.documentElement.classList.remove('is-touch');
  }, { capture: true, passive: true });

  // ---------- 后台自动暂停 ----------
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && S.shouldAutoPause(state, true)) {
      doPause();
    }
  });

  // ---------- 窗口自适应 ----------
  window.addEventListener('resize', updateLayout);
  window.addEventListener('orientationchange', updateLayout);
  if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener('resize', updateLayout);
  }

  // ---------- 启动 ----------
  updateLayout();
  updateHud();
  updateMuteHud();
  setState(S.READY);
  renderReadyOverlay();
  window.requestAnimationFrame(frame);
})();

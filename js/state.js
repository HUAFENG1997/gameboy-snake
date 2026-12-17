(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SnakeState = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var READY = 'ready';
  var RUNNING = 'running';
  var PAUSED = 'paused';
  var OVER = 'over';
  var STATES = Object.freeze([READY, RUNNING, PAUSED, OVER]);

  function isState(state) {
    return STATES.indexOf(state) !== -1;
  }

  // 主操作（A / 空格 / START）
  function primaryAction(state) {
    if (state === READY) return 'start';
    if (state === RUNNING) return 'pause';
    if (state === PAUSED) return 'resume';
    if (state === OVER) return 'start';
    return null;
  }

  // 暂停键（P）只负责暂停/继续
  function pauseKeyAction(state) {
    if (state === RUNNING) return 'pause';
    if (state === PAUSED) return 'resume';
    return null;
  }

  // 重开请求：运行中/暂停中需二次确认；READY 与 OVER 直接开新局
  function restartNeedsConfirm(state) {
    return state === RUNNING || state === PAUSED;
  }

  function restartRequest(state) {
    if (state === READY || state === OVER) return 'start';
    if (state === RUNNING || state === PAUSED) return 'confirm';
    return null;
  }

  function canTurn(state) {
    return state === RUNNING;
  }

  function shouldAutoPause(state, hidden) {
    return state === RUNNING && !!hidden;
  }

  // 纯状态转移；副作用（音频、覆盖层、队列清理）由控制器完成
  function transition(state, action) {
    switch (action) {
      case 'primary':
        if (state === READY || state === OVER) return RUNNING;
        if (state === RUNNING) return PAUSED;
        if (state === PAUSED) return RUNNING;
        return state;
      case 'pause':
        return state === RUNNING ? PAUSED : state;
      case 'resume':
        return state === PAUSED ? RUNNING : state;
      case 'finish':
        return state === RUNNING ? OVER : state;
      case 'requestRestart':
        return (state === READY || state === OVER) ? RUNNING : state;
      case 'confirmRestart':
        return (state === RUNNING || state === PAUSED) ? RUNNING : state;
      case 'cancelRestart':
        return (state === RUNNING || state === PAUSED) ? PAUSED : state;
      case 'background':
        return state === RUNNING ? PAUSED : state;
      default:
        return state;
    }
  }

  return {
    READY: READY,
    RUNNING: RUNNING,
    PAUSED: PAUSED,
    OVER: OVER,
    STATES: STATES,
    isState: isState,
    primaryAction: primaryAction,
    pauseKeyAction: pauseKeyAction,
    restartNeedsConfirm: restartNeedsConfirm,
    restartRequest: restartRequest,
    canTurn: canTurn,
    shouldAutoPause: shouldAutoPause,
    transition: transition
  };
});

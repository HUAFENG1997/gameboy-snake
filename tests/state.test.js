'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../js/state.js');

const { READY, RUNNING, PAUSED, OVER } = S;

test('四态定义完整', () => {
  assert.deepEqual(S.STATES, ['ready', 'running', 'paused', 'over']);
  for (const st of S.STATES) assert.equal(S.isState(st), true);
  assert.equal(S.isState('unknown'), false);
});

test('主操作映射：ready 开始、running 暂停、paused 继续、over 重开', () => {
  assert.equal(S.primaryAction(READY), 'start');
  assert.equal(S.primaryAction(RUNNING), 'pause');
  assert.equal(S.primaryAction(PAUSED), 'resume');
  assert.equal(S.primaryAction(OVER), 'start');
  assert.equal(S.primaryAction('bad'), null);
});

test('P 键只处理暂停/继续', () => {
  assert.equal(S.pauseKeyAction(RUNNING), 'pause');
  assert.equal(S.pauseKeyAction(PAUSED), 'resume');
  assert.equal(S.pauseKeyAction(READY), null);
  assert.equal(S.pauseKeyAction(OVER), null);
});

test('重开确认规则：运行中与暂停中都要确认（暂停仍持有未结算进度）', () => {
  assert.equal(S.restartNeedsConfirm(RUNNING), true);
  assert.equal(S.restartNeedsConfirm(PAUSED), true);
  assert.equal(S.restartNeedsConfirm(READY), false);
  assert.equal(S.restartNeedsConfirm(OVER), false);

  assert.equal(S.restartRequest(READY), 'start');
  assert.equal(S.restartRequest(OVER), 'start');
  assert.equal(S.restartRequest(RUNNING), 'confirm');
  assert.equal(S.restartRequest(PAUSED), 'confirm');
});

test('只有 running 接受转向与自动暂停', () => {
  assert.equal(S.canTurn(RUNNING), true);
  assert.equal(S.canTurn(READY), false);
  assert.equal(S.canTurn(PAUSED), false);
  assert.equal(S.canTurn(OVER), false);

  assert.equal(S.shouldAutoPause(RUNNING, true), true);
  assert.equal(S.shouldAutoPause(RUNNING, false), false);
  assert.equal(S.shouldAutoPause(PAUSED, true), false);
  assert.equal(S.shouldAutoPause(READY, true), false);
  assert.equal(S.shouldAutoPause(OVER, true), false);
});

test('transition 覆盖四态全部主流程', () => {
  assert.equal(S.transition(READY, 'primary'), RUNNING);
  assert.equal(S.transition(RUNNING, 'primary'), PAUSED);
  assert.equal(S.transition(PAUSED, 'primary'), RUNNING);
  assert.equal(S.transition(OVER, 'primary'), RUNNING);

  assert.equal(S.transition(RUNNING, 'pause'), PAUSED);
  assert.equal(S.transition(PAUSED, 'pause'), PAUSED);
  assert.equal(S.transition(READY, 'pause'), READY);

  assert.equal(S.transition(PAUSED, 'resume'), RUNNING);
  assert.equal(S.transition(RUNNING, 'resume'), RUNNING);
  assert.equal(S.transition(OVER, 'resume'), OVER);

  // 统一终局：只有 running 可进入 over
  assert.equal(S.transition(RUNNING, 'finish'), OVER);
  assert.equal(S.transition(PAUSED, 'finish'), PAUSED);
  assert.equal(S.transition(READY, 'finish'), READY);
  assert.equal(S.transition(OVER, 'finish'), OVER);

  // 重开请求：ready/over 直接开新局；running/paused 保持原状态等待确认
  assert.equal(S.transition(READY, 'requestRestart'), RUNNING);
  assert.equal(S.transition(OVER, 'requestRestart'), RUNNING);
  assert.equal(S.transition(RUNNING, 'requestRestart'), RUNNING);
  assert.equal(S.transition(PAUSED, 'requestRestart'), PAUSED);

  // 确认/取消重开
  assert.equal(S.transition(RUNNING, 'confirmRestart'), RUNNING);
  assert.equal(S.transition(PAUSED, 'confirmRestart'), RUNNING);
  assert.equal(S.transition(READY, 'confirmRestart'), READY);
  assert.equal(S.transition(OVER, 'confirmRestart'), OVER);

  assert.equal(S.transition(RUNNING, 'cancelRestart'), PAUSED);
  assert.equal(S.transition(PAUSED, 'cancelRestart'), PAUSED);
  assert.equal(S.transition(READY, 'cancelRestart'), READY);
  assert.equal(S.transition(OVER, 'cancelRestart'), OVER);

  // 后台自动暂停只作用于 running
  assert.equal(S.transition(RUNNING, 'background'), PAUSED);
  assert.equal(S.transition(PAUSED, 'background'), PAUSED);
  assert.equal(S.transition(READY, 'background'), READY);
  assert.equal(S.transition(OVER, 'background'), OVER);

  // 未知动作/状态保持原状
  assert.equal(S.transition(RUNNING, 'nope'), RUNNING);
  assert.equal(S.transition('bad', 'primary'), 'bad');
});

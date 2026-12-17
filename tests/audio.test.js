'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../js/audio.js');

function createFakeEnv() {
  const state = {
    contexts: [],
    timers: new Map(),
    nextTimer: 1
  };

  class FakeParam {
    constructor(value) {
      this.value = value;
      this.calls = [];
    }
    setValueAtTime(v, t) {
      this.calls.push(['set', v, t]);
      this.value = v;
    }
    linearRampToValueAtTime(v, t) {
      this.calls.push(['ramp', v, t]);
    }
    cancelScheduledValues(t) {
      this.calls.push(['cancel', t]);
    }
  }

  class FakeGain {
    constructor() {
      this.gain = new FakeParam(1);
      this.destination = null;
    }
    connect(dest) {
      this.destination = dest;
    }
  }

  class FakeOscillator {
    constructor(ctx) {
      this.ctx = ctx;
      this.type = 'sine';
      this.frequency = { value: 0 };
      this.startedAt = [];
      this.stoppedAt = [];
      this.onended = null;
    }
    connect() {}
    start(t) {
      this.startedAt.push(t);
      this.ctx.started.push({ freq: this.frequency.value, type: this.type, at: t });
    }
    stop(t) {
      this.stoppedAt.push(t);
      if (t === 0) this.ctx.stoppedNow.push(this);
      if (this.onended) this.onended();
    }
  }

  class FakeAudioContext {
    constructor() {
      state.contexts.push(this);
      this.currentTime = 0;
      this.state = 'running';
      this.destination = {};
      this.gains = [];
      this.oscillators = [];
      this.started = [];
      this.stoppedNow = [];
      this.resumeCalls = 0;
    }
    createGain() {
      const g = new FakeGain();
      this.gains.push(g);
      return g;
    }
    createOscillator() {
      const o = new FakeOscillator(this);
      this.oscillators.push(o);
      return o;
    }
    resume() {
      this.resumeCalls++;
      this.state = 'running';
      return Promise.resolve();
    }
  }

  const timers = {
    setInterval(fn) {
      const id = state.nextTimer++;
      state.timers.set(id, fn);
      return id;
    },
    clearInterval(id) {
      state.timers.delete(id);
    },
    fire() {
      for (const fn of [...state.timers.values()]) fn();
    },
    count() {
      return state.timers.size;
    }
  };

  return {
    FakeAudioContext,
    state,
    timers,
    create(opts) {
      return A.createAudio(Object.assign({
        AudioContext: FakeAudioContext,
        setInterval: timers.setInterval,
        clearInterval: timers.clearInterval
      }, opts || {}));
    }
  };
}

test('构造时不创建 AudioContext，unlock 首次交互后才创建；静音时 unlock 不创建', () => {
  const env = createFakeEnv();
  const audio = env.create();
  assert.equal(env.state.contexts.length, 0);
  assert.equal(audio.isEnabled(), true);

  audio.unlock();
  assert.equal(env.state.contexts.length, 1);

  const mutedEnv = createFakeEnv();
  const muted = mutedEnv.create({ enabled: false });
  assert.equal(muted.unlock(), null);
  assert.equal(mutedEnv.state.contexts.length, 0);
  muted.setEnabled(true);
  assert.equal(mutedEnv.state.contexts.length, 1);
});

test('sfxEat / sfxStart / sfxOver 频率与音符数正确，静音时不发声', () => {
  const env = createFakeEnv();
  const audio = env.create();
  audio.unlock();
  const ctx = env.state.contexts[0];

  audio.sfxEat();
  const eatFreqs = ctx.started.map((n) => n.freq);
  assert.equal(eatFreqs.length, 2);
  assert.ok(Math.abs(eatFreqs[0] - A.midi(88)) < 1e-6);
  assert.ok(Math.abs(eatFreqs[1] - A.midi(93)) < 1e-6);

  ctx.started.length = 0;
  audio.sfxStart();
  const startFreqs = ctx.started.map((n) => n.freq);
  assert.equal(startFreqs.length, 4);
  [72, 76, 79, 84].forEach((n, i) => {
    assert.ok(Math.abs(startFreqs[i] - A.midi(n)) < 1e-6);
  });

  ctx.started.length = 0;
  audio.sfxOver();
  const overFreqs = ctx.started.map((n) => n.freq);
  assert.equal(overFreqs.length, 4);
  [76, 72, 67, 60].forEach((n, i) => {
    assert.ok(Math.abs(overFreqs[i] - A.midi(n)) < 1e-6);
  });

  audio.setEnabled(false);
  const before = ctx.started.length;
  audio.sfxEat();
  audio.sfxStart();
  audio.sfxOver();
  assert.equal(ctx.started.length, before);
});

test('BGM 暂停后从原位置续播，而不是从头播；stopMusic 后新局才归零', () => {
  const env = createFakeEnv();
  const audio = env.create();
  audio.unlock();
  const ctx = env.state.contexts[0];

  audio.startMusic(true);
  // 第 0 步：主旋律 72 + 低音 48
  assert.equal(audio.getMusicStep(), 1);
  assert.equal(env.timers.count(), 1);
  const firstStep = ctx.started.map((n) => n.freq);
  assert.deepEqual(firstStep, [A.midi(72), A.midi(48)]);

  // 推进到第 1 步（74，无低音）
  ctx.currentTime = 0.2;
  env.timers.fire();
  assert.equal(audio.getMusicStep(), 2);
  assert.equal(ctx.started.length, 3);
  assert.ok(Math.abs(ctx.started[2].freq - A.midi(74)) < 1e-6);

  // 暂停：停止调度器与已排程音乐节点，进度不清零
  audio.pauseMusic();
  assert.equal(env.timers.count(), 0);
  assert.equal(audio.getMusicStep(), 2);
  assert.ok(ctx.stoppedNow.length >= 2);

  // 恢复：应从第 2 步（76 + 55）继续，而不是 72
  ctx.started.length = 0;
  ctx.currentTime = 5;
  audio.resumeMusic();
  assert.equal(env.timers.count(), 1);
  assert.equal(audio.getMusicStep(), 3);
  const resumeFreqs = ctx.started.map((n) => n.freq);
  assert.deepEqual(resumeFreqs, [A.midi(76), A.midi(55)]);

  // 结束停乐并重新开局，才回到第 0 步
  audio.stopMusic();
  assert.equal(env.timers.count(), 0);
  assert.equal(audio.getMusicStep(), 0);
  ctx.started.length = 0;
  audio.startMusic(true);
  assert.deepEqual(ctx.started.map((n) => n.freq), [A.midi(72), A.midi(48)]);
});

test('即时静音：master gain 立刻归零并停止排程；取消静音续播原进度', () => {
  const env = createFakeEnv();
  const audio = env.create();
  audio.unlock();
  const ctx = env.state.contexts[0];
  const master = ctx.gains[0];

  audio.startMusic(true);
  ctx.currentTime = 0.2;
  env.timers.fire();
  assert.equal(audio.getMusicStep(), 2);

  audio.setEnabled(false);
  assert.equal(audio.isEnabled(), false);
  assert.equal(master.gain.value, 0);
  assert.equal(env.timers.count(), 0);
  assert.ok(master.gain.calls.some(([op, v]) => op === 'set' && v === 0));

  // 静音期间不调度任何音符
  ctx.started.length = 0;
  env.timers.fire();
  assert.equal(ctx.started.length, 0);
  assert.equal(audio.getMusicStep(), 2);

  // 取消静音：恢复音量并从第 2 步续播
  ctx.currentTime = 9;
  audio.setEnabled(true);
  assert.equal(audio.isEnabled(), true);
  assert.ok(master.gain.value > 0);
  assert.equal(env.timers.count(), 1);
  assert.equal(audio.getMusicStep(), 3);
  assert.deepEqual(ctx.started.map((n) => n.freq), [A.midi(76), A.midi(55)]);
});

test('暂停中切换静音不会误恢复 BGM', () => {
  const env = createFakeEnv();
  const audio = env.create();
  audio.unlock();
  audio.startMusic(true);
  audio.pauseMusic();
  assert.equal(env.timers.count(), 0);

  audio.setEnabled(false);
  audio.setEnabled(true);
  assert.equal(env.timers.count(), 0, '暂停状态下取消静音不应自动播乐');
  assert.equal(audio.getMusicStep(), 1);

  audio.resumeMusic();
  assert.equal(env.timers.count(), 1);
  assert.equal(audio.getMusicStep(), 2);
});

test('onEnabledChange 回调与重复设置静音幂等', () => {
  const env = createFakeEnv();
  const changes = [];
  const audio = env.create({ onEnabledChange: (v) => changes.push(v) });
  audio.setEnabled(false);
  audio.setEnabled(false);
  audio.setEnabled(true);
  assert.deepEqual(changes, [false, true]);
});

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SnakeAudio = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MASTER_VOLUME = 0.4;
  var STEP_DUR = 0.2; // 150 BPM 的八分音符
  var LEAD = [72, 74, 76, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 74, 72, 0, 72, 74, 76, 79, 81, 84, 81, 79, 76, 74, 72, 74, 72, 0, 67, 0];
  var BASS = [48, 0, 55, 0, 48, 0, 55, 0, 45, 0, 52, 0, 45, 0, 52, 0, 41, 0, 48, 0, 41, 0, 48, 0, 43, 0, 50, 0, 43, 0, 50, 0];

  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  function createAudio(options) {
    options = options || {};
    var Ctor = options.AudioContext ||
      (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) || null;
    var enabled = options.enabled !== false;
    var onEnabledChange = typeof options.onEnabledChange === 'function' ? options.onEnabledChange : null;
    var setInt = options.setInterval || function (fn, ms) { return setInterval(fn, ms); };
    var clearInt = options.clearInterval || function (id) { clearInterval(id); };

    var audio = null;
    var musicTimer = null;
    var musicNodes = [];
    var musicStep = 0;
    var nextNoteTime = 0;
    var musicWanted = false;

    function ensure() {
      if (!enabled) return null;
      if (!audio) {
        if (!Ctor) return null;
        var ctx = new Ctor();
        var master = ctx.createGain();
        master.gain.value = MASTER_VOLUME;
        master.connect(ctx.destination);
        var musicGain = ctx.createGain();
        musicGain.gain.value = 0.3;
        musicGain.connect(master);
        var sfxGain = ctx.createGain();
        sfxGain.gain.value = 0.45;
        sfxGain.connect(master);
        audio = { ctx: ctx, master: master, musicGain: musicGain, sfxGain: sfxGain };
      }
      if (audio.ctx.state === 'suspended' && typeof audio.ctx.resume === 'function') {
        try {
          var p = audio.ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (err) { /* 忽略自动播放限制 */ }
      }
      return audio;
    }

    function beep(freq, dur, when, dest, vol, type, track) {
      var osc = audio.ctx.createOscillator();
      osc.type = type || 'square';
      osc.frequency.value = freq;
      var g = audio.ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.005);
      g.gain.setValueAtTime(vol, when + Math.max(0.006, dur * 0.7));
      g.gain.linearRampToValueAtTime(0.0001, when + dur);
      osc.connect(g);
      g.connect(dest);
      osc.start(when);
      osc.stop(when + dur + 0.01);
      if (track) {
        var entry = { osc: osc };
        musicNodes.push(entry);
        osc.onended = function () {
          var i = musicNodes.indexOf(entry);
          if (i !== -1) musicNodes.splice(i, 1);
        };
      }
      return osc;
    }

    function stopMusicNodes() {
      var nodes = musicNodes.slice();
      musicNodes.length = 0;
      for (var i = 0; i < nodes.length; i++) {
        try {
          nodes[i].osc.onended = null;
          nodes[i].osc.stop(0);
        } catch (err) { /* 节点可能已自然结束 */ }
      }
    }

    function scheduleMusicStep(step, when) {
      var lead = LEAD[step % LEAD.length];
      var bass = BASS[step % BASS.length];
      if (lead) beep(midi(lead), STEP_DUR * 0.9, when, audio.musicGain, 0.25, 'square', true);
      if (bass) beep(midi(bass), STEP_DUR * 1.5, when, audio.musicGain, 0.28, 'triangle', true);
    }

    function tickMusic() {
      if (!audio || !musicTimer) return;
      var horizon = audio.ctx.currentTime + 0.15;
      var guard = 0;
      while (nextNoteTime < horizon && guard < 16) {
        scheduleMusicStep(musicStep, nextNoteTime);
        musicStep++;
        nextNoteTime += STEP_DUR;
        guard++;
      }
    }

    function beginMusic() {
      var a = ensure();
      if (!a || musicTimer) return;
      nextNoteTime = a.ctx.currentTime + 0.05;
      musicTimer = setInt(tickMusic, 40);
      tickMusic();
    }

    function startMusic(reset) {
      musicWanted = true;
      if (reset) {
        if (musicTimer) {
          clearInt(musicTimer);
          musicTimer = null;
        }
        stopMusicNodes();
        musicStep = 0;
      }
      if (!enabled) return;
      var a = ensure();
      if (!a) return;
      if (!musicTimer) beginMusic();
    }

    // 暂停 BGM：停止调度与当前已排程音符，但保留 musicStep，恢复时续播
    function pauseMusic() {
      musicWanted = false;
      if (musicTimer) {
        clearInt(musicTimer);
        musicTimer = null;
      }
      stopMusicNodes();
    }

    function resumeMusic() {
      musicWanted = true;
      if (!enabled) return;
      var a = ensure();
      if (!a || musicTimer) return;
      beginMusic();
    }

    function stopMusic() {
      musicWanted = false;
      if (musicTimer) {
        clearInt(musicTimer);
        musicTimer = null;
      }
      stopMusicNodes();
      musicStep = 0;
    }

    function unlock() {
      if (!enabled) return null;
      return ensure();
    }

    function setEnabled(on) {
      on = !!on;
      if (enabled === on) return enabled;
      enabled = on;
      if (!enabled) {
        if (audio) {
          var t = audio.ctx.currentTime;
          try { audio.master.gain.cancelScheduledValues(t); } catch (err) { /* 忽略 */ }
          audio.master.gain.setValueAtTime(0, t);
        }
        if (musicTimer) {
          clearInt(musicTimer);
          musicTimer = null;
        }
        stopMusicNodes();
      } else {
        var a = ensure();
        if (a) a.master.gain.setValueAtTime(MASTER_VOLUME, a.ctx.currentTime);
        if (musicWanted && a && !musicTimer) beginMusic();
      }
      if (onEnabledChange) onEnabledChange(enabled);
      return enabled;
    }

    function sfxEat() {
      if (!enabled) return;
      var a = ensure();
      if (!a) return;
      var t = a.ctx.currentTime;
      beep(midi(88), 0.06, t, a.sfxGain, 0.14, 'square');
      beep(midi(93), 0.09, t + 0.06, a.sfxGain, 0.14, 'square');
    }

    function sfxStart() {
      if (!enabled) return;
      var a = ensure();
      if (!a) return;
      var t = a.ctx.currentTime;
      [72, 76, 79, 84].forEach(function (n, i) {
        beep(midi(n), 0.09, t + i * 0.09, a.sfxGain, 0.2, 'square');
      });
    }

    function sfxOver() {
      if (!enabled) return;
      var a = ensure();
      if (!a) return;
      var t = a.ctx.currentTime;
      [76, 72, 67, 60].forEach(function (n, i) {
        beep(midi(n), 0.16, t + i * 0.16, a.sfxGain, 0.2, 'square');
      });
    }

    return {
      unlock: unlock,
      isEnabled: function () { return enabled; },
      setEnabled: setEnabled,
      startMusic: startMusic,
      pauseMusic: pauseMusic,
      resumeMusic: resumeMusic,
      stopMusic: stopMusic,
      sfxEat: sfxEat,
      sfxStart: sfxStart,
      sfxOver: sfxOver,
      getMusicStep: function () { return musicStep; }
    };
  }

  return {
    createAudio: createAudio,
    midi: midi,
    STEP_DUR: STEP_DUR,
    LEAD: LEAD,
    BASS: BASS
  };
});

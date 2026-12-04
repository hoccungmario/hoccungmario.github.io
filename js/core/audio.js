/* Giọng đọc tiếng Việt cho câu hỏi + hiệu ứng âm thanh */
(function () {
  'use strict';
  const HCM = window.HCM = window.HCM || {};

  const KEY = 'hcm.sound.v1';
  let enabled = true;
  try { enabled = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* ignore */ }

  const synth = window.speechSynthesis;
  let viVoice = null;

  function pickVoice() {
    if (!synth) return;
    const list = synth.getVoices() || [];
    viVoice = list.find(v => /^vi[-_]VN$/i.test(v.lang)) ||
      list.find(v => /^vi/i.test(v.lang)) ||
      list.find(v => /vietnam|tiếng việt|tieng viet/i.test(v.name)) || null;
  }
  if (synth) {
    pickVoice();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
    else synth.onvoiceschanged = pickVoice;
  }

  function clean(text) {
    return String(text == null ? '' : text)
      .replace(/[\u{1F000}-\u{1FAFF}]|[\u{2600}-\u{27BF}]|[\u{FE00}-\u{FE0F}]|\u{200D}/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function emit() {
    try {
      window.dispatchEvent(new CustomEvent('hcm:soundchange', { detail: { enabled: enabled } }));
    } catch (e) { /* ignore */ }
  }

  /* Khi máy chưa cài giọng tiếng Việt: đọc qua dịch vụ TTS trực tuyến */
  let onlineToken = 0;
  let onlineQueue = [];
  let onlineAudio = null;

  function stopOnline() {
    onlineToken += 1;
    onlineQueue = [];
    if (onlineAudio) {
      try { onlineAudio.pause(); } catch (e) { /* ignore */ }
      onlineAudio.removeAttribute('src');
      try { onlineAudio.load(); } catch (e) { /* ignore */ }
      onlineAudio = null;
    }
  }

  function chunkText(text, max) {
    const parts = text.match(/[^.!?;:]+[.!?;:]*/g) || [text];
    const out = [];
    let cur = '';
    parts.forEach(function (raw) {
      let p = raw.trim();
      if (!p) return;
      if ((cur ? cur + ' ' : '').length + p.length <= max) {
        cur = (cur ? cur + ' ' : '') + p;
      } else {
        if (cur) out.push(cur);
        while (p.length > max) {
          const cut = p.lastIndexOf(' ', max);
          const at = cut > 40 ? cut : max;
          out.push(p.slice(0, at).trim());
          p = p.slice(at).trim();
        }
        cur = p;
      }
    });
    if (cur) out.push(cur);
    return out;
  }

  function speakOnline(text) {
    stopOnline();
    const my = onlineToken;
    onlineQueue = chunkText(text, 170);
    const next = function () {
      if (my !== onlineToken || !enabled || !onlineQueue.length) return;
      const piece = onlineQueue.shift();
      const a = new Audio('https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=' +
        encodeURIComponent(piece));
      onlineAudio = a;
      let moved = false;
      const go = function () {
        if (moved) return;
        moved = true;
        setTimeout(next, 60);
      };
      a.addEventListener('ended', go, { once: true });
      a.addEventListener('error', go, { once: true });
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          if (my !== onlineToken) return;
          const retry = function () {
            if (my !== onlineToken) return;
            a.play().catch(function () {});
          };
          document.addEventListener('pointerdown', retry, { once: true });
        });
      }
    };
    next();
    return true;
  }

  const voice = {
    get enabled() { return enabled; },
    get hasVietnameseVoice() { return !!viVoice; },
    setEnabled(on) {
      enabled = !!on;
      try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) { /* ignore */ }
      if (!enabled) {
        voice.stop();
        stopApplause();
      }
      emit();
      return enabled;
    },
    toggle() { return voice.setEnabled(!enabled); },
    speak(text) {
      if (!enabled) return false;
      const t = clean(text);
      if (!t) return false;
      voice.stop();
      if (synth && viVoice) {
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'vi-VN';
        u.rate = 0.88;
        u.pitch = 1.05;
        u.volume = 1;
        u.voice = viVoice;
        try { synth.speak(u); return true; } catch (e) { return false; }
      }
      return speakOnline(t);
    },
    stop() {
      try { if (synth) synth.cancel(); } catch (e) { /* ignore */ }
      stopOnline();
    }
  };

  let applauseAudio = null;
  let fadeTimer = null;

  function stopApplause() {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    if (applauseAudio) {
      try {
        applauseAudio.pause();
        applauseAudio.currentTime = 0;
      } catch (e) { /* ignore */ }
    }
  }

  /* Tiếng vỗ tay + hoan hô thật, phát khoảng 3 giây rồi tắt dần */
  function applause() {
    if (!enabled) return false;
    try {
      if (!applauseAudio) {
        applauseAudio = new Audio('assets/audio/applause.mp3');
        applauseAudio.preload = 'auto';
      }
      const a = applauseAudio;
      stopApplause();
      a.currentTime = 0;
      a.volume = 0;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
      const started = Date.now();
      fadeTimer = setInterval(function () {
        const t = (Date.now() - started) / 1000;
        if (t < 0.18) a.volume = Math.min(1, t / 0.18) * 0.95;
        else if (t < 2.3) a.volume = 0.95;
        else if (t < 2.9) a.volume = Math.max(0, 0.95 * (1 - (t - 2.3) / 0.6));
        else {
          clearInterval(fadeTimer);
          fadeTimer = null;
          try {
            a.pause();
            a.currentTime = 0;
          } catch (e) { /* ignore */ }
        }
      }, 50);
      return true;
    } catch (e) {
      return false;
    }
  }

  HCM.voice = voice;
  HCM.sfx = { applause: applause };

  window.addEventListener('hashchange', function () {
    voice.stop();
    stopApplause();
  });
})();

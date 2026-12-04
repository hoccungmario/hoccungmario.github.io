/* Bộ khung chung cho các trò chơi: vòng lặp, hẹn giờ, dọn dẹp */
(function () {
  'use strict';
  const HCM = window.HCM;

  function create(opts) {
    const stage = opts.stage;
    const onScore = opts.onScore || function () {};
    const onExtra = opts.onExtra || function () {};
    const onTime = opts.onTime || function () {};
    const onEnd = opts.onEnd || function () {};

    const intervals = new Set();
    const timeouts = new Set();
    const listeners = [];
    const rafs = new Set();
    let disposed = false;
    let ended = false;
    let score = 0;

    function clearAll() {
      intervals.forEach(id => clearInterval(id));
      intervals.clear();
      timeouts.forEach(id => clearTimeout(id));
      timeouts.clear();
      rafs.forEach(id => cancelAnimationFrame(id));
      rafs.clear();
      listeners.splice(0).forEach(l => {
        try { l.target.removeEventListener(l.type, l.fn, l.options); } catch (e) { /* ignore */ }
      });
    }

    const api = {
      stage,
      level: opts.level || 'normal',
      game: opts.game,
      profile: opts.profile,
      get score() { return score; },
      setScore(n) {
        score = Math.max(0, Math.round(Number(n) || 0));
        onScore(score);
      },
      addScore(d) { api.setScore(score + (Number(d) || 0)); },
      setExtra(text) { onExtra(String(text == null ? '' : text)); },
      setTime(sec) { onTime(Math.max(0, Math.ceil(Number(sec) || 0))); },
      every(ms, fn) {
        if (disposed) return null;
        const id = setInterval(() => { if (!disposed && !ended) fn(); }, ms);
        intervals.add(id);
        return id;
      },
      after(ms, fn) {
        if (disposed) return null;
        const id = setTimeout(() => { timeouts.delete(id); if (!disposed && !ended) fn(); }, ms);
        timeouts.add(id);
        return id;
      },
      loop(fn) {
        if (disposed) return;
        let id = 0;
        function frame(t) {
          if (disposed || ended) { rafs.delete(id); return; }
          fn(t);
          id = requestAnimationFrame(frame);
          rafs.add(id);
        }
        id = requestAnimationFrame(frame);
        rafs.add(id);
      },
      listen(target, type, fn, options2) {
        if (!target) return;
        target.addEventListener(type, fn, options2);
        listeners.push({ target, type, fn, options: options2 });
      },
      end(finalScore) {
        if (ended || disposed) return;
        ended = true;
        if (finalScore != null) api.setScore(finalScore);
        const result = score;
        clearAll();
        onEnd(result);
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        clearAll();
      },
      isEnded() { return ended || disposed; },
      levelCfg(map) { return map[api.level] || map.normal; }
    };
    return api;
  }

  HCM.games = HCM.games || {};
  HCM.games.engine = { create };
})();

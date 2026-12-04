/* Toán nhanh – tính nhẩm cộng, trừ, nhân, chia */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  function makeProblem(mode) {
    const r = Math.random();
    if (mode === 'easy') {
      if (r < 0.5) {
        const a = HCM.util.randomInt(1, 10);
        const b = HCM.util.randomInt(1, 10);
        return { text: a + ' + ' + b + ' = ?', answer: a + b };
      }
      const a = HCM.util.randomInt(2, 20);
      const b = HCM.util.randomInt(1, a);
      return { text: a + ' − ' + b + ' = ?', answer: a - b };
    }
    if (mode === 'normal') {
      if (r < 0.4) {
        const a = HCM.util.randomInt(10, 80);
        const b = HCM.util.randomInt(1, 20);
        return { text: a + ' + ' + b + ' = ?', answer: a + b };
      }
      if (r < 0.7) {
        const a = HCM.util.randomInt(20, 99);
        const b = HCM.util.randomInt(1, Math.min(60, a));
        return { text: a + ' − ' + b + ' = ?', answer: a - b };
      }
      const a = HCM.util.randomInt(2, 9);
      const b = HCM.util.randomInt(2, 9);
      return { text: a + ' × ' + b + ' = ?', answer: a * b };
    }
    if (r < 0.35) {
      const a = HCM.util.randomInt(11, 49);
      const b = HCM.util.randomInt(2, 9);
      return { text: a + ' × ' + b + ' = ?', answer: a * b };
    }
    if (r < 0.65) {
      const b = HCM.util.randomInt(2, 9);
      const q = HCM.util.randomInt(2, 12);
      return { text: (b * q) + ' ÷ ' + b + ' = ?', answer: q };
    }
    const a = HCM.util.randomInt(30, 99);
    const b = HCM.util.randomInt(11, 60);
    return a >= b
      ? { text: a + ' − ' + b + ' = ?', answer: a - b }
      : { text: a + ' + ' + b + ' = ?', answer: a + b };
  }

  function makeOptions(answer) {
    const set = new Set([answer]);
    let guard = 0;
    while (set.size < 4 && guard < 200) {
      guard += 1;
      const span = answer <= 20 ? 5 : 10;
      const d = answer + HCM.util.randomInt(-span, span);
      if (d >= 0 && d !== answer) set.add(d);
    }
    let n = answer + 1;
    while (set.size < 4) { set.add(n); n += 1; }
    return HCM.util.shuffle(Array.from(set));
  }

  G.math = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { time: 70, mode: 'easy' },
        normal: { time: 60, mode: 'normal' },
        hard: { time: 50, mode: 'hard' }
      });
      let left = cfg.time;
      let answer = 0;
      let streak = 0;
      let lock = false;

      api.setScore(0);
      api.setTime(left);
      api.setExtra('Đúng +2 điểm');
      api.stage.innerHTML = '<div class="stage-inner"><div class="math-game">' +
        '<div class="math-card"><div class="math-eyebrow">🧮 Tính nhẩm thật nhanh</div>' +
        '<div class="math-problem" id="math-q"></div></div>' +
        '<div class="math-options" id="math-opts"></div>' +
        '<div class="math-feedback" id="math-fb">Chọn đáp án đúng!</div>' +
        '</div></div>';

      const qEl = api.stage.querySelector('#math-q');
      const optsEl = api.stage.querySelector('#math-opts');
      const fbEl = api.stage.querySelector('#math-fb');

      function newProblem() {
        if (api.isEnded()) return;
        lock = false;
        const p = makeProblem(cfg.mode);
        answer = p.answer;
        qEl.textContent = p.text;
        fbEl.textContent = streak > 1 ? '🔥 Chuỗi đúng: ' + streak : 'Chọn đáp án đúng!';
        optsEl.innerHTML = makeOptions(answer).map(n =>
          '<button type="button" class="math-opt" data-n="' + n + '">' + n + '</button>').join('');
      }

      api.listen(optsEl, 'click', e => {
        const btn = e.target.closest('.math-opt');
        if (!btn || lock || api.isEnded()) return;
        lock = true;
        const pick = Number(btn.dataset.n);
        const ok = pick === answer;
        Array.from(optsEl.querySelectorAll('.math-opt')).forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.n) === answer) b.classList.add('right');
        });
        if (ok) {
          streak += 1;
          const bonus = streak > 0 && streak % 5 === 0 ? 2 : 0;
          api.addScore(2 + bonus);
          api.setExtra('Chuỗi đúng: ' + streak + (bonus ? ' • Thưởng +2' : ''));
          fbEl.textContent = bonus ? '🌟 Chuỗi ' + streak + ' câu đúng! +' + (2 + bonus) + ' điểm' : 'Chính xác! +2 điểm';
          api.after(550, newProblem);
        } else {
          streak = 0;
          btn.classList.add('wrong');
          api.setExtra('Đúng +2 điểm');
          fbEl.textContent = 'Đáp án đúng là ' + answer;
          api.after(800, newProblem);
        }
      });

      api.every(1000, () => {
        left -= 1;
        api.setTime(Math.max(0, left));
        if (left <= 0) api.end();
      });

      newProblem();
    }
  };
})();

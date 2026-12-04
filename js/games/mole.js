/* Trò chơi đập chuột */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.whack = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { spawn: 950, up: 1200, gold: 0.25 },
        normal: { spawn: 720, up: 900, gold: 0.18 },
        hard: { spawn: 520, up: 680, gold: 0.14 }
      });
      const holesCount = 9;
      api.stage.innerHTML = '<div class="mole-grid" id="mole-grid">' +
        Array.from({ length: holesCount }).map(() => '<button type="button" class="mole-hole" aria-label="Hang chuột"><span class="critter">🐹</span></button>').join('') +
        '</div>';
      const grid = api.stage.querySelector('#mole-grid');
      const holes = Array.from(grid.querySelectorAll('.mole-hole'));
      let left = 40;
      api.setScore(0);
      api.setTime(left);
      api.setExtra('Đập chuột vàng +3');

      const timer = api.every(1000, () => {
        left -= 1;
        api.setTime(left);
        if (left <= 0) api.end();
      });

      api.every(cfg.spawn, () => {
        if (left <= 0) return;
        const free = holes.filter(h => !h.classList.contains('up'));
        if (!free.length) return;
        const hole = free[Math.floor(Math.random() * free.length)];
        const gold = Math.random() < cfg.gold;
        hole.classList.toggle('gold', gold);
        hole.classList.add('up');
        api.after(cfg.up, () => {
          hole.classList.remove('up', 'gold', 'hit');
        });
      });

      api.listen(grid, 'click', e => {
        const hole = e.target.closest('.mole-hole');
        if (!hole || !hole.classList.contains('up') || hole.classList.contains('hit')) return;
        hole.classList.add('hit');
        api.addScore(hole.classList.contains('gold') ? 3 : 1);
        api.after(160, () => hole.classList.remove('hit'));
        api.after(220, () => hole.classList.remove('up', 'gold'));
      });
    }
  };
})();

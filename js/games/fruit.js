/* Trò chơi bắt trái cây */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.fruit = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { spawn: 1200, speed: 58, jitter: 16 },
        normal: { spawn: 680, speed: 165, jitter: 35 },
        hard: { spawn: 470, speed: 215, jitter: 35 }
      });
      const W = 360, H = 460, BASKET_W = 76;
      api.stage.innerHTML = '<div class="stage-inner" style="padding:10px">' +
        '<canvas id="fruit-canvas" width="' + W + '" height="' + H + '" style="width:min(100%,' + W + 'px);height:auto;border-radius:16px;background:#cdeaff"></canvas></div>';
      const canvas = api.stage.querySelector('#fruit-canvas');
      const ctx = canvas.getContext('2d');
      let basketX = W / 2;
      let items = [];
      let left = 60;
      let flash = 0;
      const FRUITS = ['🍎', '🍌', '🍓', '🍇', '🍊', '🍐'];
      api.setScore(0);
      api.setTime(left);

      api.every(1000, () => {
        left -= 1;
        api.setTime(left);
        if (left <= 0) api.end();
      });

      api.every(cfg.spawn, () => {
        const bomb = Math.random() < 0.18;
        items.push({
          x: HCM.util.randomInt(30, W - 30),
          y: -30,
          vy: cfg.speed + HCM.util.randomInt(-cfg.jitter, cfg.jitter),
          bomb,
          emoji: bomb ? '💣' : FRUITS[HCM.util.randomInt(0, FRUITS.length - 1)]
        });
      });

      function moveBasket(clientX) {
        const rect = canvas.getBoundingClientRect();
        const x = (clientX - rect.left) * (W / rect.width);
        basketX = HCM.util.clamp(x, BASKET_W / 2, W - BASKET_W / 2);
      }
      api.listen(canvas, 'mousemove', e => moveBasket(e.clientX));
      api.listen(canvas, 'touchmove', e => { e.preventDefault(); if (e.touches[0]) moveBasket(e.touches[0].clientX); }, { passive: false });

      let last = 0;
      api.loop(t => {
        const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
        last = t;
        flash = Math.max(0, flash - dt);
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.y += it.vy * dt;
          if (it.y > H - 74 && it.y < H - 40 && Math.abs(it.x - basketX) < BASKET_W / 2 + 12) {
            if (it.bomb) { api.addScore(-10); flash = 0.25; } else { api.addScore(5); }
            items.splice(i, 1);
          } else if (it.y > H + 30) {
            items.splice(i, 1);
          }
        }
        // nền trời
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#bfe5ff');
        sky.addColorStop(0.7, '#e8f7ff');
        sky.addColorStop(1, '#c8f0d4');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        if (flash > 0) {
          ctx.fillStyle = 'rgba(255,80,80,' + (flash * 0.9) + ')';
          ctx.fillRect(0, 0, W, H);
        }
        ctx.font = '26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        ctx.beginPath(); ctx.ellipse(70, 80, 46, 20, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(290, 120, 60, 24, 0, 0, Math.PI * 2); ctx.fill();
        items.forEach(it => ctx.fillText(it.emoji, it.x, it.y));
        // giỏ
        ctx.font = '52px serif';
        ctx.fillText('🧺', basketX, H - 46);
        // cỏ
        ctx.fillStyle = '#7fd39b';
        ctx.beginPath(); ctx.ellipse(W / 2, H + 8, W, 46, 0, 0, Math.PI * 2); ctx.fill();
      });
    }
  };
})();

/* Trò chơi phá gạch */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.brick = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { speed: 150, paddle: 400 },
        normal: { speed: 280, paddle: 440 },
        hard: { speed: 340, paddle: 480 }
      });
      const W = 360, H = 460, PADDLE_W = 86, PADDLE_H = 13, R = 7;
      api.stage.innerHTML = '<div class="stage-inner" style="padding:10px">' +
        '<canvas id="brick-canvas" width="' + W + '" height="' + H + '" style="width:min(100%,' + W + 'px);height:auto;border-radius:16px;background:#10243d"></canvas></div>';
      const canvas = api.stage.querySelector('#brick-canvas');
      const ctx = canvas.getContext('2d');

      const colors = ['#ef7a4f', '#f5b73b', '#2fbf71', '#4fb3e8', '#c07ae8'];
      const cols = 6, rows = 5, gap = 5, top = 46, side = 12;
      const bw = (W - side * 2 - gap * (cols - 1)) / cols;
      const bh = 18;
      const bricks = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          bricks.push({ x: side + c * (bw + gap), y: top + r * (bh + gap), w: bw, h: bh, color: colors[r], alive: true });
        }
      }
      let paddleX = W / 2 - PADDLE_W / 2;
      let keys = { left: false, right: false };
      let lives = 3;
      let ball = { x: W / 2, y: H - 60, vx: (Math.random() < 0.5 ? -1 : 1) * 0.62, vy: -1, speed: cfg.speed };
      api.setScore(0);
      api.setExtra('❤️ ❤️ ❤️');

      function resetBall() {
        ball = { x: W / 2, y: H - 60, vx: (Math.random() < 0.5 ? -1 : 1) * 0.62, vy: -1, speed: cfg.speed };
        paddleX = W / 2 - PADDLE_W / 2;
      }

      api.listen(canvas, 'mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (W / rect.width);
        paddleX = HCM.util.clamp(x - PADDLE_W / 2, 0, W - PADDLE_W);
      });
      api.listen(canvas, 'touchmove', e => {
        e.preventDefault();
        if (!e.touches[0]) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.touches[0].clientX - rect.left) * (W / rect.width);
        paddleX = HCM.util.clamp(x - PADDLE_W / 2, 0, W - PADDLE_W);
      }, { passive: false });
      api.listen(document, 'keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.left = true; e.preventDefault(); }
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.right = true; e.preventDefault(); }
      });
      api.listen(document, 'keyup', e => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
      });

      let last = 0;
      api.loop(t => {
        const dt = last ? Math.min(0.032, (t - last) / 1000) : 0.016;
        last = t;
        if (keys.left) paddleX -= cfg.paddle * dt;
        if (keys.right) paddleX += cfg.paddle * dt;
        paddleX = HCM.util.clamp(paddleX, 0, W - PADDLE_W);

        ball.x += ball.vx * ball.speed * dt;
        ball.y += ball.vy * ball.speed * dt;
        if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx); }
        if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx); }
        if (ball.y < R) { ball.y = R; ball.vy = Math.abs(ball.vy); }

        const py = H - 34;
        if (ball.vy > 0 && ball.y + R >= py && ball.y - R <= py + PADDLE_H &&
          ball.x >= paddleX - 4 && ball.x <= paddleX + PADDLE_W + 4) {
          ball.y = py - R;
          const hit = (ball.x - (paddleX + PADDLE_W / 2)) / (PADDLE_W / 2);
          const len = Math.sqrt(1 + hit * hit * 1.4);
          ball.vx = hit * 1.05;
          ball.vy = -Math.sqrt(Math.max(0.25, 1.35 - ball.vx * ball.vx));
          const n = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
          ball.vx = ball.vx / n; ball.vy = ball.vy / n;
          if (len < 0) { /* keep */ }
        }

        for (const b of bricks) {
          if (!b.alive) continue;
          if (ball.x + R > b.x && ball.x - R < b.x + b.w && ball.y + R > b.y && ball.y - R < b.y + b.h) {
            b.alive = false;
            api.addScore(10);
            if (Math.abs(ball.y - (b.y + b.h / 2)) > Math.abs(ball.x - (b.x + b.w / 2))) ball.vy *= -1;
            else ball.vx *= -1;
            break;
          }
        }
        if (bricks.every(b => !b.alive)) { api.addScore(50); return api.end(); }
        if (ball.y > H + 20) {
          lives -= 1;
          api.setExtra(lives > 0 ? '❤️ '.repeat(lives).trim() : '💔');
          if (lives <= 0) return api.end();
          resetBall();
        }

        // vẽ
        ctx.fillStyle = '#10243d';
        ctx.fillRect(0, 0, W, H);
        bricks.forEach(b => {
          if (!b.alive) return;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(b.x, b.y, b.w, b.h, 5); else ctx.rect(b.x, b.y, b.w, b.h);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.35)';
          ctx.fillRect(b.x + 4, b.y + 3, b.w - 8, 3);
        });
        ctx.fillStyle = '#ffe08a';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(paddleX, py, PADDLE_W, PADDLE_H, 7); else ctx.rect(paddleX, py, PADDLE_W, PADDLE_H);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(ball.x, ball.y, R, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.18)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('❤️'.repeat(Math.max(0, lives)), W - 12, 22);
      });
    }
  };
})();

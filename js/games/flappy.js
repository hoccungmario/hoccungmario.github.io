/* Trò chơi chim bay */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.flappy = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { gap: 160, speed: 125, spawn: 1650 },
        normal: { gap: 140, speed: 150, spawn: 1400 },
        hard: { gap: 118, speed: 175, spawn: 1150 }
      });
      const W = 360, H = 480, BIRD_X = 86, R = 13, PIPE_W = 58, GROUND = 44;
      api.stage.innerHTML = '<div class="stage-inner" style="padding:10px">' +
        '<canvas id="flappy-canvas" width="' + W + '" height="' + H + '" style="width:min(100%,' + W + 'px);height:auto;border-radius:16px;background:#bfe8ff"></canvas></div>';
      const canvas = api.stage.querySelector('#flappy-canvas');
      const ctx = canvas.getContext('2d');
      let bird = { y: H / 2, vy: 0, rot: 0 };
      let pipes = [];
      let started = false;
      let score = 0;
      api.setScore(0);
      api.setExtra('Chạm để bay');

      function flap() {
        if (api.isEnded()) return;
        started = true;
        bird.vy = -330;
        api.setExtra('Cố lên!');
      }
      api.listen(canvas, 'pointerdown', e => { e.preventDefault(); flap(); });
      api.listen(document, 'keydown', e => {
        if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); flap(); }
      });

      api.every(cfg.spawn, () => {
        if (!started) return;
        const margin = 56;
        const gapY = HCM.util.randomInt(margin + cfg.gap / 2, H - GROUND - margin - cfg.gap / 2);
        pipes.push({ x: W + 10, gapY, passed: false });
      });

      let last = 0;
      api.loop(t => {
        const dt = last ? Math.min(0.032, (t - last) / 1000) : 0.016;
        last = t;
        if (started) {
          bird.vy += 1080 * dt;
          bird.y += bird.vy * dt;
          bird.rot = Math.max(-0.45, Math.min(1.1, bird.vy / 620));
          pipes.forEach(p => { p.x -= cfg.speed * dt; });
          pipes = pipes.filter(p => p.x > -PIPE_W - 20);
          for (const p of pipes) {
            if (!p.passed && p.x + PIPE_W < BIRD_X - R) {
              p.passed = true;
              score += 10;
              api.setScore(score);
            }
          }
          const hitTop = bird.y - R < 0;
          const hitGround = bird.y + R > H - GROUND;
          let hitPipe = false;
          for (const p of pipes) {
            const inX = BIRD_X + R > p.x && BIRD_X - R < p.x + PIPE_W;
            const gapTop = p.gapY - cfg.gap / 2;
            const gapBottom = p.gapY + cfg.gap / 2;
            if (inX && (bird.y - R < gapTop || bird.y + R > gapBottom)) { hitPipe = true; break; }
          }
          if (hitTop || hitGround || hitPipe) return api.end();
        } else {
          bird.y = H / 2 + Math.sin(t / 320) * 6;
        }

        // nền
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#a9dfff');
        sky.addColorStop(0.75, '#e5f7ff');
        sky.addColorStop(1, '#f7fff9');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        ctx.beginPath(); ctx.ellipse(70, 90, 44, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(280, 60, 52, 20, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(210, 150, 36, 14, 0, 0, Math.PI * 2); ctx.fill();

        pipes.forEach(p => {
          const gapTop = p.gapY - cfg.gap / 2;
          const gapBottom = p.gapY + cfg.gap / 2;
          ctx.fillStyle = '#3fbf7f';
          ctx.strokeStyle = '#1e8a55';
          ctx.lineWidth = 3;
          ctx.beginPath();
          if (ctx.roundRect) { ctx.roundRect(p.x, 0, PIPE_W, gapTop, 6); ctx.roundRect(p.x, gapBottom, PIPE_W, H - GROUND - gapBottom, 6); }
          else { ctx.rect(p.x, 0, PIPE_W, gapTop); ctx.rect(p.x, gapBottom, PIPE_W, H - GROUND - gapBottom); }
          ctx.fill(); ctx.stroke();
        });
        ctx.fillStyle = '#8fd9a8';
        ctx.fillRect(0, H - GROUND, W, GROUND);
        ctx.fillStyle = '#5cbf85';
        ctx.fillRect(0, H - GROUND, W, 6);

        ctx.save();
        ctx.translate(BIRD_X, bird.y);
        ctx.rotate(bird.rot * 0.35);
        const flap = Math.sin(t / 90) * 2;
        // đuôi
        ctx.fillStyle = '#f6b93b';
        ctx.beginPath();
        ctx.moveTo(-13, -2); ctx.lineTo(-24, -8); ctx.lineTo(-22, 6);
        ctx.closePath(); ctx.fill();
        // thân
        ctx.fillStyle = '#ffd93b';
        ctx.strokeStyle = '#e0a800';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // bụng
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath(); ctx.ellipse(3, 4, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
        // cánh vỗ
        ctx.fillStyle = '#ffb703';
        ctx.strokeStyle = '#e0a800';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(-2, 1 + flap, 7.5, 5.5, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // mắt
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(6, -4, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#17324d';
        ctx.beginPath(); ctx.arc(7.2, -4, 1.7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(6.6, -4.8, 0.7, 0, Math.PI * 2); ctx.fill();
        // mỏ
        ctx.fillStyle = '#ff8c42';
        ctx.strokeStyle = '#e07a2f';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(12, -1); ctx.lineTo(22, 1.5); ctx.lineTo(12, 5);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();

        if (!started) {
          ctx.fillStyle = 'rgba(8,40,70,.65)';
          ctx.font = 'bold 15px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Chạm màn hình hoặc bấm phím cách để bắt đầu', W / 2, H - GROUND - 36);
        }
      });
    }
  };
})();

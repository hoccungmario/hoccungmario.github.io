/* Trò chơi rắn săn mồi */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.snake = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { speed: 175 },
        normal: { speed: 130 },
        hard: { speed: 95 }
      });
      const CELL = 20, COLS = 18, SIZE = CELL * COLS;
      api.stage.innerHTML = '<div class="stage-inner" style="padding:10px;flex-direction:column">' +
        '<label class="snake-opts"><input type="checkbox" id="snake-wrap" checked> Xuyên tường (dễ hơn)</label>' +
        '<canvas id="snake-canvas" width="' + SIZE + '" height="' + SIZE + '" style="width:min(100%,' + SIZE + 'px);height:auto;border-radius:14px;background:#0f3d2e;touch-action:none"></canvas>' +
        '<div class="dpad" aria-label="Điều khiển rắn">' +
        '<button type="button" class="up" data-dir="up">▲</button>' +
        '<button type="button" class="left" data-dir="left">◀</button>' +
        '<button type="button" class="down" data-dir="down">▼</button>' +
        '<button type="button" class="right" data-dir="right">▶</button>' +
        '</div>' +
        '</div>';
      const canvas = api.stage.querySelector('#snake-canvas');
      const ctx = canvas.getContext('2d');
      const dpad = api.stage.querySelector('.dpad');
      const wrapBox = api.stage.querySelector('#snake-wrap');
      let wrap = true;
      try {
        if (localStorage.getItem('hcm.snake.wrap') === '0') wrapBox.checked = false;
      } catch (e) { /* ignore */ }
      wrap = wrapBox.checked;
      api.listen(wrapBox, 'change', () => {
        wrap = wrapBox.checked;
        try { localStorage.setItem('hcm.snake.wrap', wrap ? '1' : '0'); } catch (e) { /* ignore */ }
      });

      const DIRS = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
      let snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }];
      let dir = DIRS.right;
      let queue = [];
      let fruit = spawnFruit();
      api.setScore(0);
      api.setExtra('Dài ' + snake.length);

      function spawnFruit() {
        let p;
        do {
          p = { x: HCM.util.randomInt(0, COLS - 1), y: HCM.util.randomInt(0, COLS - 1) };
        } while (snake.some(s => s.x === p.x && s.y === p.y));
        return p;
      }

      function setDir(name) {
        const nd = DIRS[name];
        if (!nd) return;
        const last = queue.length ? queue[queue.length - 1] : dir;
        if (last.x + nd.x === 0 && last.y + nd.y === 0) return;
        if (last.x === nd.x && last.y === nd.y) return;
        if (queue.length < 3) queue.push(nd);
      }

      api.listen(document, 'keydown', e => {
        const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
        if (map[e.key]) { e.preventDefault(); setDir(map[e.key]); }
      });
      api.listen(dpad, 'pointerdown', e => {
        const btn = e.target.closest('button[data-dir]');
        if (btn) { e.preventDefault(); setDir(btn.dataset.dir); }
      });

      let swipeX = 0, swipeY = 0, swiping = false;
      api.listen(canvas, 'pointerdown', e => {
        swiping = true; swipeX = e.clientX; swipeY = e.clientY;
      });
      api.listen(canvas, 'pointermove', e => {
        if (!swiping) return;
        const dx = e.clientX - swipeX, dy = e.clientY - swipeY;
        if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
        if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? 'right' : 'left');
        else setDir(dy > 0 ? 'down' : 'up');
        swipeX = e.clientX; swipeY = e.clientY;
      });
      api.listen(canvas, 'pointerup', () => { swiping = false; });
      api.listen(canvas, 'pointercancel', () => { swiping = false; });

      function draw() {
        ctx.fillStyle = '#0f3d2e';
        ctx.fillRect(0, 0, SIZE, SIZE);
        ctx.strokeStyle = 'rgba(255,255,255,.06)';
        for (let i = 1; i < COLS; i++) {
          ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, SIZE); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(SIZE, i * CELL); ctx.stroke();
        }
        ctx.font = CELL - 2 + 'px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🍎', fruit.x * CELL + CELL / 2, fruit.y * CELL + CELL / 2 + 1);
        snake.forEach((s, i) => {
          ctx.fillStyle = i === 0 ? '#ffe08a' : (i % 2 ? '#5fd18e' : '#2fbf71');
          const pad = i === 0 ? 1 : 2;
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(s.x * CELL + pad, s.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, 5) : ctx.rect(s.x * CELL + pad, s.y * CELL + pad, CELL - pad * 2, CELL - pad * 2);
          ctx.fill();
        });
        if (snake[0]) {
          ctx.fillStyle = '#0d2a4f';
          const h = snake[0];
          ctx.beginPath(); ctx.arc(h.x * CELL + 7, h.y * CELL + 8, 1.6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(h.x * CELL + 13, h.y * CELL + 8, 1.6, 0, Math.PI * 2); ctx.fill();
        }
      }

      function step() {
        if (queue.length) dir = queue.shift();
        const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
        if (wrap) {
          head.x = (head.x + COLS) % COLS;
          head.y = (head.y + COLS) % COLS;
        } else if (head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= COLS) {
          return api.end();
        }
        if (snake.some((s, i) => i < snake.length - 1 && s.x === head.x && s.y === head.y)) return api.end();
        snake.unshift(head);
        if (head.x === fruit.x && head.y === fruit.y) {
          api.addScore(10);
          api.setExtra('Dài ' + snake.length);
          fruit = spawnFruit();
        } else {
          snake.pop();
        }
        draw();
      }

      draw();
      api.every(cfg.speed, step);
    }
  };
})();

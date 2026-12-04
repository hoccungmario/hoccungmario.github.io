/* Trò chơi cờ caro 9x9 – bé đấu với Mario */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.caro = {
    start(api) {
      const N = 9, WIN = 5;
      const board = new Array(N * N).fill('');
      let turn = 'X';
      let over = false;
      let lastIdx = -1;
      api.setScore(0);
      api.setExtra('Bạn là ❌ • 5 quân liên tiếp thắng');
      api.stage.innerHTML = '<div class="stage-inner" style="padding:12px"><div class="caro-wrap">' +
        '<div class="caro-status" id="caro-status">Lượt của bạn ❌</div>' +
        '<div class="caro-board" id="caro-board" style="grid-template-columns:repeat(' + N + ',1fr)">' +
        board.map((_, i) => '<button type="button" class="caro-cell" data-i="' + i + '"></button>').join('') +
        '</div></div></div>';
      const grid = api.stage.querySelector('#caro-board');
      const status = api.stage.querySelector('#caro-status');

      function idxRC(i) { return { r: Math.floor(i / N), c: i % N }; }
      function rcIdx(r, c) { return r * N + c; }
      function inside(r, c) { return r >= 0 && c >= 0 && r < N && c < N; }

      function winningCells(i, sym) {
        const { r, c } = idxRC(i);
        const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
        for (const d of dirs) {
          const cells = [i];
          for (const s of [1, -1]) {
            let rr = r + d[0] * s, cc = c + d[1] * s;
            while (inside(rr, cc) && board[rcIdx(rr, cc)] === sym) {
              cells.push(rcIdx(rr, cc));
              rr += d[0] * s; cc += d[1] * s;
            }
          }
          if (cells.length >= WIN) return cells;
        }
        return null;
      }

      function isDraw() { return board.every(v => v); }

      function aiPick() {
        const empty = board.map((v, i) => v ? -1 : i).filter(i => i >= 0);
        if (!empty.length) return -1;
        const difficulty = api.level;
        // 1. Thắng ngay
        for (const i of empty) { board[i] = 'O'; const w = winningCells(i, 'O'); board[i] = ''; if (w) return i; }
        // 2. Chặn đối thủ
        if (difficulty !== 'easy') {
          for (const i of empty) { board[i] = 'X'; const w = winningCells(i, 'X'); board[i] = ''; if (w) return i; }
        } else if (Math.random() < 0.55) {
          for (const i of empty) { board[i] = 'X'; const w = winningCells(i, 'X'); board[i] = ''; if (w) return i; }
        }
        if (difficulty === 'easy') return empty[Math.floor(Math.random() * empty.length)];

        // 3. Chấm điểm theo đường thẳng đi qua ô
        const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
        let best = -Infinity, picks = [];
        for (const i of empty) {
          const { r, c } = idxRC(i);
          let val = Math.random() * 2;
          if (Math.abs(r - 4) + Math.abs(c - 4) < 4) val += 1.5;
          for (const d of dirs) {
            for (const sym of ['O', 'X']) {
              let count = 0;
              for (const s of [1, -1]) {
                let rr = r + d[0] * s, cc = c + d[1] * s;
                while (inside(rr, cc) && board[rcIdx(rr, cc)] === sym && count < WIN) {
                  count++;
                  rr += d[0] * s; cc += d[1] * s;
                }
              }
              val += count * (sym === 'O' ? 2.2 : 1.7);
            }
          }
          if (val > best) { best = val; picks = [i]; }
          else if (val === best) picks.push(i);
        }
        return picks[Math.floor(Math.random() * picks.length)];
      }

      function paint() {
        const cells = grid.querySelectorAll('.caro-cell');
        cells.forEach((el, i) => {
          el.textContent = board[i];
          el.classList.toggle('last', i === lastIdx);
          el.classList.remove('win');
        });
        const win = lastIdx >= 0 ? winningCells(lastIdx, board[lastIdx]) : null;
        if (win) win.forEach(i => cells[i].classList.add('win'));
      }

      function place(i, sym) {
        board[i] = sym;
        lastIdx = i;
        paint();
      }

      function finish(result) {
        over = true;
        const cells = grid.querySelectorAll('.caro-cell');
        if (lastIdx >= 0) {
          const w = winningCells(lastIdx, board[lastIdx]);
          if (w) w.forEach(i => cells[i].classList.add('win'));
        }
        if (result === 'win') {
          status.textContent = '🎉 Bé thắng rồi! Tuyệt vời!';
          api.end(100);
        } else if (result === 'lose') {
          status.textContent = '🙂 Mario thắng lượt này. Thử lại nhé!';
          api.end(0);
        } else {
          status.textContent = '🤝 Hòa nhau! Giỏi lắm.';
          api.end(40);
        }
      }

      function afterPlayer(i) {
        if (winningCells(i, 'X')) return finish('win');
        if (isDraw()) return finish('draw');
        turn = 'O';
        status.textContent = 'Mario đang suy nghĩ… ⭕';
        api.after(api.level === 'hard' ? 420 : 300, () => {
          if (over) return;
          const pick = aiPick();
          if (pick < 0) return finish('draw');
          place(pick, 'O');
          if (winningCells(pick, 'O')) return finish('lose');
          if (isDraw()) return finish('draw');
          turn = 'X';
          status.textContent = 'Lượt của bạn ❌';
        });
      }

      api.listen(grid, 'click', e => {
        if (over || turn !== 'X') return;
        const cell = e.target.closest('.caro-cell');
        if (!cell) return;
        const i = Number(cell.dataset.i);
        if (board[i]) return;
        place(i, 'X');
        afterPlayer(i);
      });
    }
  };
})();

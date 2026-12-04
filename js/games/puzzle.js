/* Trò chơi xếp hình trượt số */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.puzzle = {
    start(api) {
      const n = api.level === 'hard' ? 4 : 3;
      const total = n * n;
      let board = Array.from({ length: total }, (_, i) => (i + 1) % total);
      let blank = total - 1;
      let moves = 0;
      let startedAt = Date.now();
      let done = false;

      function neighbors(i) {
        const x = i % n, y = Math.floor(i / n), out = [];
        if (x > 0) out.push(i - 1);
        if (x < n - 1) out.push(i + 1);
        if (y > 0) out.push(i - n);
        if (y < n - 1) out.push(i + n);
        return out;
      }
      function slide(i) {
        board[blank] = board[i];
        board[i] = 0;
        blank = i;
      }
      // Xáo bằng các nước đi hợp lệ để luôn giải được
      let prev = -1;
      for (let k = 0; k < n * n * 30; k++) {
        const opts = neighbors(blank).filter(x => x !== prev);
        const pick = opts[Math.floor(Math.random() * opts.length)];
        prev = blank;
        slide(pick);
      }
      if (isSolved()) { slide(neighbors(blank)[0]); }
      moves = 0;

      api.stage.innerHTML = '<div class="stage-inner" style="padding:12px;flex-direction:column">' +
        '<div class="puzzle-grid" id="puzzle-grid" style="grid-template-columns:repeat(' + n + ',1fr)"></div>' +
        '<div class="tiny muted" style="margin-top:10px;text-align:center">Chạm ô cạnh ô trống để trượt. Sắp xếp từ 1 đến ' + (total - 1) + '.</div></div>';
      const grid = api.stage.querySelector('#puzzle-grid');
      api.setScore(0);

      function isSolved() {
        return board.every((v, i) => v === (i + 1) % total);
      }

      function render() {
        grid.innerHTML = board.map((v, i) => v === 0
          ? '<button type="button" class="puzzle-tile blank" disabled aria-label="Ô trống"></button>'
          : '<button type="button" class="puzzle-tile" data-i="' + i + '">' + v + '</button>').join('');
        api.setExtra('Lượt: ' + moves);
      }

      api.listen(grid, 'click', e => {
        if (done) return;
        const tile = e.target.closest('.puzzle-tile[data-i]');
        if (!tile) return;
        const i = Number(tile.dataset.i);
        if (!neighbors(blank).includes(i)) return;
        slide(i);
        moves += 1;
        render();
        if (isSolved()) {
          done = true;
          const secs = Math.round((Date.now() - startedAt) / 1000);
          const base = n === 4 ? 500 : 300;
          const score = Math.max(20, base - moves * 4 - Math.floor(secs / 2));
          api.end(score);
        }
      });

      render();
    }
  };
})();

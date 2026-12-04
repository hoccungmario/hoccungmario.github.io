/* Trò chơi lật thẻ ghi nhớ */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.memory = {
    start(api) {
      const EMOJIS = ['🐶', '🐱', '🐰', '🦊', '🐼', '🐸', '🚀', '🍎'];
      const deck = HCM.util.shuffle(EMOJIS.concat(EMOJIS).map((e, i) => ({ e, key: i })));
      let first = -1;
      let lock = false;
      let moves = 0;
      let matched = 0;
      api.setScore(0);
      api.setExtra('Lượt lật: 0');
      api.stage.innerHTML = '<div class="stage-inner" style="padding:12px"><div class="memory-grid" id="memory-grid">' +
        deck.map((c, i) => '<button type="button" class="mem-card" data-i="' + i + '" aria-label="Thẻ ghi nhớ"><span class="memo-emoji" style="line-height:1">' + c.e + '</span></button>').join('') +
        '</div></div>';
      const grid = api.stage.querySelector('#memory-grid');
      const cards = Array.from(grid.querySelectorAll('.mem-card'));

      api.listen(grid, 'click', e => {
        const card = e.target.closest('.mem-card');
        if (!card || lock) return;
        const i = Number(card.dataset.i);
        if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
        card.classList.add('flipped');
        if (first < 0) { first = i; return; }
        // mở thẻ thứ hai
        lock = true;
        moves += 1;
        api.setExtra('Lượt lật: ' + moves);
        const a = first, b = i;
        const same = deck[a].e === deck[b].e;
        first = -1;
        if (same) {
          api.after(240, () => {
            cards[a].classList.add('matched');
            cards[b].classList.add('matched');
            cards[a].classList.remove('flipped');
            cards[b].classList.remove('flipped');
            matched += 1;
            lock = false;
            if (matched === EMOJIS.length) {
              const score = Math.max(20, 260 - moves * 6);
              api.after(300, () => api.end(score));
            }
          });
        } else {
          api.after(700, () => {
            cards[a].classList.remove('flipped');
            cards[b].classList.remove('flipped');
            lock = false;
          });
        }
      });
    }
  };
})();

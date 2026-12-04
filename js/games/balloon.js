/* Trò chơi nổ bóng bay */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  G.balloon = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { spawn: 1050, speed: 0.48, jitter: 0.22 },
        normal: { spawn: 560, speed: 1.6, jitter: 0.9 },
        hard: { spawn: 390, speed: 2.2, jitter: 0.9 }
      });
      api.stage.innerHTML = '<div id="balloon-layer" style="position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#dff1ff,#f7fbff)"></div>';
      const layer = api.stage.querySelector('#balloon-layer');
      const items = [];
      let left = 45;
      let height = Math.max(380, api.stage.clientHeight);
      api.setScore(0);
      api.setTime(left);
      api.setExtra('🎈 +1 • ⭐ +3 • ⚫ -2');

      api.every(1000, () => {
        left -= 1;
        api.setTime(left);
        if (left <= 0) api.end();
      });

      api.every(cfg.spawn, () => {
        const roll = Math.random();
        const kind = roll < 0.12 ? 'black' : roll < 0.3 ? 'gold' : 'normal';
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'balloon';
        el.dataset.kind = kind;
        el.style.cssText = 'position:absolute;left:' + HCM.util.randomInt(8, 92) + '%;top:0;border:0;background:none;padding:0;font-size:' +
          (kind === 'black' ? 38 : 42) + 'px;cursor:pointer;transform:translate(-50%,' + (height + 40) + 'px);line-height:1;will-change:transform;z-index:2';
        el.textContent = kind === 'black' ? '⚫' : kind === 'gold' ? '⭐' : (Math.random() < 0.5 ? '🎈' : '🎈');
        layer.appendChild(el);
        items.push({ el, y: height + 40, vy: (cfg.speed + Math.random() * cfg.jitter) * 3.2, x: el.style.left });
      });

      api.every(30, () => {
        height = Math.max(380, api.stage.clientHeight);
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.y -= it.vy;
          it.el.style.transform = 'translate(-50%,' + it.y + 'px)';
          if (it.y < -60) {
            it.el.remove();
            items.splice(i, 1);
          }
        }
      });

      api.listen(layer, 'click', e => {
        const el = e.target.closest('.balloon');
        if (!el) return;
        const kind = el.dataset.kind;
        api.addScore(kind === 'gold' ? 3 : kind === 'black' ? -2 : 1);
        const clone = el.cloneNode(true);
        clone.style.pointerEvents = 'none';
        clone.textContent = kind === 'gold' ? '✨' : '💥';
        clone.style.fontSize = '30px';
        setTimeout(() => clone.remove(), 260);
        el.replaceWith(clone);
        const idx = items.findIndex(x => x.el === el);
        if (idx >= 0) items.splice(idx, 1);
      });
    }
  };
})();

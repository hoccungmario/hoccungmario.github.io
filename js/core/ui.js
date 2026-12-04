/* Thành phần giao diện dùng chung */
(function () {
  'use strict';
  const HCM = window.HCM;

  const esc = HCM.util.escape;

  function money(n) {
    const v = Math.round(Number(n) || 0);
    return v.toLocaleString('vi-VN') + ' ₫';
  }
  function num(n) { return (Number(n) || 0).toLocaleString('vi-VN'); }
  function percent(n) { return Math.round(Number(n) || 0) + '%'; }
  function date(iso, withTime) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return '—';
    const p = x => String(x).padStart(2, '0');
    const s = p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
    return withTime ? s + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) : s;
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function truncate(s, n) {
    const t = String(s || '');
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }
  function stars(count, total) {
    const t = total || 3;
    let html = '<span class="stars" aria-label="' + count + ' trên ' + t + ' sao">';
    for (let i = 0; i < t; i++) html += '<span class="' + (i < count ? 'on' : 'off') + '">★</span>';
    return html + '</span>';
  }
  function starsForPercent(pct) {
    if (pct >= 90) return 3;
    if (pct >= 70) return 2;
    if (pct >= 50) return 1;
    return 0;
  }
  function progress(pct, cls) {
    const p = Math.max(0, Math.min(100, Math.round(pct || 0)));
    return '<div class="progress ' + (cls || '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>';
  }
  function badge(text, cls) { return '<span class="badge ' + (cls || 'badge-gray') + '">' + esc(text) + '</span>'; }
  function orderBadge(status) {
    const map = {
      PENDING: ['Chờ xác nhận', 'badge-gold'],
      PAID: ['Đã kích hoạt', 'badge-green'],
      CANCELLED: ['Đã hủy', 'badge-red']
    };
    const v = map[status] || [status, 'badge-gray'];
    return badge(v[0], v[1]);
  }
  function questionBadge(status) {
    const map = { approved: ['Đã duyệt', 'badge-green'], draft: ['Nháp', 'badge-gold'], rejected: ['Từ chối', 'badge-red'] };
    const v = map[status] || [status, 'badge-gray'];
    return badge(v[0], v[1]);
  }
  function roleBadge(role) {
    return role === 'ADMIN' ? badge('Quản trị', 'badge-purple') : badge('Phụ huynh', 'badge-blue');
  }
  function gradeInfo(grade) {
    return HCM.config.grades.find(g => g.grade === Number(grade)) || HCM.config.grades[0];
  }
  function subjectInfo(id) {
    return HCM.config.subjects.find(s => s.id === id) || HCM.config.subjects[0];
  }
  function avatar(profile, size) {
    const em = profile && profile.avatar ? profile.avatar : '🐰';
    const cls = size ? ' ' + size : '';
    return '<span class="avatar' + cls + '">' + esc(em) + '</span>';
  }
  function coin(n) { return '<span class="coin-chip">🪙 ' + num(n) + ' xu</span>'; }

  function lessonContent(blocks) {
    if (!Array.isArray(blocks) || !blocks.length) return '<p class="muted">Nội dung bài học đang được cập nhật.</p>';
    return blocks.map(b => {
      if (!b) return '';
      switch (b.type) {
        case 'example':
          return '<div class="lesson-block example"><span class="label">✨ ' + esc(b.title || 'Ví dụ') + '</span><p>' + nl2br(b.text || '') + '</p></div>';
        case 'tip':
          return '<div class="lesson-block tip"><strong>💡 Mách nhỏ:</strong> ' + nl2br(b.text || '') + '</div>';
        case 'list':
          return '<div class="lesson-block list"><ul>' + (b.items || []).map(i => '<li>' + nl2br(i) + '</li>').join('') + '</ul></div>';
        case 'passage':
          return '<div class="lesson-block"><div class="content-passage">' + nl2br(b.text || '') + '</div></div>';
        default:
          return '<div class="lesson-block text"><p>' + nl2br(b.text || '') + '</p></div>';
      }
    }).join('');
  }

  function emptyState(opts) {
    const o = opts || {};
    return '<div class="empty-state">' +
      '<div class="big">' + esc(o.emoji || '🍄') + '</div>' +
      '<h3>' + esc(o.title || 'Chưa có dữ liệu') + '</h3>' +
      '<p>' + esc(o.text || 'Nội dung sẽ xuất hiện tại đây.') + '</p>' +
      (o.action || '') + '</div>';
  }
  function errorState(text) {
    return '<div class="error-state"><div class="big">⚠️</div><h3>Có lỗi xảy ra</h3><p>' + esc(text || 'Không tải được dữ liệu. Vui lòng thử lại.') + '</p>' +
      '<div class="mt2"><a class="btn btn-ghost" href="' + location.hash + '">Thử lại</a> <a class="btn btn-ghost" href="#/">Về trang chủ</a></div></div>';
  }
  function pageLoading() {
    return '<div class="container page-loading">' +
      '<div class="sk sk-title"></div>' +
      '<div class="loading-grid">' +
      Array.from({ length: 3 }).map(() => '<div class="sk sk-card"></div>').join('') +
      '</div><div class="sk sk-card" style="height:80px"></div></div>';
  }

  /* ---------- toast ---------- */
  function toast(message, type) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const icons = { ok: '✅', err: '❌', info: '💡' };
    const el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.innerHTML = '<span>' + (icons[type] || icons.info) + '</span><span>' + esc(message) + '</span>';
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(12px)';
      el.style.transition = 'all .25s';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }
  function flash(message, type) {
    try { sessionStorage.setItem('hcm.flash', JSON.stringify({ message, type, at: Date.now() })); } catch (e) { /* ignore */ }
  }
  function consumeFlash() {
    try {
      const raw = sessionStorage.getItem('hcm.flash');
      if (!raw) return;
      sessionStorage.removeItem('hcm.flash');
      const obj = JSON.parse(raw);
      if (Date.now() - obj.at < 15000) toast(obj.message, obj.type);
    } catch (e) { /* ignore */ }
  }

  /* ---------- modal ---------- */
  let openCount = 0;
  function openModal(opts) {
    const o = opts || {};
    const root = document.getElementById('modal-root');
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML =
      '<div class="modal ' + (o.wide ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(o.title || 'Hộp thoại') + '">' +
      '<div class="modal-head"><div><h3>' + esc(o.title || '') + '</h3>' + (o.sub ? '<p class="sub">' + esc(o.sub) + '</p>' : '') + '</div>' +
      '<button class="modal-close" type="button" aria-label="Đóng">✕</button></div>' +
      '<div class="modal-body">' + (o.body || '') + '</div>' +
      (o.footer ? '<div class="modal-foot">' + o.footer + '</div>' : '') +
      '</div>';
    root.appendChild(wrap);
    openCount++;
    document.body.style.overflow = 'hidden';

    function close() {
      if (!wrap.parentNode) return;
      wrap.remove();
      openCount = Math.max(0, openCount - 1);
      if (!openCount) document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (typeof o.onClose === 'function') o.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.querySelector('.modal-close').addEventListener('click', close);
    if (!o.static) {
      wrap.addEventListener('mousedown', e => { if (e.target === wrap) close(); });
    }
    const modalEl = wrap.querySelector('.modal');
    if (typeof o.onMount === 'function') o.onMount(modalEl, close);
    setTimeout(() => {
      const target = modalEl.querySelector('input,select,textarea,button');
      if (target) target.focus({ preventScroll: true });
    }, 30);
    return { el: modalEl, close };
  }

  function confirmDialog(opts) {
    const o = opts || {};
    return new Promise(resolve => {
      let settled = false;
      const done = v => { if (!settled) { settled = true; resolve(v); } };
      const m = openModal({
        title: o.title || 'Xác nhận',
        body: '<p style="margin:0">' + esc(o.text || 'Bạn có chắc chắn muốn thực hiện thao tác này?') + '</p>',
        footer: '<button class="btn btn-ghost" data-x="no">' + esc(o.cancelText || 'Hủy') + '</button>' +
          '<button class="btn ' + (o.danger ? 'btn-brick' : 'btn-primary') + '" data-x="yes">' + esc(o.okText || 'Đồng ý') + '</button>',
        onMount(el, close) {
          el.querySelector('[data-x="no"]').addEventListener('click', () => { done(false); close(); });
          el.querySelector('[data-x="yes"]').addEventListener('click', () => { done(true); close(); });
        },
        onClose() { done(false); }
      });
      return m;
    });
  }

  /* ---------- form helpers ---------- */
  function fieldError(input, message) {
    if (!input) return;
    const field = input.closest('.field');
    if (!field) return;
    field.classList.toggle('has-error', !!message);
    const box = field.querySelector('.error-msg');
    if (box) box.textContent = message || '';
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
  function clearErrors(form) {
    if (!form) return;
    form.querySelectorAll('.field.has-error').forEach(f => f.classList.remove('has-error'));
    form.querySelectorAll('.error-msg').forEach(e => { e.textContent = ''; });
  }
  function setBusy(btn, busy, label) {
    if (!btn) return;
    if (busy) {
      btn.dataset.label = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="spin">⏳</span> ' + esc(label || 'Đang xử lý…');
    } else {
      btn.disabled = false;
      if (btn.dataset.label) btn.innerHTML = btn.dataset.label;
    }
  }
  function field(label, name, opts) {
    const o = opts || {};
    const id = 'f_' + name + '_' + Math.random().toString(36).slice(2, 6);
    const type = o.type || 'text';
    const required = o.required ? ' required' : '';
    let control;
    if (type === 'select') {
      control = '<select class="input" id="' + id + '" name="' + name + '"' + required + '>' + (o.options || '') + '</select>';
    } else if (type === 'textarea') {
      control = '<textarea class="input" id="' + id + '" name="' + name + '"' + (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') + required + '>' + esc(o.value || '') + '</textarea>';
    } else {
      control = '<input class="input" id="' + id + '" type="' + type + '" name="' + name + '"' +
        (o.value ? ' value="' + esc(o.value) + '"' : '') +
        (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') +
        (o.min != null ? ' min="' + o.min + '"' : '') +
        (o.max != null ? ' max="' + o.max + '"' : '') +
        (o.autocomplete ? ' autocomplete="' + esc(o.autocomplete) + '"' : '') +
        (o.inputmode ? ' inputmode="' + esc(o.inputmode) + '"' : '') +
        required + '>';
    }
    return '<div class="field">' +
      (o.labelHtml || '<label for="' + id + '">' + esc(o.label || label || name) + (o.required ? ' <span class="req">*</span>' : '') + '</label>') +
      control +
      (o.hint ? '<div class="hint">' + esc(o.hint) + '</div>' : '') +
      '<div class="error-msg" role="alert"></div></div>';
  }

  /* ---------- clipboard & download ---------- */
  async function copy(text) {
    const s = String(text);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(s);
      } else {
        const ta = document.createElement('textarea');
        ta.value = s;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      toast('Đã sao chép.', 'ok');
      return true;
    } catch (e) {
      toast('Không sao chép được, bạn hãy chọn và sao chép thủ công.', 'err');
      return false;
    }
  }
  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function delay(ms) { return new Promise(r => setTimeout(r, ms || 120)); }

  const TOPIC_ICON_GROUPS = [
    { icons: ['🔢', '💯', '🧮', '🔟'], file: 'icon-topic-numbers.png' },
    { icons: ['➕', '➖', '✖️', '➗', '⚖️'], file: 'icon-topic-operations.png' },
    { icons: ['🔺', '📏', '📐', '🕒'], file: 'icon-topic-geometry.png' },
    { icons: ['📖', '📚', '🔤', '🔊', '🗨️', '🗣️', '💬'], file: 'icon-topic-reading.png' },
    { icons: ['✏️', '✍️', '🎨'], file: 'icon-topic-writing.png' },
    { icons: ['🔗', '🧩', '🧠', '🍕', '🛒', '🏛️', '🧺'], file: 'icon-topic-discovery.png' }
  ];
  function topicIconFile(icon) {
    const group = TOPIC_ICON_GROUPS.find(g => g.icons.indexOf(icon) >= 0);
    return 'assets/img/' + (group ? group.file : 'icon-topic-reading.png');
  }
  function courseIconFile(courseId) {
    return 'assets/img/' + (courseId === 'g0' ? 'icon-grade-0.png' : courseId === 'g12' ? 'icon-grade-1.png' : 'icon-grade-3.png');
  }
  function gradeLabel(grade) { return gradeInfo(grade).name; }
  function gameIconFile(gameId) {
    return 'assets/img/icon-game-' + gameId + '.png';
  }

  HCM.ui = {
    esc, money, num, percent, date, nl2br, truncate, stars, starsForPercent, progress,
    badge, orderBadge, questionBadge, roleBadge, gradeInfo, subjectInfo, avatar, coin,
    lessonContent, emptyState, errorState, pageLoading,
    toast, flash, consumeFlash,
    openModal, confirm: confirmDialog,
    fieldError, clearErrors, setBusy, field,
    copy, download, delay, topicIconFile, courseIconFile, gradeLabel, gameIconFile
  };
})();

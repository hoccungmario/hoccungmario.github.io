/* Băm mật khẩu, kiểm tra dữ liệu đầu vào, chống dò mật khẩu */
(function () {
  'use strict';
  const HCM = window.HCM;
  const enc = new TextEncoder();

  function toHex(buf) {
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function fromHex(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  function randomHex(bytes) {
    const arr = new Uint8Array(bytes);
    crypto.getRandomValues(arr);
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function assertCrypto() {
    if (!window.crypto || !crypto.subtle) {
      throw new Error('Trình duyệt chưa hỗ trợ Web Crypto. Hãy mở website bằng HTTPS hoặc chạy qua máy chủ nội bộ.');
    }
  }

  async function hashPassword(password, saltHex) {
    assertCrypto();
    const { passwordIterations } = HCM.config;
    const salt = saltHex ? fromHex(saltHex) : fromHex(randomHex(16));
    const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: passwordIterations, hash: 'SHA-256' },
      keyMaterial,
      256
    );
    return {
      algo: 'PBKDF2-SHA256',
      iterations: passwordIterations,
      salt: saltHex || Array.from(salt).map(b => b.toString(16).padStart(2, '0')).join(''),
      hash: toHex(bits)
    };
  }

  async function verifyPassword(password, record) {
    if (!record || !record.salt || !record.hash) return false;
    const result = await hashPassword(password, record.salt);
    if (result.hash.length !== record.hash.length) return false;
    let diff = 0;
    for (let i = 0; i < result.hash.length; i++) diff |= result.hash.charCodeAt(i) ^ record.hash.charCodeAt(i);
    return diff === 0;
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^(0|\+84)(\d){9,10}$/;

  const validators = {
    email(v) {
      const s = String(v || '').trim().toLowerCase();
      if (!s) return 'Vui lòng nhập email.';
      if (!emailRe.test(s)) return 'Email chưa đúng định dạng.';
      if (s.length > 120) return 'Email quá dài.';
      return '';
    },
    phone(v) {
      const s = String(v || '').replace(/[\s.\-()]/g, '');
      if (!s) return 'Vui lòng nhập số điện thoại.';
      if (!phoneRe.test(s)) return 'Số điện thoại chưa đúng (ví dụ: 0912345678).';
      return '';
    },
    name(v) {
      const s = String(v || '').trim();
      if (s.length < 2) return 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
      if (s.length > 60) return 'Họ tên quá dài.';
      return '';
    },
    childName(v) {
      const s = String(v || '').trim();
      if (s.length < 1) return 'Vui lòng nhập tên của bé.';
      if (s.length > 30) return 'Tên bé quá dài.';
      return '';
    },
    password(v) {
      const s = String(v || '');
      if (s.length < 8) return 'Mật khẩu cần ít nhất 8 ký tự.';
      if (s.length > 72) return 'Mật khẩu quá dài.';
      if (!/[A-Za-z]/.test(s) || !/\d/.test(s)) return 'Mật khẩu cần có cả chữ và số.';
      return '';
    },
    otp(v) {
      if (!/^\d{6}$/.test(String(v || ''))) return 'Mã xác minh gồm 6 chữ số.';
      return '';
    }
  };

  function normalizeEmail(v) { return String(v || '').trim().toLowerCase(); }
  function normalizePhone(v) { return String(v || '').replace(/[\s.\-()]/g, ''); }
  function maskEmail(e) {
    const s = String(e || '');
    const i = s.indexOf('@');
    if (i < 1) return s;
    return s.slice(0, 2) + '***' + s.slice(i);
  }

  HCM.security = { hashPassword, verifyPassword, validators, normalizeEmail, normalizePhone, maskEmail, randomHex };
})();

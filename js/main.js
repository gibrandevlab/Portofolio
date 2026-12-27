    (function () {
      'use strict';

      var root = document.documentElement;
      var rand = Math.random;
      function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
      function randRange(a, b) { return a + rand() * (b - a); }

      /* ---------- localStorage aman ---------- */
      var storage = {
        get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
      };

      /* ---------- 1. Tema ---------- */
      function initTheme() {
        var btn = document.getElementById('theme-toggle');
        function sync() {
          if (btn) btn.setAttribute('aria-label', root.classList.contains('dark') ? 'Beralih ke mode terang' : 'Beralih ke mode gelap');
        }
        if (btn) {
          btn.addEventListener('click', function () {
            var dark = root.classList.toggle('dark');
            storage.set('theme', dark ? 'dark' : 'light');
            sync();
          });
        }
        try {
          window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
            if (!storage.get('theme')) { root.classList.toggle('dark', e.matches); sync(); }
          });
        } catch (e) {}
        sync();
      }

      /* ---------- 2. Menu mobile ---------- */
      function initMobileMenu() {
        var btn = document.getElementById('mobile-menu-btn');
        var sheet = document.getElementById('mobile-menu-sheet');
        var bars = document.getElementById('menu-icon-bars');
        var close = document.getElementById('menu-icon-close');
        if (!btn || !sheet) return;
        var open = false;

        function set(state) {
          open = state;
          btn.setAttribute('aria-expanded', String(state));
          btn.setAttribute('aria-label', state ? 'Tutup menu navigasi' : 'Buka menu navigasi');
          sheet.setAttribute('aria-hidden', String(!state));
          sheet.classList.toggle('opacity-0', !state);
          sheet.classList.toggle('pointer-events-none', !state);
          document.body.style.overflow = state ? 'hidden' : '';
          root.classList.toggle('menu-open', state);
          if (bars) bars.classList.toggle('hidden', state);
          if (close) close.classList.toggle('hidden', !state);
        }

        btn.addEventListener('click', function () { set(!open); });
        sheet.querySelectorAll('.mobile-nav-link').forEach(function (a) {
          a.addEventListener('click', function () { set(false); btn.focus(); });
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && open) { set(false); btn.focus(); }
        });
      }

      /* ---------- 3. Scroll spy ---------- */
      function initScrollSpy() {
        var links = document.querySelectorAll('.nav-link');
        var sections = document.querySelectorAll('section[id]');
        if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.id;
            links.forEach(function (l) {
              if (l.getAttribute('href') === '#' + id) l.setAttribute('aria-current', 'true');
              else l.removeAttribute('aria-current');
            });
          });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { io.observe(s); });
      }

      /* ---------- 4. Navbar saat scroll ---------- */
      function initNavbarScroll() {
        var nav = document.getElementById('site-navbar');
        if (!nav) return;
        function update() { nav.classList.toggle('hairline-b', window.scrollY > 8); }
        window.addEventListener('scroll', update, { passive: true });
        update();
      }

      /* ---------- 5. Salin email + toast ---------- */
      function initCopyAndToast() {
        var toast = document.getElementById('toast-msg');
        var timer = null;
        var EMAIL = 'afwangibran19@gmail.com';

        function show() {
          if (!toast) return;
          clearTimeout(timer);
          toast.classList.remove('opacity-0', 'translate-y-3');
          toast.classList.add('opacity-100', 'translate-y-0');
          timer = setTimeout(function () {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', 'translate-y-3');
          }, 2400);
        }
        function fallback() {
          try {
            var ta = document.createElement('textarea');
            ta.value = EMAIL; ta.style.position = 'fixed'; ta.style.top = '-9999px';
            document.body.appendChild(ta); ta.select();
            var ok = document.execCommand('copy');
            document.body.removeChild(ta);
            if (ok) show();
          } catch (e) {}
        }
        function copy() {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(EMAIL).then(show).catch(fallback);
          } else { fallback(); }
        }
        ['hero-copy-btn', 'contact-copy-btn'].forEach(function (id) {
          var b = document.getElementById(id);
          if (b) b.addEventListener('click', copy);
        });
      }

      /* ---------- 6. Kursor multiplayer organik ala Figma ----------
         5 Archetype render berbeda per tipe elemen + lintasan melengkung,
         jeda mikro (hesitation), pergantian ikon kursor, dan post-action drift. */
      function initMultiplayer() {
        if (!root.classList.contains('mp-on')) return;
        if (!('IntersectionObserver' in window) || !Element.prototype.animate) {
          root.classList.remove('mp-on');
          return;
        }

        var EASE_OUT = 'cubic-bezier(.22,.8,.3,1)';
        var EASE_IO  = 'cubic-bezier(.65,0,.35,1)';
        var EASE_SPRING = 'cubic-bezier(.34,1.38,.64,1)';

        var TONES = ['blue', 'green', 'orange', 'purple', 'coral', 'teal', 'yellow', 'pink'];

        /* Kamus ikon kursor Figma sesuai aksi */
        var ICONS = {
          pointer: '<svg viewBox="0 0 16 22" aria-hidden="true"><path d="M1.2 1.2v15.2l3.6-3.4 2.6 6.2 2.3-1-2.6-6.1h5z" fill="currentColor" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>',
          crosshair: '<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M8 2h2v6h6v2h-6v6H8v-6H2V8h6V2z" fill="currentColor" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>',
          ibeam: '<svg viewBox="0 0 16 22" aria-hidden="true"><path d="M4 2h8v2.2H9.2v13.6H12V20H4v-2.2h2.8V4.2H4V2z" fill="currentColor" stroke="#fff" stroke-width="1.1" stroke-linejoin="round"/></svg>',
          grab: '<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M6.5 9V4.5a1.3 1.3 0 0 1 2.6 0V8h.4V3.8a1.3 1.3 0 0 1 2.6 0V8h.4V4.8a1.3 1.3 0 0 1 2.6 0v6.7c0 3.3-2.2 5.5-5.3 5.5-2.4 0-4.1-1.2-5.2-3.4l-1.5-3a1.3 1.3 0 0 1 2.2-1.3L6.5 11V9z" fill="currentColor" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>'
        };

        var usedAgentIds = new Set();
        function getUniqueAgentName() {
          var id;
          do {
            id = Math.floor(10000 + rand() * 90000);
          } while (usedAgentIds.has(id));
          usedAgentIds.add(id);
          return 'Agent#' + id;
        }

        var MESSAGES = [
          'Merapikan layout', 'Menyambung endpoint', 'Memeriksa skema database',
          'Menyusun alur sistem', 'Mengecek edge case', 'Menyiapkan deploy',
          'Menulis spesifikasi', 'Validasi silang data', 'Optimasi performa query',
          'Mengecek responsivitas', 'Pemeriksaan hak akses RBAC', 'Validasi constraint relasi',
          'Review struktur controller', 'Pengecekan formula SPK', 'Sinkronisasi migrasi DB',
          'Pengujian zero-discrepancy', 'Audit data lapangan', 'Menata hierarki tipografi',
          'Refactoring kode legacy', 'Pemeriksaan token desain', 'Pengujian multi-device',
          'Validasi integritas foreign key', 'Penataan relasi ERD', 'Pemeriksaan status transaksi',
          'Dokumentasi API contract', 'Audit rekonsiliasi data', 'Mengecek konsistensi warna'
        ];

        /* Profil ritme kepribadian agar tiap agen bergerak dalam tempo berbeda */
        var PROFILES = [
          { name: 'snappy',     flyScale: 0.78, hesitate: [45, 95],   chatChance: 0.25 },
          { name: 'balanced',   flyScale: 1.00, hesitate: [80, 145],  chatChance: 0.45 },
          { name: 'deliberate', flyScale: 1.25, hesitate: [120, 200], chatChance: 0.65 }
        ];

        var layer = document.getElementById('mp-layer');
        var states = new Map();

        function docRect(el) {
          var r = el.getBoundingClientRect();
          return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
        }
        function docWidth() { return root.clientWidth; }

        function startPointNear(tx, ty) {
          var angle = randRange(0, Math.PI * 2);
          var dist = randRange(75, 175);
          var x = clamp(tx + Math.cos(angle) * dist, 8, docWidth() - 80);
          var y = Math.max(8, ty + Math.sin(angle) * dist - 20);
          return { x: x, y: y };
        }

        function getTone(el) {
          return el.getAttribute('data-tone') || (el.closest('[data-tone]') && el.closest('[data-tone]').getAttribute('data-tone')) || null;
        }

        /* Deteksi tipe elemen untuk memilih 1 dari 5 gaya render */
        function detectArchetype(el) {
          if (el.querySelector('.mock') || el.querySelector('.pill') || el.querySelector('.btn-primary')) {
            return 'box4'; // 4-Corner Bounding Box Drag
          }
          if (el.matches('h1, h2, h3, h4') || el.classList.contains('headline')) {
            return 'textSweep'; // I-Beam Text Sweep + Highlight Drag
          }
          if (el.classList.contains('frame-label') || el.classList.contains('inline-flex')) {
            return 'stamp'; // Grab & Drop Component Stamp + Ripple
          }
          if (el.matches('li') || el.classList.contains('tl-date') || el.closest('.tl-item')) {
            return 'nodeTap'; // Timeline Node Tap + Horizontal Wipe
          }
          return 'nudge'; // Block Reveal + Smart Alignment Micro-Nudge
        }

        function makeCursor(p) {
          var c = document.createElement('div');
          c.className = 'mp-cursor';
          c.setAttribute('data-tone', p.tone);
          c.innerHTML = '<span class="mp-ico">' + ICONS.pointer + '</span><div class="mp-label"><span class="mp-name"></span><span class="mp-msg"></span></div>';
          c.querySelector('.mp-name').textContent = p.name;
          layer.appendChild(c);
          return c;
        }

        function setTool(c, tool) {
          var ico = c.querySelector('.mp-ico');
          if (ico && ICONS[tool]) ico.innerHTML = ICONS[tool];
        }

        function makeFrame(p, r) {
          var f = document.createElement('div');
          f.className = 'mp-frame' + (r.w < 120 || r.h < 34 ? ' no-handles' : '');
          f.setAttribute('data-tone', p.tone);
          f.style.left = r.x + 'px'; f.style.top = r.y + 'px';
          f.style.width = '0px'; f.style.height = '0px';
          f.innerHTML = '<i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i><span class="mp-size"></span>';
          f.querySelector('.mp-size').textContent = Math.round(r.w) + ' × ' + Math.round(r.h);
          layer.appendChild(f);
          return f;
        }

        function spawnRipple(tone, x, y) {
          var rp = document.createElement('div');
          rp.className = 'mp-ripple';
          rp.setAttribute('data-tone', tone);
          rp.style.left = x + 'px';
          rp.style.top = y + 'px';
          layer.appendChild(rp);
          var a = rp.animate(
            [
              { transform: 'translate(-50%, -50%) scale(0.35)', opacity: 0.95 },
              { transform: 'translate(-50%, -50%) scale(2.1)', opacity: 0 }
            ],
            { duration: 420, easing: EASE_OUT, fill: 'forwards' }
          );
          a.onfinish = function () { a.cancel(); rp.remove(); };
        }

        function spawnGuide(x, y, h) {
          var g = document.createElement('div');
          g.className = 'mp-guide';
          g.style.left = x + 'px';
          g.style.top = (y - 12) + 'px';
          g.style.height = (h + 24) + 'px';
          layer.appendChild(g);
          var a = g.animate(
            [
              { opacity: 0 },
              { opacity: 0.9, offset: 0.2 },
              { opacity: 0.9, offset: 0.75 },
              { opacity: 0 }
            ],
            { duration: 560, easing: 'ease', fill: 'forwards' }
          );
          a.onfinish = function () { a.cancel(); g.remove(); };
        }

        function place(c, x, y) {
          c.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        }

        /* Gerakan melengkung organik (Curved Bézier Flight) via WAAPI */
        function flyCurved(c, fromX, fromY, toX, toY, ms, arcAmp) {
          var dx = toX - fromX;
          var dy = toY - fromY;
          var dist = Math.hypot(dx, dy) || 1;
          var nx = -dy / dist;
          var ny = dx / dist;
          var bend = (arcAmp !== undefined ? arcAmp : randRange(24, 68)) * (rand() < 0.5 ? 1 : -1);
          var midX = fromX + dx * 0.48 + nx * bend;
          var midY = fromY + dy * 0.48 + ny * bend;

          var anim = c.animate(
            [
              { transform: 'translate3d(' + fromX + 'px,' + fromY + 'px,0)' },
              { transform: 'translate3d(' + midX + 'px,' + midY + 'px,0)', offset: 0.48 },
              { transform: 'translate3d(' + toX + 'px,' + toY + 'px,0)' }
            ],
            { duration: ms, easing: EASE_OUT, fill: 'forwards' }
          );
          anim.onfinish = function () {
            place(c, toX, toY);
            anim.cancel();
          };
          return anim;
        }

        function chat(cu) {
          var msg = cu.c.querySelector('.mp-msg');
          if (!msg) return;
          msg.textContent = cu.p.msg;
          cu.c.classList.add('has-msg');
          clearTimeout(cu.msgT);
          cu.msgT = setTimeout(function () { cu.c.classList.remove('has-msg'); }, 2200);
        }

        function finishAndDrift(el, st, cu, endX, endY, extraCleanup) {
          el.classList.add('is-built');
          el.style.clipPath = '';
          el.style.transform = '';
          el.style.opacity = '';
          if (extraCleanup) extraCleanup();

          st.built = true;
          st.state = 'idle';
          setTool(cu.c, 'pointer');

          if (rand() < st.profile.chatChance) {
            setTimeout(function () { if (st.cursor === cu) chat(cu); }, 180);
          }

          /* Kursor tidak diam kaku: meluncur santai menjauh sebelum memudar */
          var driftX = clamp(endX + randRange(-38, 48), 8, docWidth() - 80);
          var driftY = Math.max(8, endY + randRange(12, 42));
          flyCurved(cu.c, endX, endY, driftX, driftY, 750, 14);

          setTimeout(function () {
            if (st.cursor === cu) release(st);
          }, 1450);
        }

        function release(st) {
          var cu = st.cursor;
          if (!cu) return;
          clearTimeout(cu.msgT);
          cu.c.classList.remove('is-on');
          if (cu.f) cu.f.remove();
          setTimeout(function () { cu.c.remove(); }, 350);
          st.cursor = null;
        }

        /* =========================================================
           ARCHETYPE 1: 4-CORNER BOUNDING BOX DRAG
           ========================================================= */
        function runBox4(el, st, r, cu, flyMs, hesMs) {
          var corners = ['tl', 'tr', 'bl', 'br'];
          var anchor = corners[Math.floor(rand() * corners.length)];
          var sx = (anchor === 'tl' || anchor === 'bl') ? r.x : r.x + r.w;
          var sy = (anchor === 'tl' || anchor === 'tr') ? r.y : r.y + r.h;
          var ex = (anchor === 'tl' || anchor === 'bl') ? r.x + r.w : r.x;
          var ey = (anchor === 'tl' || anchor === 'tr') ? r.y + r.h : r.y;

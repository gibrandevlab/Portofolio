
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


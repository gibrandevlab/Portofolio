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

          var clipStart =
            anchor === 'tl' ? 'inset(0 100% 100% 0)' :
            anchor === 'tr' ? 'inset(0 0 100% 100%)' :
            anchor === 'bl' ? 'inset(100% 100% 0 0)' :
                              'inset(100% 0 0 100%)';

          var dur = clamp(500 + (r.w + r.h) * 0.22, 540, 1020);
          var f = makeFrame(st.person, r);
          cu.f = f;

          var start = startPointNear(sx, sy);
          place(cu.c, start.x, start.y);
          cu.c.classList.add('is-on');
          flyCurved(cu.c, start.x, start.y, sx, sy, flyMs);

          setTimeout(function () {
            setTool(cu.c, 'crosshair');
            f.classList.add('is-on');

            var fa = f.animate(
              [
                { left: sx + 'px', top: sy + 'px', width: '0px', height: '0px' },
                { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }
              ],
              { duration: dur, easing: EASE_IO, fill: 'forwards' }
            );
            fa.onfinish = function () {
              f.style.left = r.x + 'px'; f.style.top = r.y + 'px';
              f.style.width = r.w + 'px'; f.style.height = r.h + 'px';
              fa.cancel();
              f.classList.add('is-built');
            };

            flyCurved(cu.c, sx, sy, ex, ey, dur, 12);

            var ea = el.animate(
              [
                { clipPath: clipStart, opacity: 1 },
                { clipPath: 'inset(0 0% 0% 0)', opacity: 1 }
              ],
              { duration: dur, easing: EASE_IO, fill: 'forwards' }
            );
            ea.onfinish = function () {
              ea.cancel();
              setTimeout(function () {
                f.classList.remove('is-on');
                setTimeout(function () { f.remove(); }, 350);
              }, 700);
              finishAndDrift(el, st, cu, ex, ey);
            };
          }, flyMs + hesMs);
        }

        /* =========================================================
           ARCHETYPE 2: I-BEAM TEXT SWEEP + HIGHLIGHT (.hl) DRAG
           ========================================================= */
        function runTextSweep(el, st, r, cu, flyMs, hesMs) {
          var sx = r.x;
          var sy = r.y + Math.min(r.h * 0.45, 28);
          var ex = r.x + r.w;
          var ey = r.y + r.h * 0.65;
          var dur = clamp(420 + r.w * 0.45, 450, 820);

          var hl = el.querySelector('.hl');
          var hlSingleLine = false;
          if (hl) {
            hlSingleLine = hl.getClientRects().length === 1;
            hl.style.opacity = '0';
          }

          var start = startPointNear(sx, sy);
          place(cu.c, start.x, start.y);
          cu.c.classList.add('is-on');
          flyCurved(cu.c, start.x, start.y, sx, sy, flyMs);

          setTimeout(function () {
            setTool(cu.c, 'ibeam');

            /* Sapuan kursor teks (2 lintasan jika judul membungkus > 1 baris) */
            var isMulti = r.h > 75;
            var cursorFrames = isMulti ? [
              { transform: 'translate3d(' + sx + 'px,' + (r.y + r.h * 0.25) + 'px,0)' },
              { transform: 'translate3d(' + (r.x + r.w * 0.92) + 'px,' + (r.y + r.h * 0.25) + 'px,0)', offset: 0.46 },
              { transform: 'translate3d(' + (r.x + r.w * 0.1) + 'px,' + (r.y + r.h * 0.72) + 'px,0)', offset: 0.54 },
              { transform: 'translate3d(' + ex + 'px,' + (r.y + r.h * 0.72) + 'px,0)' }
            ] : [
              { transform: 'translate3d(' + sx + 'px,' + sy + 'px,0)' },
              { transform: 'translate3d(' + ex + 'px,' + sy + 'px,0)' }
            ];

            var ca = cu.c.animate(cursorFrames, { duration: dur, easing: EASE_IO, fill: 'forwards' });
            ca.onfinish = function () {
              place(cu.c, ex, isMulti ? (r.y + r.h * 0.72) : sy);
              ca.cancel();
            };

            var ea = el.animate(
              [
                { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
                { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
              ],
              { duration: dur, easing: EASE_IO, fill: 'forwards' }
            );

            ea.onfinish = function () {
              ea.cancel();

              /* Jika ada kata ber-highlight (.hl), kursor balik menarik blok seleksi warna */
              if (hl) {
                var hr = docRect(hl);
                var hStartX = hr.x;
                var hEndX = hr.x + hr.w;
                var hY = hr.y + hr.h * 0.5;
                var curEndY = isMulti ? (r.y + r.h * 0.72) : sy;

                flyCurved(cu.c, ex, curEndY, hStartX, hY, 220, 18);
                setTimeout(function () {
                  if (hlSingleLine) hl.style.display = 'inline-block';
                  hl.style.opacity = '1';
                  flyCurved(cu.c, hStartX, hY, hEndX, hY, 260, 4);
                  var ha = hl.animate(
                    hlSingleLine
                      ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }]
                      : [{ opacity: 0 }, { opacity: 1 }],
                    { duration: 260, easing: EASE_OUT, fill: 'forwards' }
                  );
                  ha.onfinish = function () {
                    ha.cancel();
                    finishAndDrift(el, st, cu, hEndX, hY, function () {
                      hl.style.display = '';
                      hl.style.opacity = '';
                      hl.style.clipPath = '';
                    });
                  };
                }, 230);
              } else {
                finishAndDrift(el, st, cu, ex, isMulti ? (r.y + r.h * 0.72) : sy);
              }
            };
          }, flyMs + hesMs);
        }

        /* =========================================================
           ARCHETYPE 3: COMPONENT STAMP & CLICK RIPPLE
           ========================================================= */
        function runStamp(el, st, r, cu, flyMs, hesMs) {
          var offsetX = randRange(-26, 26);
          var offsetY = randRange(-28, -14);
          var tilt = randRange(-2.5, 2.5);
          var dropX = r.x + Math.min(r.w * 0.35, 64);
          var dropY = r.y + r.h * 0.5;

          var start = startPointNear(dropX + offsetX, dropY + offsetY);
          place(cu.c, start.x, start.y);
          cu.c.classList.add('is-on');
          flyCurved(cu.c, start.x, start.y, dropX + offsetX, dropY + offsetY, flyMs);

          setTimeout(function () {
            setTool(cu.c, 'grab');
            var dropDur = 360;

            flyCurved(cu.c, dropX + offsetX, dropY + offsetY, dropX, dropY, dropDur, 8);

            var ea = el.animate(
              [
                {
                  opacity: 0,
                  transform: 'translate3d(' + offsetX + 'px,' + offsetY + 'px,0) scale(0.92) rotate(' + tilt + 'deg)'
                },
                {
                  opacity: 1,
                  transform: 'translate3d(0px,0px,0) scale(1) rotate(0deg)'
                }
              ],
              { duration: dropDur, easing: EASE_SPRING, fill: 'forwards' }
            );

            ea.onfinish = function () {
              ea.cancel();
              spawnRipple(st.person.tone, dropX, dropY);
              finishAndDrift(el, st, cu, dropX, dropY);
            };
          }, flyMs + hesMs);
        }

        /* =========================================================
           ARCHETYPE 4: TIMELINE NODE TAP + HORIZONTAL WIPE
           ========================================================= */
        function runNodeTap(el, st, r, cu, flyMs, hesMs) {
          var tlItem = el.closest('.tl-item');
          var nodeEl = tlItem ? tlItem.querySelector('.node') : null;
          var nr = nodeEl ? docRect(nodeEl) : null;

          var tapX = nr ? (nr.x + nr.w * 0.5) : (r.x - 10);
          var tapY = nr ? (nr.y + nr.h * 0.5) : (r.y + 10);
          var endX = r.x + Math.min(r.w * 0.75, 220);
          var endY = r.y + Math.min(r.h * 0.5, 16);
          var dur = clamp(380 + r.w * 0.3, 400, 720);

          var start = startPointNear(tapX, tapY);
          place(cu.c, start.x, start.y);
          cu.c.classList.add('is-on');
          flyCurved(cu.c, start.x, start.y, tapX, tapY, flyMs);

          setTimeout(function () {
            spawnRipple(st.person.tone, tapX, tapY);
            if (nodeEl) {
              nodeEl.animate(
                [
                  { transform: 'scale(1)' },
                  { transform: 'scale(1.65)', offset: 0.45 },
                  { transform: 'scale(1)' }
                ],
                { duration: 360, easing: EASE_OUT }
              );
            }

            flyCurved(cu.c, tapX, tapY, endX, endY, dur, 14);
            var ea = el.animate(
              [
                { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
                { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
              ],
              { duration: dur, easing: EASE_IO, fill: 'forwards' }
            );
            ea.onfinish = function () {
              ea.cancel();
              finishAndDrift(el, st, cu, endX, endY);
            };
          }, flyMs + hesMs);
        }

        /* =========================================================
           ARCHETYPE 5: BLOCK REVEAL + SMART ALIGNMENT MICRO-NUDGE
           ========================================================= */
        function runNudge(el, st, r, cu, flyMs, hesMs) {
          var sx = r.x + 12;
          var sy = r.y + 14;
          var nudgeShift = rand() < 0.5 ? 6 : -6;
          var dur = clamp(420 + r.h * 1.1, 440, 760);

          var start = startPointNear(sx, sy);
          place(cu.c, start.x, start.y);
          cu.c.classList.add('is-on');
          flyCurved(cu.c, start.x, start.y, sx, sy, flyMs);

          setTimeout(function () {
            var ea = el.animate(
              [
                { clipPath: 'inset(0 0 100% 0)', opacity: 1, transform: 'translate3d(' + nudgeShift + 'px,0,0)' },
                { clipPath: 'inset(0 0 0% 0)', opacity: 1, transform: 'translate3d(' + nudgeShift + 'px,0,0)', offset: 0.72 },
                { clipPath: 'inset(0 0 0% 0)', opacity: 1, transform: 'translate3d(0px,0,0)' }
              ],
              { duration: dur, easing: EASE_OUT, fill: 'forwards' }
            );

            setTimeout(function () {
              spawnGuide(r.x, r.y, r.h);
              flyCurved(cu.c, sx, sy, sx - nudgeShift, sy + 4, 180, 3);
            }, dur * 0.65);

            ea.onfinish = function () {
              ea.cancel();
              finishAndDrift(el, st, cu, sx - nudgeShift, sy + 4);
            };
          }, flyMs + hesMs);
        }

        /* --- Dispatcher utama --- */
        function build(el, st, delay) {
          var r = docRect(el);
          if (r.w === 0 && r.h === 0) {
            el.classList.add('is-built');
            st.built = true;
            return;
          }

          st.state = 'building';
          var p = st.person;
          var prof = st.profile;
          var flyMs = Math.round(randRange(380, 520) * prof.flyScale);
          var hesMs = Math.round(randRange(prof.hesitate[0], prof.hesitate[1]));

          setTimeout(function () {
            var c = makeCursor(p);
            var cu = { c: c, p: p, f: null, msgT: null };
            st.cursor = cu;

            if (st.archetype === 'box4') runBox4(el, st, r, cu, flyMs, hesMs);
            else if (st.archetype === 'textSweep') runTextSweep(el, st, r, cu, flyMs, hesMs);
            else if (st.archetype === 'stamp') runStamp(el, st, r, cu, flyMs, hesMs);
            else if (st.archetype === 'nodeTap') runNodeTap(el, st, r, cu, flyMs, hesMs);
            else runNudge(el, st, r, cu, flyMs, hesMs);
          }, delay);
        }

        /* --- Inisialisasi state & kepribadian tiap elemen --- */
        var revealList = document.querySelectorAll('.reveal');
        revealList.forEach(function (el, idx) {
          var tone = getTone(el) || TONES[idx % TONES.length];
          var person = {
            name: getUniqueAgentName(),
            tone: tone,
            msg: MESSAGES[idx % MESSAGES.length]
          };
          states.set(el, {
            built: false,
            state: 'idle',
            visible: false,
            cursor: null,
            person: person,
            archetype: detectArchetype(el),
            profile: PROFILES[idx % PROFILES.length]
          });
        });

        var io = new IntersectionObserver(function (entries) {
          var order = 0;
          entries.forEach(function (entry) {
            var el = entry.target;
            var st = states.get(el);
            if (!st) return;
            if (entry.isIntersecting) {
              st.visible = true;
              if (!st.built && st.state !== 'building') {
                var organicJitter = randRange(0, 110);
                var delay = Math.min(order++ * 85 + organicJitter, 880);
                build(el, st, delay);
              }
            } else {
              st.visible = false;
              if (st.state !== 'building' && st.cursor) {
                release(st);
              }
            }
          });
        }, { rootMargin: '0px 0px -8% 0px' });

        states.forEach(function (_, el) { io.observe(el); });

        document.addEventListener('visibilitychange', function () {
          layer.style.visibility = document.hidden ? 'hidden' : '';
        });
      }

      /* ---------- Init ---------- */
      function init() {
        initTheme();
        initMobileMenu();
        initScrollSpy();
        initNavbarScroll();
        initCopyAndToast();

        try {
          initMultiplayer();
        } catch (err) {
          root.classList.remove('mp-on');
          if (window.console) console.warn('Kursor multiplayer dinonaktifkan:', err);
        }

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }

      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
      else init();

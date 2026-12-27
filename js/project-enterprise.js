window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};
window.PORTFOLIO_PROJECTS.enterprise = `
          <article class="tile p-5 sm:p-8 md:p-12" data-tone="orange" data-role="database">
            <div class="reveal mb-6 sm:mb-8" data-role="database">
              <div class="mock">
                <!-- Browser Topbar -->
                <div class="mock-bar gap-2">
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                  </div>
                  <span class="mono text-[10px] sm:text-[11px] truncate text-center" style="color:var(--muted)">enterprise-portal.local · microservices &amp; monorepo</span>
                  <div class="w-6 sm:w-10 shrink-0"></div>
                </div>

                <!-- Dual-System Architecture Mockup -->
                <div class="p-3.5 sm:p-5 md:p-6 text-xs space-y-3.5 sm:space-y-4" style="background:var(--bg)">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">

                    <!-- Sistem 1: ERP-MR & Unified Approval -->
                    <div class="p-3.5 sm:p-4 rounded-xl hairline-all flex flex-col justify-between gap-3" style="background:var(--card)">
                      <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 hairline-b">
                          <span class="inline-flex items-center gap-1.5 font-semibold text-xs">
                            <i data-lucide="shield-check" class="w-3.5 h-3.5 shrink-0" style="color:var(--t-ink)"></i>
                            <span>01 · ERP-MR &amp; Approval</span>
                          </span>
                          <span class="mono text-[9.5px] px-2 py-0.5 rounded-full font-medium shrink-0" style="background:var(--t-soft);color:var(--t-ink)">ISO MOC &amp; CAR</span>
                        </div>
                        <ul class="space-y-1.5 text-[11px]" style="color:var(--muted)">
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--t-ink)"></i>
                            <span>Routing approval berjenjang otomatis berbasis hierarki NIP &amp; jabatan HRIS</span>
                          </li>
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--t-ink)"></i>
                            <span>Master pohon klausul relasional (Change Type &amp; Reff Section)</span>
                          </li>
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--t-ink)"></i>
                            <span>State lock permanen pasca-approval &amp; cetak PDF Jasper + Dynamic QR</span>
                          </li>
                        </ul>
                      </div>
                      <div class="pt-2 hairline-t mono text-[10px] flex items-center justify-between" style="color:var(--muted)">
                        <span>3 Microservices</span>
                        <span style="color:var(--t-ink)">ACID Transaction</span>
                      </div>
                    </div>

                    <!-- Sistem 2: IT Helpdesk & Preventive Maintenance -->
                    <div class="p-3.5 sm:p-4 rounded-xl hairline-all flex flex-col justify-between gap-3" style="background:var(--card)">
                      <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 hairline-b">
                          <span class="inline-flex items-center gap-1.5 font-semibold text-xs">
                            <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 shrink-0" style="color:var(--blue-ink)"></i>
                            <span>02 · Helpdesk &amp; Maintenance</span>
                          </span>
                          <span class="mono text-[9.5px] px-2 py-0.5 rounded-full font-medium shrink-0" style="background:var(--blue-soft);color:var(--blue-ink)">Monorepo</span>
                        </div>
                        <ul class="space-y-1.5 text-[11px]" style="color:var(--muted)">
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--blue-ink)"></i>
                            <span>Auto-scheduler Preventive Maintenance (<span class="mono">node-cron</span>) dengan snapshot checklist</span>
                          </li>
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--blue-ink)"></i>
                            <span>Modul rating SLA teknisi (1–5 bintang) &amp; chat tiket dengan upload media</span>
                          </li>
                          <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 shrink-0 mt-0.5" style="color:var(--blue-ink)"></i>
                            <span>Shared UI components &amp; pembersihan memory leak RxJS</span>
                          </li>
                        </ul>
                      </div>
                      <div class="pt-2 hairline-t mono text-[10px] flex items-center justify-between" style="color:var(--muted)">
                        <span>30+ Sequelize Models</span>
                        <span style="color:var(--blue-ink)">Automated ERD</span>
                      </div>
                    </div>

                  </div>

                  <!-- Database Migration Footer Strip -->
                  <div class="p-3 rounded-xl hairline-all mono text-[10px] sm:text-[11px] flex flex-wrap items-center justify-between gap-2" style="background:var(--card)">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded font-semibold" style="background:var(--surface)">MySQL Legacy</span>
                      <span class="font-semibold" style="color:var(--t-ink)">→</span>
                      <span class="px-2 py-0.5 rounded font-semibold" style="background:var(--t-soft);color:var(--t-ink)">MS SQL Server</span>
                    </div>
                    <span style="color:var(--muted)">Normalisasi skema, dialect converter, &amp; migrasi tanpa downtime</span>
                  </div>
                </div>
              </div>
              <p class="mono text-[11px] mt-2.5 text-right" style="color:var(--muted)">Ilustrasi arsitektur sistem</p>
            </div>

            <div class="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs mono mb-3" style="background:var(--card);border:1px solid color-mix(in srgb, var(--t) 35%, transparent);color:var(--t-ink)" data-role="database">Studi kasus enterprise · 2 sistem internal</div>

            <h3 class="reveal text-xl sm:text-2xl font-semibold tracking-tight mb-3" data-role="database">Enterprise Audit (MOC &amp; CAR) &amp; IT Helpdesk System</h3>

            <p class="reveal text-sm sm:text-base leading-relaxed mb-6" style="color:var(--muted)" data-role="database">Mengembangkan dan memodernisasi dua sistem operasional internal perusahaan berbasis Ionic Angular, Node.js (Express), dan Microsoft SQL Server. Pada ekosistem ERP-MR, saya membangun modul ISO Management of Change (MOC) end-to-end dengan routing approval berjenjang otomatis, penguncian status permanen pasca-approval, serta cetak PDF Jasper ber-QR Code dinamis. Secara paralel, saya merestrukturisasi aplikasi IT Helpdesk menjadi monorepo, memigrasikan database dari MySQL ke MS SQL Server dengan 30+ model Sequelize, dan membangun penjadwalan Preventive Maintenance otomatis berbasis checklist snapshot.</p>

            <div class="reveal flex flex-wrap items-center gap-2 mb-6" data-role="database">
              <span class="pill">Ionic Angular</span>
              <span class="pill">Node.js</span>
              <span class="pill">Express</span>
              <span class="pill">Sequelize ORM</span>
              <span class="pill">MS SQL Server</span>
              <span class="pill">Prisma</span>
              <span class="pill">node-cron</span>
              <span class="pill">Jasper PDF</span>
            </div>

            <div class="reveal" data-role="database">
              <p class="text-sm mono inline-flex items-center gap-2" style="color:var(--muted)"><i data-lucide="lock" class="w-4 h-4"></i>Repositori privat</p>
            </div>
          </article>

`;

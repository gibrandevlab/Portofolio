window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};
window.PORTFOLIO_PROJECTS.citeseek = `
          <!-- CiteSeek -->
          <article class="tile p-5 sm:p-8 md:p-12" data-tone="blue" data-role="fullstack">
            <div class="reveal mb-6 sm:mb-8" data-role="fullstack">
              <div class="mock relative">
                <div class="mock-bar gap-2">
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                  </div>
                  <span class="mono text-[10px] sm:text-[11px] truncate text-center" style="color:var(--muted)">citeseek.vercel.app</span>
                  <div class="w-6 sm:w-10 shrink-0"></div>
                </div>
                <div class="p-4 sm:p-6 space-y-4" style="background:var(--bg)">
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 tag-solid">
                        <i data-lucide="book-open-check" class="w-4 h-4"></i>
                      </div>
                      <div class="min-w-0">
                        <p class="font-semibold text-xs sm:text-sm truncate">CiteSeek</p>
                        <p class="text-[10px] truncate" style="color:var(--muted)">Pencarian literatur ilmiah &amp; sitasi otomatis</p>
                      </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] mono font-medium shrink-0" style="background:var(--t-soft);color:var(--t-ink)">Rust · Tauri · AI</span>
                  </div>
                  <div class="p-3 rounded-xl hairline-all flex items-center gap-2 text-xs" style="background:var(--card)">
                    <i data-lucide="search" class="w-3.5 h-3.5 shrink-0" style="color:var(--muted)"></i>
                    <span class="truncate" style="color:var(--muted)">Pertanyaan, pernyataan, atau argumen penelitian...</span>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[10px]">
                    <div class="p-2.5 rounded-lg hairline-all" style="background:var(--card)">
                      <p class="font-semibold mb-0.5">Ekspansi Query LLM</p>
                      <p style="color:var(--muted)">EN/ID · bukti pendukung &amp; oposisi</p>
                    </div>
                    <div class="p-2.5 rounded-lg hairline-all" style="background:var(--card)">
                      <p class="font-semibold mb-0.5">Multi-Sumber Paralel</p>
                      <p style="color:var(--muted)">OpenAlex, Crossref, arXiv, PubMed, DOAJ</p>
                    </div>
                    <div class="p-2.5 rounded-lg hairline-all" style="background:var(--card)">
                      <p class="font-semibold mb-0.5">Ranking Embedding</p>
                      <p style="color:var(--muted)">Cosine similarity &amp; ekspor sitasi</p>
                    </div>
                  </div>
                </div>
              </div>
              <p class="mono text-[11px] mt-2.5 text-right" style="color:var(--muted)">Aplikasi desktop lintas OS &amp; web</p>
            </div>

            <div class="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs mono mb-3" style="background:var(--card);border:1px solid color-mix(in srgb, var(--t) 35%, transparent);color:var(--t-ink)" data-role="fullstack">Open-source · Desktop &amp; Web</div>

            <h3 class="reveal text-xl sm:text-2xl font-semibold tracking-tight mb-3" data-role="fullstack">CiteSeek — Pencarian Literatur Ilmiah dengan Sitasi</h3>

            <p class="reveal text-sm sm:text-base leading-relaxed mb-6" style="color:var(--muted)" data-role="fullstack">Aplikasi pencarian literatur ilmiah berbasis Rust dan Tauri yang mengubah pertanyaan, pernyataan, atau argumen pengguna menjadi query penelitian multibahasa (EN/ID) dengan bantuan LLM. Hasil dari berbagai sumber akademik (OpenAlex, Crossref, Semantic Scholar, arXiv, PubMed, Europe PMC, DOAJ, dan UBSI e-Journal) diambil secara paralel, di-deduplikasi, lalu diranking ulang menggunakan embedding cosine similarity dan siap diekspor sebagai sitasi.</p>

            <div class="reveal flex flex-wrap items-center gap-2 mb-6" data-role="fullstack">
              <span class="pill">Rust</span>
              <span class="pill">Axum</span>
              <span class="pill">Tauri</span>
              <span class="pill">SQLite</span>
              <span class="pill">LLM API</span>
              <span class="pill">Embeddings</span>
              <span class="pill">SSE Streaming</span>
              <span class="pill">MCP</span>
            </div>

            <div class="reveal flex flex-wrap items-center gap-4" data-role="fullstack">
              <a href="https://citeseek.vercel.app/" target="_blank" rel="noopener noreferrer" class="text-sm font-medium inline-flex items-center gap-1.5 hover:underline" style="color:var(--t-ink)">
                <i data-lucide="external-link" class="w-4 h-4"></i>Kunjungi CiteSeek
              </a>
              <a href="https://github.com/gibrandevlab/CITESEEK" target="_blank" rel="noopener noreferrer" class="text-sm mono inline-flex items-center gap-1.5 hover:underline" style="color:var(--muted)">
                <i data-lucide="github" class="w-4 h-4"></i>Source Code
              </a>
            </div>
          </article>
`;

window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};
window.PORTFOLIO_PROJECTS.pos = `
          <article class="tile p-5 sm:p-8 md:p-12" data-tone="coral" data-role="frontend">
            <div class="reveal mb-6 sm:mb-8" data-role="frontend">
              <div class="mock relative">
                <!-- Browser Topbar -->
                <div class="mock-bar gap-2">
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                  </div>
                  <span class="mono text-[10px] sm:text-[11px] truncate text-center" style="color:var(--muted)">kjm-erp.local/admin</span>
                  <div class="w-6 sm:w-10 shrink-0"></div>
                </div>

                <!-- App Top Header -->
                <div class="px-3 sm:px-4 py-2 hairline-b flex items-center justify-between" style="background:var(--card)">
                  <div class="flex items-center gap-2 sm:gap-2.5">
                    <button type="button" data-mock-toggle="kjm-erp-sidebar" aria-label="Buka menu navigasi" class="p-1.5 -ml-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0" style="color:var(--text)">
                      <i data-lucide="menu" class="w-4 h-4 md:hidden"></i>
                      <i data-lucide="chevron-left" class="w-3.5 h-3.5 hidden md:block" style="color:var(--muted)"></i>
                    </button>
                    <div class="flex items-center gap-1.5">
                      <div class="w-6 h-6 rounded flex flex-col items-center justify-center font-bold leading-none text-[9px] tracking-tighter" style="background:var(--orange-soft);color:var(--orange-ink);border:1px solid color-mix(in srgb, var(--orange) 35%, transparent)">
                        <span>KJM</span>
                      </div>
                      <span class="text-[9px] font-semibold tracking-tight" style="color:var(--muted)">PT. KEM JAYA MANDIRI</span>
                    </div>
                  </div>
                  <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0" style="background:var(--ink);color:var(--on-ink)">M</div>
                </div>

                <!-- App Body: Sidebar + Main -->
                <div class="grid grid-cols-1 md:grid-cols-12 text-xs relative overflow-hidden" style="background:var(--bg)">
                  <!-- Backdrop Mobile Sidebar -->
                  <div data-mock-backdrop="kjm-erp-sidebar" class="hidden md:hidden absolute inset-0 z-20 bg-black/40 backdrop-blur-[1px] transition-opacity"></div>

                  <!-- Sidebar Navigasi -->
                  <aside id="kjm-erp-sidebar" class="hidden md:block md:col-span-3 hairline-r absolute md:relative inset-y-0 left-0 z-30 w-60 max-w-[80%] md:w-auto md:max-w-none shadow-xl md:shadow-none" style="background:var(--card)">
                    <div class="h-full md:absolute md:inset-0 overflow-y-auto p-2.5 space-y-2.5 text-[10.5px] [scrollbar-width:thin]">
                      <!-- Header Drawer Mobile -->
                      <div class="flex md:hidden items-center justify-between px-2 pt-0.5 pb-1 hairline-b">
                        <span class="mono text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">Navigasi ERP</span>
                        <button type="button" data-mock-close="kjm-erp-sidebar" aria-label="Tutup menu" class="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" style="color:var(--muted)">
                          <i data-lucide="x" class="w-3.5 h-3.5"></i>
                        </button>
                      </div>

                      <!-- Menu Utama -->
                      <div class="space-y-0.5">
                        <div class="px-2 py-1 rounded-lg font-medium flex items-center gap-2" style="background:var(--coral-soft);color:var(--coral-ink)">
                          <i data-lucide="home" class="w-3.5 h-3.5 shrink-0"></i>
                          <span class="truncate">Dashboard</span>
                        </div>
                        <div class="px-2 py-1 rounded-lg flex items-center gap-2" style="background:var(--surface);color:var(--muted)">
                          <i data-lucide="user" class="w-3.5 h-3.5 shrink-0"></i>
                          <span class="truncate">Profil Saya</span>
                        </div>
                      </div>

                      <!-- Grup: Transaksi -->
                      <div>
                        <div class="flex items-center justify-between px-2 mb-1 text-[9.5px] font-semibold" style="color:var(--muted)">
                          <span>Transaksi</span>
                          <i data-lucide="chevron-up" class="w-3 h-3"></i>
                        </div>
                        <div class="space-y-0.5" style="color:var(--muted)">
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="file-text" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Penawaran</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="clipboard-list" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Purchase Order</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="truck" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Surat Jalan</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center justify-between gap-1">
                            <span class="flex items-center gap-2 min-w-0">
                              <i data-lucide="receipt" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Invoice</span>
                            </span>
                            <span class="px-1.5 py-0.2 rounded text-[8.5px] font-medium shrink-0" style="background:var(--coral-soft);color:var(--coral-ink)">Finance</span>
                          </div>
                        </div>
                      </div>

                      <!-- Grup: History -->
                      <div>
                        <div class="flex items-center justify-between px-2 mb-1 text-[9.5px] font-semibold" style="color:var(--muted)">
                          <span>History</span>
                          <i data-lucide="chevron-up" class="w-3 h-3"></i>
                        </div>
                        <div class="space-y-0.5" style="color:var(--muted)">
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="clock" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">History Penawaran</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="clock" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">History Purchase Order</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="clock" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">History Surat Jalan</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="clock" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">History Invoice</span>
                          </div>
                        </div>
                      </div>

                      <!-- Grup: Inventory -->
                      <div>
                        <div class="flex items-center justify-between px-2 mb-1 text-[9.5px] font-semibold" style="color:var(--muted)">
                          <span>Inventory</span>
                          <i data-lucide="chevron-up" class="w-3 h-3"></i>
                        </div>
                        <div class="space-y-0.5" style="color:var(--muted)">
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="package" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Data Barang</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="warehouse" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Stock Gudang</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="tag" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Kategori Barang</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="building-2" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Customer</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="store" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Vendor</span>
                          </div>
                        </div>
                      </div>

                      <!-- Grup: Admin -->
                      <div>
                        <div class="flex items-center justify-between px-2 mb-1 text-[9.5px] font-semibold" style="color:var(--muted)">
                          <span>Admin</span>
                          <i data-lucide="chevron-up" class="w-3 h-3"></i>
                        </div>
                        <div class="space-y-0.5" style="color:var(--muted)">
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="bar-chart-3" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Laporan</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="landmark" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Data Bank</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="credit-card" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Term of Payment</span>
                          </div>
                          <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                            <i data-lucide="users" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">Kelola User &amp; Akses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </aside>

                  <!-- Workspace Utama -->
                  <div class="md:col-span-9 p-3.5 sm:p-4 md:p-5 space-y-3.5 min-w-0">
                    <h4 class="font-semibold text-base tracking-tight">Dasbor</h4>

                    <!-- Grid 9 Kartu KPI -->
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                      <!-- 1 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Penawaran Bulan Ini</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">6</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--blue-ink)">
                            <span>Total katalog penawaran</span>
                            <i data-lucide="file-text" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 9 Q 55 2, 110 8 T 200 6" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 2 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Pesanan Pembelian Bulan Ini</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">9</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--orange-ink)">
                            <span>Pesanan pembelian masuk</span>
                            <i data-lucide="shopping-bag" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 8 Q 60 11, 120 5 T 200 8" fill="none" stroke="var(--orange)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 3 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Surat Jalan Bulan Ini</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">0</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--green-ink)">
                            <span>Pengiriman aktif</span>
                            <i data-lucide="truck" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 9 Q 70 11, 130 5 T 200 9" fill="none" stroke="var(--green)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 4 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Faktur Bulan Ini</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">0</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--coral-ink)">
                            <span>Tagihan terbit</span>
                            <i data-lucide="receipt" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 8 Q 65 2, 135 8 T 200 9" fill="none" stroke="var(--coral)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 5 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Faktur Belum Dibayar</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">0</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--green-ink)">
                            <span>Status pembayaran belum lunas</span>
                            <i data-lucide="clock" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 9 Q 70 11, 130 4 T 200 9" fill="none" stroke="var(--green)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 6 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Total Item Barang</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">1,355</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--muted)">
                            <span>Data induk barang</span>
                            <i data-lucide="package" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 8 Q 65 3, 135 8 T 200 9" fill="none" stroke="var(--muted)" stroke-opacity="0.5" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 7 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Total Item Gudang</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">18.525</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--blue-ink)">
                            <span>Unit stok seluruh jenis barang</span>
                            <i data-lucide="box" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 9 Q 60 3, 125 8 T 200 7" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 8 -->
                      <div class="rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Stok Menipis</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">0</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--green-ink)">
                            <span>Semua stok dalam batas aman</span>
                            <i data-lucide="alert-triangle" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 9 Q 75 11, 135 5 T 200 9" fill="none" stroke="var(--green)" stroke-width="2.5"/>
                        </svg>
                      </div>

                      <!-- 9 -->
                      <div class="col-span-2 sm:col-span-1 rounded-xl hairline-all overflow-hidden flex flex-col justify-between" style="background:var(--card)">
                        <div class="p-2.5 sm:p-3 pb-2">
                          <p class="text-[10px]" style="color:var(--muted)">Stok Habis (Kosong)</p>
                          <p class="text-base sm:text-lg font-bold tracking-tight my-0.5">4</p>
                          <p class="text-[9px] font-medium inline-flex items-center gap-1" style="color:var(--coral-ink)">
                            <span>Kritis: segera lakukan restock!</span>
                            <i data-lucide="x-circle" class="w-2.5 h-2.5 shrink-0"></i>
                          </p>
                        </div>
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" class="w-full h-2.5 block" aria-hidden="true">
                          <path d="M0 8 Q 65 2, 130 8 T 200 9" fill="none" stroke="var(--coral)" stroke-width="2.5"/>
                        </svg>
                      </div>
                    </div>

                    <!-- Widget Tren Keuangan -->
                    <div class="p-3 sm:p-3.5 rounded-xl hairline-all flex flex-wrap items-center justify-between gap-2" style="background:var(--card)">
                      <div>
                        <p class="font-semibold text-xs">Tren Keuangan (6 Bulan Terakhir)</p>
                        <p class="text-[10px]" style="color:var(--muted)">Pendapatan Bulan Ini: Rp 0</p>
                      </div>
                      <span class="px-2.5 py-1 rounded-lg hairline-all text-[10px] inline-flex items-center gap-1.5" style="background:var(--surface)">
                        <span>6 Bulan Terakhir</span>
                        <i data-lucide="chevron-down" class="w-3 h-3" style="color:var(--muted)"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <p class="mono text-[11px] mt-2.5 text-right" style="color:var(--muted)">Ilustrasi antarmuka</p>
            </div>
            <h3 class="reveal text-xl sm:text-2xl font-semibold tracking-tight mb-3" data-role="frontend">Sistem ERP &amp; Operasional PT Kem Jaya Mandiri</h3>
            <p class="reveal text-sm sm:text-base leading-relaxed mb-6" style="color:var(--muted)" data-role="frontend">Modernisasi sistem pengadaan, inventaris gudang, dan logistik pengiriman dari database legacy ke arsitektur Laravel. Mendukung alur transaksi end-to-end mulai dari Penawaran, Purchase Order, Surat Jalan, hingga Invoice otomatis, dilengkapi audit trail mutasi stok, form draft auto-save, cetak dokumen resmi, dan RBAC per-user.</p>
            <div class="reveal flex flex-wrap items-center gap-2 mb-6" data-role="frontend">
              <span class="pill">Laravel 13</span><span class="pill">Filament v5</span><span class="pill">Livewire</span><span class="pill">Tailwind CSS v4</span><span class="pill">MySQL</span><span class="pill">Playwright</span>
            </div>
            <div class="reveal" data-role="frontend">
              <a href="https://github.com/gibrandevlab/PT-KEM-JAYA-MANDIRI" target="_blank" rel="noopener noreferrer" class="action-link">Lihat di GitHub <span aria-hidden="true">›</span></a>
            </div>
          </article>

          <!-- Enterprise ERP-MR (MOC) & IT Helpdesk -->
`;

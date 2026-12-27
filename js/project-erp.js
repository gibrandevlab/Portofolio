window.PORTFOLIO_PROJECTS = window.PORTFOLIO_PROJECTS || {};
window.PORTFOLIO_PROJECTS.erp = `
          <article class="tile p-5 sm:p-8 md:p-12" data-tone="green" data-role="backend">
            <div class="reveal mb-6 sm:mb-8" data-role="backend">
              <div class="mock relative">
                <!-- Browser Topbar -->
                <div class="mock-bar gap-2">
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background:var(--hairline)"></span>
                  </div>
                  <span class="mono text-[10px] sm:text-[11px] truncate text-center" style="color:var(--muted)">erp-frozenfood.local/stok-produk</span>
                  <div class="w-6 sm:w-10 shrink-0"></div>
                </div>

                <!-- App Top Header -->
                <div class="px-3 sm:px-4 py-2.5 hairline-b flex items-center justify-between gap-2 sm:gap-3" style="background:var(--card)">
                  <div class="flex items-center gap-2 sm:gap-2.5 min-w-0">
                    <button type="button" data-mock-toggle="erp-frozen-sidebar" aria-label="Buka menu navigasi" class="p-1.5 -ml-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0" style="color:var(--text)">
                      <i data-lucide="menu" class="w-4 h-4"></i>
                    </button>
                    <div class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 tag-solid">
                      <i data-lucide="box" class="w-4 h-4"></i>
                    </div>
                    <div class="leading-tight min-w-0">
                      <p class="font-semibold text-xs tracking-tight truncate">Inventory Dashboard</p>
                      <p class="text-[10px] truncate" style="color:var(--muted)">Sistem Manajemen Inventaris</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span class="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg text-[10px] font-medium tag-solid">
                      <i data-lucide="sparkles" class="w-3 h-3"></i>
                      <span>Asisten AI</span>
                    </span>
                    <div class="hidden sm:block text-right leading-tight">
                      <p class="text-[10px] font-medium">Monday, 23 November 2026</p>
                      <p class="text-[9px]" style="color:var(--muted)">Ringkasan Sistem</p>
                    </div>
                  </div>
                </div>

                <!-- App Body: Sidebar + Main -->
                <div class="grid grid-cols-1 md:grid-cols-12 text-xs relative overflow-hidden" style="background:var(--bg)">
                  <!-- Backdrop Mobile Sidebar -->
                  <div data-mock-backdrop="erp-frozen-sidebar" class="hidden md:hidden absolute inset-0 z-20 bg-black/40 backdrop-blur-[1px] transition-opacity"></div>

                  <!-- Sidebar Navigasi -->
                  <aside id="erp-frozen-sidebar" class="hidden md:block md:col-span-3 hairline-r absolute md:relative inset-y-0 left-0 z-30 w-60 max-w-[80%] md:w-auto md:max-w-none shadow-xl md:shadow-none" style="background:var(--card)">
                    <div class="h-full md:absolute md:inset-0 overflow-y-auto p-2.5 flex flex-col justify-between text-[10.5px] [scrollbar-width:thin]">
                      <div class="space-y-2.5">
                        <div class="flex items-center justify-between px-2 pt-0.5">
                          <p class="mono text-[9px] font-semibold tracking-wider uppercase" style="color:var(--muted)">Menu Aplikasi</p>
                          <button type="button" data-mock-close="erp-frozen-sidebar" aria-label="Tutup menu" class="md:hidden p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" style="color:var(--muted)">
                            <i data-lucide="x" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>

                        <!-- 1. Utama -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Utama</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="home" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Dashboard</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="sparkles" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Asisten AI</span>
                            </div>
                          </div>
                        </div>

                        <!-- 2. Akses Cepat -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Akses Cepat</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="plus" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Tambah Produk</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="square-pen" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Catat Transaksi</span>
                            </div>
                          </div>
                        </div>

                        <!-- 3. Stok & Inventaris -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Stok &amp; Inventaris</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg font-medium flex items-center justify-between gap-1" style="background:var(--t-soft);color:var(--t-ink)">
                              <span class="flex items-center gap-2 min-w-0">
                                <i data-lucide="box" class="w-3.5 h-3.5 shrink-0"></i>
                                <span class="truncate">Stok Produk</span>
                              </span>
                              <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:var(--t)"></span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="map-pin" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Stok per Lokasi</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="arrow-left-right" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Mutasi Stok</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="tag" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Kategori</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="map-pin" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Lokasi Stok</span>
                            </div>
                          </div>
                        </div>

                        <!-- 4. Relasi Bisnis -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Relasi Bisnis</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="users" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Pelanggan</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="truck" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Supplier</span>
                            </div>
                          </div>
                        </div>

                        <!-- 5. Pembelian -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Pembelian</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="file-plus" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Permintaan Pembelian</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="file-check" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Persetujuan PR</span>
                            </div>
                          </div>
                        </div>

                        <!-- 6. Perencanaan Restock -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Perencanaan Restock</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="trending-up" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Forecast Restock</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">SPK Restock</span>
                            </div>
                          </div>
                        </div>

                        <!-- 7. Keuangan -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Keuangan</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="receipt" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Transaksi</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="clock" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Histori Transaksi</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="bar-chart-3" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Ringkasan</span>
                            </div>
                          </div>
                        </div>

                        <!-- 8. Administrasi -->
                        <div>
                          <div class="flex items-center justify-between px-2 mb-1 text-[9px] font-semibold uppercase tracking-wider" style="color:var(--muted)">
                            <span>Administrasi</span>
                            <i data-lucide="chevron-up" class="w-3 h-3"></i>
                          </div>
                          <div class="space-y-0.5" style="color:var(--muted)">
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="shield-check" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Pengguna &amp; Hak Akses</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="cpu" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Penggunaan Token AI</span>
                            </div>
                            <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                              <i data-lucide="activity" class="w-3.5 h-3.5 shrink-0"></i>
                              <span class="truncate">Riwayat Aktivitas</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- Footer Sidebar -->
                      <div class="pt-2.5 mt-2.5 hairline-t space-y-0.5" style="color:var(--muted)">
                        <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                          <i data-lucide="user" class="w-3.5 h-3.5 shrink-0"></i>
                          <span class="truncate">Profil</span>
                        </div>
                        <div class="px-2 py-1 rounded-lg flex items-center gap-2">
                          <i data-lucide="log-out" class="w-3.5 h-3.5 shrink-0"></i>
                          <span class="truncate">Keluar</span>
                        </div>
                      </div>
                    </div>
                  </aside>

                  <!-- Konten Utama -->
                  <div class="md:col-span-9 p-3.5 sm:p-4 md:p-5 space-y-3.5 min-w-0">
                    <!-- Banner Header Katalog -->
                    <div class="p-3 sm:p-3.5 rounded-xl hairline-all flex flex-wrap items-center justify-between gap-2.5" style="background:var(--card)">
                      <div>
                        <span class="inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider mb-1" style="background:var(--t-soft);color:var(--t-ink)">Katalog Inventaris</span>
                        <div class="flex items-center gap-1.5">
                          <i data-lucide="box" class="w-4 h-4 shrink-0" style="color:var(--t-ink)"></i>
                          <h4 class="font-semibold text-sm tracking-tight">Stok Produk</h4>
                        </div>
                        <p class="text-[11px] mt-0.5" style="color:var(--muted)">22 produk terdaftar dalam sistem.</p>
                      </div>
                      <span class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-medium tag-solid shrink-0">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                        <span>Tambah Produk</span>
                      </span>
                    </div>

                    <!-- Tab Navigasi -->
                    <div class="flex items-center gap-4 sm:gap-5 hairline-b text-[11px] overflow-x-auto">
                      <span class="pb-2 font-semibold border-b-2 whitespace-nowrap" style="border-color:var(--t-ink);color:var(--text)">Daftar Produk</span>
                      <span class="pb-2 whitespace-nowrap" style="color:var(--muted)">Stok per Lokasi</span>
                    </div>

                    <!-- Bar Pencarian & Filter Dropdown -->
                    <div class="flex flex-wrap items-center gap-2 text-[10px]">
                      <div class="w-full sm:w-auto sm:flex-1 sm:min-w-[160px] px-2.5 py-1.5 rounded-lg hairline-all flex items-center gap-1.5" style="background:var(--card);color:var(--muted)">
                        <i data-lucide="search" class="w-3 h-3 shrink-0"></i>
                        <span class="truncate">Cari nama atau SKU produk...</span>
                      </div>
                      <div class="px-2.5 py-1.5 rounded-lg hairline-all inline-flex items-center gap-1.5" style="background:var(--card)">
                        <span>Semua Lokasi</span>
                        <i data-lucide="chevron-down" class="w-3 h-3" style="color:var(--muted)"></i>
                      </div>
                      <div class="px-2.5 py-1.5 rounded-lg hairline-all inline-flex items-center gap-1.5" style="background:var(--card)">
                        <span>Semua Kategori</span>
                        <i data-lucide="chevron-down" class="w-3 h-3" style="color:var(--muted)"></i>
                      </div>
                      <div class="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg hairline-all items-center gap-1.5" style="background:var(--card)">
                        <span>Semua Status</span>
                        <i data-lucide="chevron-down" class="w-3 h-3" style="color:var(--muted)"></i>
                      </div>
                    </div>

                    <!-- Tabel Produk -->
                    <div class="rounded-xl hairline-all overflow-x-auto" style="background:var(--card)">
                      <table class="w-full text-left border-collapse min-w-[520px]">
                        <thead>
                          <tr class="hairline-b text-[9px] uppercase tracking-wider" style="color:var(--muted)">
                            <th class="py-2.5 px-3 font-semibold">Detail Produk</th>
                            <th class="py-2.5 px-2.5 font-semibold">Kategori</th>
                            <th class="py-2.5 px-2.5 font-semibold">Stok</th>
                            <th class="py-2.5 px-2.5 font-semibold">Harga Jual</th>
                            <th class="py-2.5 px-2.5 font-semibold">Status</th>
                            <th class="py-2.5 px-3 font-semibold text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody class="text-[11px]">
                          <tr class="hairline-b">
                            <td class="py-2.5 px-3">
                              <p class="font-semibold leading-snug">Dimsum Udang isi 15</p>
                              <p class="mono text-[9px]" style="color:var(--muted)">FRZ-3012</p>
                            </td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap" style="color:var(--muted)">Dimsum &amp; Seafood</td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap"><span class="font-semibold">55</span> <span style="color:var(--muted)">pack</span></td>
                            <td class="py-2.5 px-2.5 font-semibold whitespace-nowrap">Rp 38.000</td>
                            <td class="py-2.5 px-2.5">
                              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase" style="background:var(--t-soft);color:var(--t-ink)">Aktif</span>
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <span class="px-2 py-0.5 rounded-md hairline-all text-[10px]" style="background:var(--card)">Detail</span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--t-soft);color:var(--t-ink)"><i data-lucide="square-pen" class="w-3 h-3"></i></span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--coral-soft);color:var(--coral-ink)"><i data-lucide="trash-2" class="w-3 h-3"></i></span>
                              </div>
                            </td>
                          </tr>
                          <tr class="hairline-b">
                            <td class="py-2.5 px-3">
                              <p class="font-semibold leading-snug">Fillet Dada Ayam 1kg</p>
                              <p class="mono text-[9px]" style="color:var(--muted)">FRZ-5022</p>
                            </td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap" style="color:var(--muted)">Daging Beku</td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap"><span class="font-semibold">69</span> <span style="color:var(--muted)">pack</span></td>
                            <td class="py-2.5 px-2.5 font-semibold whitespace-nowrap">Rp 48.000</td>
                            <td class="py-2.5 px-2.5">
                              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase" style="background:var(--t-soft);color:var(--t-ink)">Aktif</span>
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <span class="px-2 py-0.5 rounded-md hairline-all text-[10px]" style="background:var(--card)">Detail</span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--t-soft);color:var(--t-ink)"><i data-lucide="square-pen" class="w-3 h-3"></i></span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--coral-soft);color:var(--coral-ink)"><i data-lucide="trash-2" class="w-3 h-3"></i></span>
                              </div>
                            </td>
                          </tr>
                          <tr class="hairline-b">
                            <td class="py-2.5 px-3">
                              <p class="font-semibold leading-snug">Daging Sapi Slice 500g</p>
                              <p class="mono text-[9px]" style="color:var(--muted)">FRZ-5021</p>
                            </td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap" style="color:var(--muted)">Daging Beku</td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap"><span class="font-semibold">51</span> <span style="color:var(--muted)">pack</span></td>
                            <td class="py-2.5 px-2.5 font-semibold whitespace-nowrap">Rp 75.000</td>
                            <td class="py-2.5 px-2.5">
                              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase" style="background:var(--t-soft);color:var(--t-ink)">Aktif</span>
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <span class="px-2 py-0.5 rounded-md hairline-all text-[10px]" style="background:var(--card)">Detail</span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--t-soft);color:var(--t-ink)"><i data-lucide="square-pen" class="w-3 h-3"></i></span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--coral-soft);color:var(--coral-ink)"><i data-lucide="trash-2" class="w-3 h-3"></i></span>
                              </div>
                            </td>
                          </tr>
                          <tr class="hairline-b">
                            <td class="py-2.5 px-3">
                              <p class="font-semibold leading-snug">Tempura Udang isi 10</p>
                              <p class="mono text-[9px]" style="color:var(--muted)">FRZ-3016</p>
                            </td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap" style="color:var(--muted)">Dimsum &amp; Seafood</td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap"><span class="font-semibold">18</span> <span style="color:var(--muted)">pack</span></td>
                            <td class="py-2.5 px-2.5 font-semibold whitespace-nowrap">Rp 50.000</td>
                            <td class="py-2.5 px-2.5">
                              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase" style="background:var(--t-soft);color:var(--t-ink)">Aktif</span>
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <span class="px-2 py-0.5 rounded-md hairline-all text-[10px]" style="background:var(--card)">Detail</span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--t-soft);color:var(--t-ink)"><i data-lucide="square-pen" class="w-3 h-3"></i></span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--coral-soft);color:var(--coral-ink)"><i data-lucide="trash-2" class="w-3 h-3"></i></span>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td class="py-2.5 px-3">
                              <p class="font-semibold leading-snug">Nugget Ayam Original 500g</p>
                              <p class="mono text-[9px]" style="color:var(--muted)">FRZ-1001</p>
                            </td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap" style="color:var(--muted)">Olahan Ayam</td>
                            <td class="py-2.5 px-2.5 whitespace-nowrap"><span class="font-semibold">136</span> <span style="color:var(--muted)">pack</span></td>
                            <td class="py-2.5 px-2.5 font-semibold whitespace-nowrap">Rp 35.000</td>
                            <td class="py-2.5 px-2.5">
                              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase" style="background:var(--t-soft);color:var(--t-ink)">Aktif</span>
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <div class="inline-flex items-center gap-1">
                                <span class="px-2 py-0.5 rounded-md hairline-all text-[10px]" style="background:var(--card)">Detail</span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--t-soft);color:var(--t-ink)"><i data-lucide="square-pen" class="w-3 h-3"></i></span>
                                <span class="w-5 h-5 rounded-md inline-flex items-center justify-center" style="background:var(--coral-soft);color:var(--coral-ink)"><i data-lucide="trash-2" class="w-3 h-3"></i></span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- Floating Button Tanya AI di pojok kanan bawah -->
                  <div class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium shadow-md tag-solid absolute bottom-3 right-3 z-10">
                    <i data-lucide="sparkles" class="w-3 h-3"></i>
                    <span>Tanya AI</span>
                    <span class="w-2 h-2 rounded-full border border-white/60 absolute -top-0.5 -right-0.5" style="background:var(--t)"></span>
                  </div>
                </div>
              </div>
              <p class="mono text-[11px] mt-2.5 text-right" style="color:var(--muted)">Ilustrasi antarmuka</p>
            </div>
            <h3 class="reveal text-xl sm:text-2xl font-semibold tracking-tight mb-3" data-role="backend">Sistem Manajemen Toko Frozen Food (ERP)</h3>
            <p class="reveal text-sm sm:text-base leading-relaxed mb-6" style="color:var(--muted)" data-role="backend">Sistem operasional toko dengan modul stok, pembukuan, data pelanggan, dan alur permintaan restok ke supplier. Sistem Penunjang Keputusan (SPK) memprioritaskan produk yang perlu di-restock. Akses dikontrol dengan RBAC per model dan per aksi: view, edit, detail, update.</p>
            <div class="reveal flex flex-wrap items-center gap-2 mb-6" data-role="backend">
              <span class="pill">Laravel</span><span class="pill">Blade</span><span class="pill">MySQL</span><span class="pill">RBAC</span><span class="pill">SPK</span>
            </div>
            <div class="reveal" data-role="backend">
              <a href="https://github.com/gibrandevlab/ERP-FROZEN-FOOD" target="_blank" rel="noopener noreferrer" class="action-link">Lihat di GitHub <span aria-hidden="true">›</span></a>
            </div>
          </article>

          <!-- PT Kem Jaya Mandiri (ERP & Procurement) -->
`;

(function () {
  var host = document.querySelector('#skills > div');
  if (!host) return;
  var img = new Image();
  img.alt = 'Persentase bahasa pemrograman di repositori publik GitHub gibrandevlab';
  img.className = 'mt-12 mx-auto w-full';
  img.style.maxWidth = '480px';
  /* gambar baru dipasang kalau berhasil dimuat, jadi tidak ada ikon rusak */
  img.onload = function () { host.appendChild(img); };
  img.src = 'https://github-readme-stats.vercel.app/api/top-langs/?username=gibrandevlab' +
    '&layout=compact&langs_count=16&hide=html,css,scss' +
    '&bg_color=00000000&hide_border=true&title_color=C26A38&text_color=7F939F' +
    '&card_width=480&custom_title=Bahasa%20di%20GitHub';
})();

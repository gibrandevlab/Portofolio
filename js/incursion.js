(function () {
  var scene = document.querySelector('.inc');
  if (!scene) return;
  var stage = scene.querySelector('.inc-stage');
  var layers = stage.querySelectorAll('.inc-layer');
  var title = stage.querySelector('.inc-title');
  var glow = stage.querySelector('.inc-glow');
  var white = stage.querySelector('.inc-white');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mouse = 0, busy = false;

  /* gambar sementara kalau file asli belum ada */
  var shapes = [
    "<rect width='1600' height='900' fill='#2a1a2e'/><ellipse cx='800' cy='700' rx='900' ry='260' fill='#b4533c' opacity='.6'/>",
    "<circle cx='800' cy='190' r='270' fill='#3d6f96'/><path d='M620 120q120-70 190 20t170 20q-20 130-160 110t-200-150z' fill='#6fa58a'/>",
    "<g fill='#e8a68c' opacity='.35'><ellipse cx='300' cy='390' rx='420' ry='60'/><ellipse cx='1300' cy='430' rx='460' ry='70'/></g>",
    "<path d='M0 640L280 450L520 620L820 430L1150 630L1400 480L1600 600V900H0Z' fill='#3b2638'/>",
    "<path d='M0 720H180V620H260V700H420V580H500V730H700V650H790V720H1050V600H1140V710H1320V640H1420V720H1600V900H0Z' fill='#1d1422'/>",
    "<path d='M250 520l70-30 30 60-60 20zM1180 440l90 20-40 70zM980 600l40-20 20 40zM520 380l30 8-18 30z' fill='#140e18'/>",
    "<path d='M0 790Q400 700 700 800T1600 760V900H0Z' fill='#07050a'/><circle cx='800' cy='690' r='22' fill='#07050a'/><path d='M775 715h50l18 100h-86z' fill='#07050a'/>"
  ];
  layers.forEach(function (img, i) {
    function fallback() {
      img.onerror = null;
      img.src = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' width='1600' height='900'>" + shapes[i] + "</svg>");
    }
    img.onerror = fallback;
    if (img.complete && !img.naturalWidth) fallback();
  });

  function ease(v) { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }

  function render() {
    busy = false;
    var range = scene.offsetHeight - stage.offsetHeight;
    var p = still.matches || range <= 0 ? 0 : Math.min(1, Math.max(0, -scene.getBoundingClientRect().top / range));
    var h = stage.offsetHeight;
    layers.forEach(function (l) {
      var x = still.matches ? 0 : mouse * l.dataset.depth;
      l.style.transform = 'translate3d(' + x + 'px,' + (p * l.dataset.move * h) + 'px,0) scale(' + (1 + p * l.dataset.zoom) + ')';
    });
    title.style.opacity = 1 - ease(p / 0.3);
    glow.style.opacity = ease((p - 0.5) / 0.3);
    glow.style.transform = 'scale(' + (0.4 + ease((p - 0.5) / 0.45) * 3) + ')';
    white.style.opacity = ease((p - 0.78) / 0.18);
  }
  function request() { if (!busy) { busy = true; requestAnimationFrame(render); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') { mouse = 0.5 - e.clientX / window.innerWidth; request(); }
  }, { passive: true });
  render();
})();

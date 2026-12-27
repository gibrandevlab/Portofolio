(function () {
  var scene = document.querySelector('.inc');
  if (!scene) return;
  var stage = scene.querySelector('.inc-stage');
  var layers = stage.querySelectorAll('.inc-layer');
  var title = stage.querySelector('.inc-title');
  var cue = stage.querySelector('.inc-cue');
  var glow = stage.querySelector('.inc-glow');
  var white = stage.querySelector('.inc-white');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mouse = 0, curMouse = 0;
  var targetP = 0, curP = 0;
  var rafId = null;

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

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function ease(v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }

  function readTarget() {
    var range = scene.offsetHeight - stage.offsetHeight;
    targetP = still.matches || range <= 0 ? 0 : clamp(-scene.getBoundingClientRect().top / range, 0, 1);
  }

  function apply(p, mx) {
    var h = stage.offsetHeight;
    var pSlow = ease(p);

    layers.forEach(function (l) {
      var n = parseInt(l.dataset.n, 10);
      var zoom = parseFloat(l.dataset.zoom) || 0;
      var move = parseFloat(l.dataset.move) || 0;
      var depth = parseFloat(l.dataset.depth) || 0;
      var x = still.matches ? 0 : mx * depth;
      var y = p * move * h;
      var s = 1 + pSlow * zoom;
      var rot = 0;
      var op = 1;
      var blur = 0;

      if (n === 6) {
        /* puing batu: melesat melewati kamera */
        rot = p * 4.5;
        op = 1 - ease((p - 0.72) / 0.25);
      } else if (n === 7) {
        /* karakter di tebing: kamera berjalan melewatinya */
        s = 1 + ease(p / 0.85) * zoom;
        blur = ease((p - 0.45) / 0.35) * 6;
        op = 1 - ease((p - 0.58) / 0.28);
      } else if (n === 2) {
        /* planet bumi: makin dekat lalu larut dalam cahaya */
        op = 1 - ease((p - 0.82) / 0.18);
      }

      l.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')' + (rot ? ' rotate(' + rot.toFixed(2) + 'deg)' : '');
      l.style.opacity = op.toFixed(3);
      l.style.filter = blur > 0.05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
    });

    if (title) {
      var tOut = ease(p / 0.28);
      title.style.opacity = (1 - tOut).toFixed(3);
      title.style.transform = 'translate3d(0,' + (-tOut * 28).toFixed(1) + 'px,0) scale(' + (1 - tOut * 0.05).toFixed(3) + ')';
    }
    if (cue) {
      cue.style.opacity = (1 - ease(p / 0.12)).toFixed(3);
    }
    if (glow) {
      var gIn = ease((p - 0.48) / 0.32);
      var gOut = ease((p - 0.82) / 0.18);
      glow.style.opacity = (gIn * (1 - gOut * 0.85)).toFixed(3);
      glow.style.transform = 'scale(' + (0.35 + ease((p - 0.45) / 0.5) * 3.2).toFixed(3) + ')';
    }
    if (white) {
      white.style.opacity = ease((p - 0.72) / 0.24).toFixed(3);
    }
  }

  function tick() {
    rafId = null;
    if (still.matches) {
      curP = 0;
      curMouse = 0;
      apply(0, 0);
      return;
    }
    curP += (targetP - curP) * 0.12;
    curMouse += (mouse - curMouse) * 0.08;
    if (Math.abs(targetP - curP) < 0.0005) curP = targetP;
    if (Math.abs(mouse - curMouse) < 0.0005) curMouse = mouse;

    apply(curP, curMouse);

    if (curP !== targetP || curMouse !== mouse) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function schedule() {
    readTarget();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') {
      mouse = 0.5 - e.clientX / window.innerWidth;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }
  }, { passive: true });

  readTarget();
  curP = targetP;
  apply(curP, 0);
})();

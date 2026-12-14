/* ==========================================================================
   Hero background — a field of points that rolls like a swell and lifts
   under the cursor. three.js r128.

   Skipped (the static CSS background stays) when:
   - the visitor prefers reduced motion or has data saver on
   - the screen is phone-sized, or the device has 2 or fewer CPU cores
   - WebGL or three.js is unavailable
   ========================================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("hero-canvas");
  if (!canvas || !window.THREE) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = window.matchMedia("(max-width: 768px)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var lowPower = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  if (reduced || small || saveData || lowPower) return;

  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return; // no WebGL: keep the static background
  }

  var hero = canvas.parentElement;
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  camera.position.set(0, 6.2, 15);
  var lookAt = new THREE.Vector3(0, 0.4, -10);

  /* ----- Point grid ----- */
  var COLS = 300, ROWS = 170;
  var WIDTH = 96, DEPTH = 70;
  var positions = new Float32Array(COLS * ROWS * 3);
  var i = 0;
  for (var z = 0; z < ROWS; z++) {
    for (var x = 0; x < COLS; x++) {
      positions[i++] = (x / (COLS - 1) - 0.5) * WIDTH;
      positions[i++] = 0;
      positions[i++] = 12 - (z / (ROWS - 1)) * DEPTH;
    }
  }
  var geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  var uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, -8) },
    uHover: { value: 0 },
    uFade: { value: 1 },
    uSize: { value: 92 * DPR },
    uCyan: { value: new THREE.Color("#2ee9ff") },
    uBlue: { value: new THREE.Color("#4f86ff") },
    uViolet: { value: new THREE.Color("#b06cff") }
  };

  var material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: [
      "uniform float uTime; uniform vec2 uMouse; uniform float uHover; uniform float uSize;",
      "varying float vH; varying float vDepth; varying float vLift;",
      "void main() {",
      "  vec3 p = position;",
      "  float t = uTime * 0.32;",
      "  float h = sin(p.x * 0.22 + t) * 0.95",
      "          + sin(p.z * 0.31 - t * 1.25) * 0.75",
      "          + sin((p.x + p.z) * 0.13 + t * 0.7) * 0.9",
      "          + sin(p.x * 0.55 - p.z * 0.4 + t * 1.6) * 0.18;",
      "  float d = distance(p.xz, uMouse);",
      "  float lift = exp(-d * d * 0.026) * uHover;",
      "  h += lift * (2.4 + sin(d * 0.9 - uTime * 2.4) * 0.8);",
      "  p.y = h;",
      "  vec4 mv = modelViewMatrix * vec4(p, 1.0);",
      "  gl_Position = projectionMatrix * mv;",
      "  gl_PointSize = min(uSize * (1.0 + lift * 1.2) / -mv.z, 11.0);",
      "  vH = h; vDepth = -mv.z; vLift = lift;",
      "}"
    ].join("\n"),
    fragmentShader: [
      "precision mediump float;",
      "uniform vec3 uCyan; uniform vec3 uBlue; uniform vec3 uViolet;",
      "uniform float uFade;",
      "varying float vH; varying float vDepth; varying float vLift;",
      "void main() {",
      "  float d = length(gl_PointCoord - 0.5);",
      "  if (d > 0.5) discard;",
      "  float a = smoothstep(0.5, 0.05, d);",
      "  float k = smoothstep(-1.6, 2.0, vH);",
      "  vec3 c = mix(uViolet, uBlue, smoothstep(0.0, 0.55, k));",
      "  c = mix(c, uCyan, smoothstep(0.5, 1.0, k));",
      "  c = mix(c, vec3(1.0), vLift * 0.35);",
      "  float fade = smoothstep(78.0, 16.0, vDepth) * smoothstep(1.5, 6.0, vDepth);",
      "  gl_FragColor = vec4(c * 1.5, min(1.0, a * fade * (1.15 + k * 0.5)) * uFade);",
      "}"
    ].join("\n")
  });

  scene.add(new THREE.Points(geometry, material));

  /* ----- Cursor: project the pointer onto the y=0 plane ----- */
  var pointer = new THREE.Vector2(0, 0);
  var target = new THREE.Vector2(0, -8);
  var hoverTarget = 0;
  var raycaster = new THREE.Raycaster();
  var plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var hit = new THREE.Vector3();

  window.addEventListener("pointermove", function (e) {
    var r = hero.getBoundingClientRect();
    if (e.clientY > r.bottom) { hoverTarget = 0; return; }
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) {
      target.set(hit.x, Math.max(hit.z, -45));
      hoverTarget = 1;
    }
  }, { passive: true });
  document.addEventListener("pointerleave", function () { hoverTarget = 0; });

  /* ----- Resize ----- */
  function resize() {
    var w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  /* ----- Render loop: only runs while the hero is on screen ----- */
  var running = false, raf = 0, last = 0;
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    uniforms.uTime.value += dt;
    uniforms.uMouse.value.lerp(target, 0.07);
    uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.05;
    // Scrolling out of the hero: the camera glides up and forward over the
    // waves while they fade, handing over to the constellation below.
    var sp = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
    var ease = sp * sp * (3 - 2 * sp);
    uniforms.uFade.value = 1 - Math.min(Math.max((sp - 0.2) / 0.75, 0), 1);
    camera.position.x += (pointer.x * 2.4 - camera.position.x) * 0.035;
    camera.position.y += (6.2 + ease * 5 + pointer.y * 0.5 - camera.position.y) * 0.08;
    camera.position.z += (15 - ease * 9 - camera.position.z) * 0.08;
    camera.lookAt(lookAt);
    renderer.render(scene, camera);
  }
  function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      visible && !document.hidden ? start() : stop();
    }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () {
    visible && !document.hidden ? start() : stop();
  });

  start();
  document.documentElement.classList.add("webgl-on");
})();

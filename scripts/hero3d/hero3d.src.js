/* Page & Pawn · hero 3D centrepiece. Source for js/hero3d.js (bundled with three.js, see scripts/hero3d/README.md).
   Loads assets/models/hero-box.glb into a transparent canvas that sits where the hero cutout poster is, then swaps the poster for it.
   The box sways by itself, tips with the page scroll, and (mouse and pen only, set from js/motion.js) turns a little toward the pointer, eased so it never snaps. It is the one object on the site that follows the cursor, by the owner's request. Renders only while the hero is on screen and the tab is visible.
   Hard rules from the site: no shadows (nothing blurred), no reduced-motion animation (the loader never starts this), 60 fps (pixel ratio capped, one draw per frame, no layout reads). */
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, Box3, Vector3, SRGBColorSpace, MathUtils } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const BASE = { pitch: 1.02, yaw: -0.42 };   // resting pose: lid tipped toward the viewer, turned a little to the left

function start({ canvas, url, onReady, still }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!still });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const cam = new PerspectiveCamera(26, 4 / 3, 0.05, 20);
  scene.add(new HemisphereLight(0xfff4e2, 0x8a6a4c, 1.55));
  const key = new DirectionalLight(0xfff1dc, 2.4); key.position.set(-1.2, 2.2, 1.8); scene.add(key);
  const fill = new DirectionalLight(0xdfe8ff, 0.6); fill.position.set(2, 0.3, 1); scene.add(fill);

  const pivot = new Group(); scene.add(pivot);
  let radius = 0.25, w = 0, h = 0, ready = false, on = true, vis = true, raf = 0, scroll = 0, t0 = performance.now(), last = t0;
  let tx = 0, ty = 0, px = 0, py = 0;           // pointer target and eased value, -1 to 1 across the viewport

  const fit = () => {                        // camera distance so the whole box fits the canvas, whatever its shape
    const halfV = Math.tan(MathUtils.degToRad(cam.fov / 2)), halfH = halfV * cam.aspect;
    cam.position.set(0, 0, (radius * 0.86) / Math.sin(Math.atan(Math.min(halfV, halfH))));
    cam.lookAt(0, 0, 0);
  };
  const size = () => {
    const r = { width: canvas.clientWidth, height: canvas.clientHeight }; if (!r.width) return;   // layout size, so a rotated or scaled parent (the carousel card) does not distort it
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2);
    w = Math.round(r.width * dpr); h = Math.round(r.height * dpr);
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix(); fit();
  };

  const draw = (now) => {
    raf = 0;
    if (!ready || !on || !vis) return;
    const t = (now - t0) / 1000, dt = Math.min((now - last) / 1000, 0.05); last = now;
    const k = 1 - Math.exp(-dt * 5);              // frame-rate independent easing
    px += (tx - px) * k; py += (ty - py) * k;
    const tip = Math.min(scroll / Math.max(innerHeight, 1), 1.2);          // scroll tips the box toward flat
    pivot.rotation.set(BASE.pitch - tip * 0.5 + Math.sin(t * 0.6) * 0.035 + py * 0.22, BASE.yaw + Math.sin(t * 0.38) * 0.3 + tip * 0.25 + px * 0.5, 0, "YXZ");
    pivot.position.y = Math.sin(t * 0.8) * 0.006;
    renderer.render(scene, cam);
    raf = requestAnimationFrame(draw);
  };
  const kick = () => { if (!raf && ready && on && vis) raf = requestAnimationFrame(draw); };

  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  loader.load(url, g => {
    const m = g.scene, box = new Box3().setFromObject(m), c = box.getCenter(new Vector3());
    m.position.sub(c); pivot.add(m);
    radius = box.getSize(new Vector3()).length() / 2;
    ready = true; last = performance.now(); size();
    pivot.rotation.set(BASE.pitch, BASE.yaw, 0, "YXZ"); renderer.render(scene, cam);   // first frame is the resting pose, the same one the poster shows
    onReady && onReady();
    kick();
  }, undefined, () => { /* the poster simply stays */ });

  new ResizeObserver(() => { size(); if (ready) renderer.render(scene, cam); }).observe(canvas);
  document.addEventListener("visibilitychange", () => { vis = !document.hidden; kick(); });
  renderer.domElement.addEventListener("webglcontextlost", e => { e.preventDefault(); on = false; });
  return {
    setScroll(y) { scroll = y; },
    setPointer(x, y) { tx = x; ty = y; },
    setActive(v) { on = v; kick(); },
    still(wpx, hpx) {                         // transparent PNG of the resting pose (used once to make the poster)
      renderer.setSize(wpx, hpx, false); cam.aspect = wpx / hpx; cam.updateProjectionMatrix(); fit();
      pivot.rotation.set(BASE.pitch, BASE.yaw, 0, "YXZ"); pivot.position.y = 0; renderer.render(scene, cam);
      return canvas.toDataURL("image/png");
    }
  };
}

window.PPHero3D = { start };

// 3D CINEMA CAMERA RIG — built entirely in code (no model file to download).
// Loaded only when the Vision section is near the screen.
// Scroll progress (0 → 1) moves the view through three poses, one per principle.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const ACCENT = 0xcc5500;

// One pose per principle: where the viewer orbits to, and what it looks at.
// az = angle around the rig (0 = straight at the lens), el = height, r = distance
const POSES = [
    { az: 0.32, el: 0.1, r: 3.6, target: new THREE.Vector3(0, 0.05, 1.3) }, // 01 the lens — "the eye"
    { az: 0.95, el: 0.32, r: 6.6, target: new THREE.Vector3(0, 0.15, 0.45) }, // 02 the full rig
    { az: 1.85, el: 0.16, r: 4.0, target: new THREE.Vector3(0.25, -0.2, 0.9) }, // 03 craft: follow focus + detail
];

type Opts = { still?: boolean };

export function createCameraRig(host: HTMLElement, getProgress: () => number, opts: Opts = {}) {
    let renderer: THREE.WebGLRenderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
        return; // no WebGL: the dark panel simply stays as a backdrop
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    // ── Lights ──
    const key = new THREE.DirectionalLight(0xffe4c8, 2.4);
    key.position.set(4, 5, 6);
    const rim = new THREE.DirectionalLight(ACCENT, 4);
    rim.position.set(-5, 2.5, -4);
    const fill = new THREE.HemisphereLight(0xfff1e0, 0x0a0908, 0.35);
    scene.add(key, rim, fill);

    // ── Materials ──
    const mat = {
        body: new THREE.MeshStandardMaterial({ color: 0x1a1816, roughness: 0.55, metalness: 0.35 }),
        metal: new THREE.MeshStandardMaterial({ color: 0x34302c, roughness: 0.3, metalness: 0.9 }),
        rubber: new THREE.MeshStandardMaterial({ color: 0x0e0d0c, roughness: 0.92, metalness: 0 }),
        accent: new THREE.MeshStandardMaterial({ color: ACCENT, roughness: 0.4, metalness: 0.3 }),
        glass: new THREE.MeshStandardMaterial({ color: 0x06080c, roughness: 0.04, metalness: 1 }),
        coat: new THREE.MeshStandardMaterial({
            color: 0x1b0f2a,
            roughness: 0.1,
            metalness: 0.8,
            emissive: 0x2a1240,
            emissiveIntensity: 0.35,
        }),
        tally: new THREE.MeshStandardMaterial({ color: 0xff3b1f, emissive: 0xff3b1f, emissiveIntensity: 2 }),
    };

    const rig = new THREE.Group();
    scene.add(rig);

    const add = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = rig) => {
        const mesh = new THREE.Mesh(geo, m);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
    };
    // Cylinder lying along the Z axis (lens direction)
    const tubeZ = (r: number, len: number, m: THREE.Material, z: number, x = 0, y = 0, seg = 48) => {
        const mesh = add(new THREE.CylinderGeometry(r, r, len, seg), m, x, y, z);
        mesh.rotation.x = Math.PI / 2;
        return mesh;
    };

    // Body
    add(new RoundedBoxGeometry(1.05, 1.1, 1.5, 5, 0.09), mat.body, 0, 0, 0);
    add(new THREE.BoxGeometry(0.02, 0.06, 1.2), mat.accent, 0.535, 0.32, 0); // orange side stripe
    add(new THREE.BoxGeometry(0.02, 0.06, 1.2), mat.accent, -0.535, 0.32, 0);
    add(new THREE.BoxGeometry(0.015, 0.34, 0.5), mat.glass, -0.53, -0.08, 0.15); // side display
    add(new THREE.SphereGeometry(0.035, 16, 16), mat.tally, 0.35, 0.47, 0.76); // tally light

    // Battery on the back
    add(new RoundedBoxGeometry(0.9, 0.75, 0.32, 4, 0.05), mat.rubber, 0, -0.05, -0.92);
    add(new THREE.BoxGeometry(0.91, 0.06, 0.33), mat.accent, 0, 0.2, -0.92);

    // Lens: mount, barrel, focus ridges, front element
    tubeZ(0.37, 0.12, mat.metal, 0.81);
    tubeZ(0.38, 0.035, mat.accent, 0.885);
    tubeZ(0.31, 1.0, mat.body, 1.4);
    for (let z = 1.0; z <= 1.5; z += 0.055) tubeZ(0.33, 0.028, mat.rubber, z, 0, 0, 40);
    tubeZ(0.335, 0.03, mat.accent, 1.68);
    tubeZ(0.36, 0.14, mat.metal, 1.88);
    add(new THREE.CircleGeometry(0.3, 64), mat.glass, 0, 0, 1.952);
    add(new THREE.CircleGeometry(0.15, 48), mat.coat, 0, 0, 1.954);
    add(new THREE.TorusGeometry(0.22, 0.008, 8, 64), mat.metal, 0, 0, 1.953);

    // Matte box (open square frustum) + top flag
    const mbGeo = new THREE.CylinderGeometry(0.82, 0.5, 0.55, 4, 1, true);
    mbGeo.rotateX(Math.PI / 2);
    mbGeo.rotateZ(Math.PI / 4);
    const matteMat = mat.body.clone();
    matteMat.side = THREE.DoubleSide;
    add(mbGeo, matteMat, 0, 0, 2.24);
    const flag = add(new THREE.BoxGeometry(1.16, 0.02, 0.5), mat.body, 0, 0.6, 2.62);
    flag.rotation.x = -0.18;

    // Rods + brackets + baseplate
    tubeZ(0.035, 2.6, mat.metal, 0.85, 0.2, -0.66, 20);
    tubeZ(0.035, 2.6, mat.metal, 0.85, -0.2, -0.66, 20);
    add(new RoundedBoxGeometry(0.95, 0.09, 1.35, 3, 0.03), mat.metal, 0, -0.6, -0.1);
    add(new THREE.BoxGeometry(0.56, 0.12, 0.12), mat.body, 0, -0.66, 1.98);

    // Follow focus (right side) with orange knob and gear
    add(new RoundedBoxGeometry(0.18, 0.34, 0.24, 3, 0.03), mat.body, 0.47, -0.38, 1.28);
    const gear = add(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 24), mat.metal, 0.36, -0.22, 1.28);
    gear.rotation.z = Math.PI / 2;
    const knob = add(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 40), mat.accent, 0.61, -0.38, 1.28);
    knob.rotation.z = Math.PI / 2;
    const knobRim = add(new THREE.TorusGeometry(0.13, 0.012, 8, 40), mat.metal, 0.66, -0.38, 1.28);
    knobRim.rotation.y = Math.PI / 2;

    // Top handle
    add(new RoundedBoxGeometry(0.15, 0.12, 1.25, 3, 0.05), mat.rubber, 0, 0.92, 0.1);
    add(new THREE.BoxGeometry(0.1, 0.28, 0.1), mat.metal, 0, 0.7, -0.4);
    add(new THREE.BoxGeometry(0.1, 0.28, 0.1), mat.metal, 0, 0.7, 0.6);

    // Viewfinder (top left, rear)
    tubeZ(0.1, 0.5, mat.body, -0.55, -0.48, 0.78);
    tubeZ(0.115, 0.12, mat.rubber, -0.86, -0.48, 0.78);
    add(new THREE.BoxGeometry(0.06, 0.2, 0.06), mat.metal, -0.4, 0.62, -0.4);

    // Monitor on an arm (left side, angled toward the viewer) with a live-looking screen
    const monitor = new THREE.Group();
    monitor.position.set(-0.98, 0.62, 0.55);
    monitor.rotation.y = -0.55;
    rig.add(monitor);
    add(new THREE.BoxGeometry(0.42, 0.05, 0.05), mat.metal, 0.3, -0.05, -0.05, monitor);
    add(new RoundedBoxGeometry(0.85, 0.54, 0.07, 3, 0.03), mat.body, 0, 0.12, 0, monitor);
    const screenTex = screenTexture();
    const screen = add(
        new THREE.PlaneGeometry(0.78, 0.47),
        new THREE.MeshStandardMaterial({ map: screenTex, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 0.9, roughness: 0.3 }),
        0,
        0.12,
        0.037,
        monitor,
    );
    screen.name = 'screen';

    // Soft shadow on the "floor"
    const shadow = add(
        new THREE.PlaneGeometry(4.2, 4.2),
        new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
        0,
        -1.05,
        0.6,
        scene,
    );
    shadow.rotation.x = -Math.PI / 2;

    // Centre the rig around the origin
    rig.position.set(0, 0.05, -0.45);

    // ── Size ──
    const resize = () => {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(host);
    resize();

    // ── Pointer parallax (subtle) ──
    const pointer = { x: 0, y: 0 };
    host.parentElement?.addEventListener('pointermove', (e) => {
        const r = host.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    host.parentElement?.addEventListener('pointerleave', () => (pointer.x = pointer.y = 0));

    // ── Pose blending ──
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const poseAt = (p: number) => {
        const seg = Math.min(POSES.length - 2, Math.floor(p * (POSES.length - 1)));
        const t = smooth(Math.min(1, Math.max(0, p * (POSES.length - 1) - seg)));
        const a = POSES[seg];
        const b = POSES[seg + 1];
        return {
            az: a.az + (b.az - a.az) * t,
            el: a.el + (b.el - a.el) * t,
            r: a.r + (b.r - a.r) * t,
            target: a.target.clone().lerp(b.target, t),
        };
    };

    const cur = { ...poseAt(0) };
    const pos = new THREE.Vector3();
    let visible = true;
    new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true)).observe(host);

    let last = performance.now();
    const tick = (now = performance.now()) => {
        requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible) return;
        const t = now / 1000;
        const goal = poseAt(Math.min(1, Math.max(0, getProgress())));
        const k = 1 - Math.exp(-dt * 4.5);
        cur.az += (goal.az + pointer.x * 0.12 - cur.az) * k;
        cur.el += (goal.el - pointer.y * 0.06 - cur.el) * k;
        cur.r += (goal.r - cur.r) * k;
        cur.target.lerp(goal.target, k);

        pos.set(
            cur.target.x + cur.r * Math.sin(cur.az) * Math.cos(cur.el),
            cur.target.y + cur.r * Math.sin(cur.el),
            cur.target.z + cur.r * Math.cos(cur.az) * Math.cos(cur.el),
        );
        camera.position.copy(pos);
        camera.lookAt(cur.target);

        if (!opts.still) {
            rig.position.y = 0.05 + Math.sin(t * 0.9) * 0.025; // gentle float
            rig.rotation.z = Math.sin(t * 0.6) * 0.01;
            knob.rotation.x = t * 0.6; // focus knob turning
            gear.rotation.x = -t * 0.9;
        }
        renderer.render(scene, camera);
    };
    tick();
}

// Monitor image: frame lines, REC, timecode — drawn on a canvas, no image file
function screenTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 310;
    const g = c.getContext('2d')!;
    const grad = g.createLinearGradient(0, 0, 512, 310);
    grad.addColorStop(0, '#2b1a10');
    grad.addColorStop(0.55, '#140d09');
    grad.addColorStop(1, '#3a1d0a');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 310);
    // a soft "subject" glow
    const sun = g.createRadialGradient(330, 150, 4, 330, 150, 150);
    sun.addColorStop(0, 'rgba(244,162,97,0.85)');
    sun.addColorStop(1, 'rgba(244,162,97,0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, 512, 310);
    // 2.39:1 frame lines
    g.fillStyle = 'rgba(0,0,0,0.55)';
    g.fillRect(0, 0, 512, 48);
    g.fillRect(0, 262, 512, 48);
    g.strokeStyle = 'rgba(237,230,218,0.35)';
    g.lineWidth = 1;
    g.strokeRect(24, 56, 464, 198);
    g.font = '600 18px monospace';
    g.fillStyle = '#ff3b1f';
    g.beginPath();
    g.arc(30, 25, 7, 0, Math.PI * 2);
    g.fill();
    g.fillText('REC', 44, 31);
    g.fillStyle = '#ede6da';
    g.fillText('00:01:24:12', 360, 31);
    g.font = '15px monospace';
    g.fillStyle = 'rgba(237,230,218,0.8)';
    g.fillText('ISO 800   5600K   T2.0   180°', 24, 290);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function shadowTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0,0,0,0.65)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
}
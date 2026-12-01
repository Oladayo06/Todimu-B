// TURNTABLE — a real camera that turns as you scroll.
// Plays a numbered photo sequence (frame-01.webp, frame-02.webp, …) on a canvas,
// picking the frame from scroll progress, like Apple's product pages.

type Cfg = { folder: string; count: number; ext: string; fit?: 'contain' | 'cover' };

export function createTurntable(host: HTMLElement, getProgress: () => number, cfg: Cfg) {
    const canvas = document.createElement('canvas');
    canvas.className = 'turntable';
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pad = String(cfg.count).length < 2 ? 2 : String(cfg.count).length;
    const src = (i: number) => `${cfg.folder}frame-${String(i + 1).padStart(pad, '0')}.${cfg.ext}`;
    const frames: HTMLImageElement[] = new Array(cfg.count);
    const loaded: boolean[] = new Array(cfg.count).fill(false);

    // Load the first frame straight away, then the rest in the background
    const load = (i: number) =>
        new Promise<void>((resolve) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => {
                loaded[i] = true;
                resolve();
            };
            img.onerror = () => resolve();
            img.src = src(i);
            frames[i] = img;
        });
    load(0).then(() => {
        draw(0);
        // Load every other frame first, then fill the gaps, so scrubbing works early
        const order = [...Array(cfg.count).keys()].slice(1);
        order.sort((a, b) => (a % 2) - (b % 2));
        order.forEach((i) => load(i));
    });

    // Nearest frame that has finished loading
    const nearest = (i: number) => {
        for (let d = 0; d < cfg.count; d++) {
            if (loaded[i - d]) return i - d;
            if (loaded[i + d]) return i + d;
        }
        return -1;
    };

    let w = 0;
    let h = 0;
    const resize = () => {
        const dpr = Math.min(devicePixelRatio, 2);
        w = host.clientWidth;
        h = host.clientHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawn = -1;
    };
    new ResizeObserver(resize).observe(host);

    let drawn = -1;
    const draw = (i: number) => {
        const k = nearest(i);
        if (k < 0 || k === drawn || !w) return;
        const img = frames[k];
        const ratio = img.naturalWidth / img.naturalHeight;
        // Fit into the area above the panel's caption (bottom ~110px), with a little air
        const areaH = Math.max(h * 0.6, h - 110);
        const fitW = cfg.fit === 'cover' ? Math.max(w, areaH * ratio) : Math.min(w * 0.96, areaH * ratio);
        const fitH = fitW / ratio;
        const x = (w - fitW) / 2;
        const y = Math.max(8, (areaH - fitH) / 2 + 8);
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, x, y, fitW, fitH);
        // Feather the photo's edges so it melts into the dark panel (no visible box)
        ctx.globalCompositeOperation = 'destination-in';
        const fx = ctx.createLinearGradient(x, 0, x + fitW, 0);
        fx.addColorStop(0, 'rgba(0,0,0,0)');
        fx.addColorStop(0.2, '#000');
        fx.addColorStop(0.8, '#000');
        fx.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fx;
        ctx.fillRect(0, 0, w, h);
        const fy = ctx.createLinearGradient(0, y, 0, y + fitH);
        fy.addColorStop(0, 'rgba(0,0,0,0)');
        fy.addColorStop(0.16, '#000');
        fy.addColorStop(0.84, '#000');
        fy.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fy;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
        drawn = k;
    };

    // Ease toward the target frame so the turn feels smooth, not steppy
    let pos = 0;
    let visible = true;
    new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true)).observe(host);
    const tick = () => {
        requestAnimationFrame(tick);
        if (!visible) return;
        const target = Math.min(1, Math.max(0, getProgress())) * (cfg.count - 1);
        pos += (target - pos) * 0.18;
        draw(Math.round(pos));
    };
    resize();
    tick();
}
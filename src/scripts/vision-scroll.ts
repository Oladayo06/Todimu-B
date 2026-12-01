// VISION: highlights the principle in view, moves the 3D camera with scroll,
// and shows a photo that follows the cursor when hovering a principle.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initVision() {
    const list = document.querySelector<HTMLElement>('[data-vision-steps]');
    const host = document.querySelector<HTMLElement>('[data-vision-canvas]');
    if (!list || !host) return;

    const steps = Array.from(list.querySelectorAll<HTMLElement>('[data-step]'));
    const dots = Array.from(document.querySelectorAll<HTMLElement>('.stage__dots i'));
    const countEl = document.querySelector<HTMLElement>('[data-vision-count]');
    const titleEl = document.querySelector<HTMLElement>('[data-vision-title]');
    const titles: string[] = JSON.parse(document.querySelector('[data-vision-titles]')?.textContent || '[]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Active principle ──
    let active = 0;
    const setActive = (i: number) => {
        if (i === active) return;
        active = i;
        steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
        dots.forEach((d, k) => d.classList.toggle('is-on', k <= i));
        if (countEl) countEl.textContent = `Principle ${i + 1} of ${steps.length}`;
        if (titleEl) {
            gsap.fromTo(titleEl, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
            titleEl.textContent = titles[i] ?? '';
        }
    };
    steps.forEach((step, i) =>
        ScrollTrigger.create({
            trigger: step,
            start: 'top 60%',
            end: 'bottom 60%',
            onToggle: (self) => self.isActive && setActive(i),
        }),
    );

    // ── Scroll progress through the list → camera pose (0 → 1) ──
    let progress = 0;
    ScrollTrigger.create({
        trigger: list,
        start: 'top 65%',
        end: 'bottom 70%',
        onUpdate: (self) => (progress = self.progress),
    });

    // ── Camera: real turntable photos if set in site.ts, otherwise the 3D rig ──
    // Either one only loads when the section is close to the screen.
    const ttCount = Number(host.dataset.ttCount || 0);
    const hasWebGL = (() => {
        try {
            const c = document.createElement('canvas');
            return !!(c.getContext('webgl2') || c.getContext('webgl'));
        } catch {
            return false;
        }
    })();
    if (ttCount > 0 || hasWebGL) {
        const io = new IntersectionObserver(
            async (entries) => {
                if (!entries.some((e) => e.isIntersecting)) return;
                io.disconnect();
                if (ttCount > 0) {
                    const { createTurntable } = await import('./turntable');
                    createTurntable(host, () => progress, {
                        folder: host.dataset.ttFolder || '/media/turntable/',
                        count: ttCount,
                        ext: host.dataset.ttExt || 'webp',
                    });
                } else {
                    const { createCameraRig } = await import('./camera-rig');
                    createCameraRig(host, () => progress, { still: reduced });
                }
            },
            { rootMargin: '600px 0px' },
        );
        io.observe(host);
    }

    // ── Hover photo that follows the cursor (mouse/trackpad only) ──
    const preview = document.querySelector<HTMLElement>('[data-vision-preview]');
    if (!preview || !matchMedia('(hover: hover) and (min-width: 901px)').matches) return;
    const imgs = Array.from(preview.querySelectorAll<HTMLElement>('[data-preview]'));
    const moveX = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3' });
    const moveY = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3' });
    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    preview.style.transform = '';

    steps.forEach((step, i) => {
        const card = step.querySelector<HTMLElement>('.step__card');
        if (!card) return;
        card.addEventListener('pointerenter', (e) => {
            gsap.set(preview, { x: e.clientX + 160, y: e.clientY });
            imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
            preview.classList.add('is-on');
        });
        card.addEventListener('pointermove', (e) => {
            moveX(e.clientX + 160);
            moveY(e.clientY);
        });
        card.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
    });
}
// HERO SCROLL STORY
// Pins the hero and, as you scroll, switches each chapter's text and
// cross-fades its picture (like the G.A.D. perfume site).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initHeroStory() {
    const section = document.querySelector<HTMLElement>('[data-hero-story]');
    const pin = section?.querySelector<HTMLElement>('[data-hero-pin]');
    if (!section || !pin) return;
    // Reduced motion: keep the normal, unpinned hero
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chapters = Array.from(section.querySelectorAll<HTMLElement>('[data-chapter]'));
    const ticks = Array.from(section.querySelectorAll<HTMLElement>('.hero__ticks i'));
    const no = section.querySelector<HTMLElement>('[data-hero-no]');
    const label = section.querySelector<HTMLElement>('[data-hero-label]');
    const card = section.querySelector<HTMLElement>('[data-hero-card]');
    const skip = section.querySelector<HTMLButtonElement>('[data-hero-skip]');
    const labels: string[] = JSON.parse(section.querySelector('[data-hero-labels]')?.textContent || '[]');
    const slides = Array.from(section.querySelectorAll<HTMLElement>('[data-slide]'));
    const count = chapters.length;

    document.documentElement.classList.add('hero-story');

    let current = -1;
    const setChapter = (i: number) => {
        if (i === current) return;
        current = i;
        chapters.forEach((c, k) => {
            const on = k === i;
            c.classList.toggle('is-active', on);
            c.setAttribute('aria-hidden', String(!on));
        });
        slides.forEach((sl, k) => sl.classList.toggle('is-active', k === i));
        ticks.forEach((t, k) => t.classList.toggle('is-on', k <= i));
        if (no) no.textContent = String(i).padStart(2, '0');
        if (label) label.textContent = labels[i] ?? '';
        card?.classList.toggle('is-away', i > 0);
    };
    setChapter(0);

    // Each chapter gets about 80% of a screen of scrolling
    const st = ScrollTrigger.create({
        trigger: section,
        pin,
        start: 'top top',
        end: () => `+=${Math.round(innerHeight * 0.8 * count)}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
            const p = self.progress;
            setChapter(Math.min(count - 1, Math.floor(p * count + 0.0001)));
        },
    });

    // Skip straight past the story
    skip?.addEventListener('click', () => {
        window.scrollTo({ top: st.end + 2, behavior: 'instant' as ScrollBehavior });
    });

    // Images and fonts change the page height: recalculate once loaded
    addEventListener('load', () => ScrollTrigger.refresh());
}
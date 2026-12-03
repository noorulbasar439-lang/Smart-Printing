/**
 * Smart Printing — GSAP Scroll & Interaction Orchestrator
 * Uses compositor-only properties (transform, opacity) and respects prefers-reduced-motion.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    initCounterStaticValues();
    return;
  }

  // Hero entrance
  const heroItems = document.querySelectorAll('[data-hero-animate]');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // Hero background subtle parallax
  const heroBg = document.querySelector<HTMLElement>('[data-hero-parallax]');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Scroll-triggered section headers & editorial blocks
  const revealBlocks = document.querySelectorAll<HTMLElement>('[data-animate="reveal"]');
  revealBlocks.forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.72,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 93%',
        once: true,
      },
    });
  });

  // Staggered card grids
  const gridContainers = document.querySelectorAll<HTMLElement>('[data-stagger-grid]');
  gridContainers.forEach((grid) => {
    const cards = grid.querySelectorAll<HTMLElement>('[data-animate="card"]');
    if (cards.length === 0) return;

    gsap.from(cards, {
      y: 24,
      opacity: 0,
      duration: 0.62,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: grid,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // Animated Business Counters
  const counters = document.querySelectorAll<HTMLElement>('[data-counter-target]');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.counterTarget || 0);
    const suffix = counter.dataset.counterSuffix || '';
    const state = { val: 0 };

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: target,
          duration: 1.35,
          ease: 'power2.out',
          onUpdate: () => {
            counter.textContent = `${Math.round(state.val)}${suffix}`;
          },
        });
      },
    });
  });

  initCardTilt();

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export function animateFilteredCards(container: HTMLElement): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = container.querySelectorAll<HTMLElement>('.product-card');
  if (cards.length === 0) return;

  gsap.fromTo(
    cards,
    { y: 16, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.42,
      stagger: 0.035,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
}

function initCounterStaticValues(): void {
  document.querySelectorAll<HTMLElement>('[data-counter-target]').forEach((counter) => {
    const target = counter.dataset.counterTarget || '0';
    const suffix = counter.dataset.counterSuffix || '';
    counter.textContent = `${target}${suffix}`;
  });
}

export function initCardTilt(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll<HTMLElement>('[data-tilt="true"]');
  cards.forEach((card) => {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {
        rotateY: x * 4.5,
        rotateX: -y * 4.5,
        transformPerspective: 900,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    });
  });
}

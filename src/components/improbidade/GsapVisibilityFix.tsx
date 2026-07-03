'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ensures GSAP ScrollTrigger animations fire reliably in Next.js.
 * - Refreshes ScrollTrigger after hydration (fixes position miscalculation)
 * - Handles background-tab visibility changes
 * - Failsafe sweep: force-completes stuck animations (opacity 0 OR frozen mid-tween)
 */
export default function GsapVisibilityFix() {
  useEffect(() => {
    // 1) Refresh ScrollTrigger after hydration settles (images, fonts, layout shifts)
    const refresh1 = setTimeout(() => ScrollTrigger.refresh(), 300);
    const refresh2 = setTimeout(() => ScrollTrigger.refresh(), 1000);
    const refresh3 = setTimeout(() => ScrollTrigger.refresh(), 2000);

    const selectors = [
      '.about-title', '.about-text', '.about-info', '.about-objetivo', '.audience-card',
      '.alvo-header > *', '.alvo-pill',
      '.diff-header', '.diff-card', '.prog-day', '.prog-module',
      '.speaker-card',
      '.folder-anim',
      '.loc-label', '.loc-title', '.loc-desc', '.loc-card', '.loc-phone', '.loc-map',
      '.test-header', '.test-card',
      '.inst-title', '.inst-logo',
      '.gallery-title', '.gallery-photo',
      '.inv-header', '.inv-card', '.inv-payment', '.inv-faq',
      '.kit-text > *', '.kit-check', '.kit-image',
      '.footer-logo', '.footer-contact',
    ];

    // Force-complete any ScrollTrigger animation that is stuck (never fired,
    // or frozen mid-tween by background tab / HMR / heavy main thread)
    const sweep = () => {
      ScrollTrigger.getAll().forEach((st) => {
        const anim = st.animation;
        if (anim && anim.progress() < 1 && !anim.isActive()) {
          anim.progress(1);
        }
      });
      // Also catch orphaned elements left semi-transparent by killed gsap.from() tweens
      selectors.forEach((sel) => {
        document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
          const style = window.getComputedStyle(el);
          const opacity = parseFloat(style.opacity);
          // Only touch elements gsap has inlined styles on (never design opacities)
          const gsapTouched = el.style.opacity !== '' || el.style.transform !== '' || el.style.visibility !== '';
          if (gsapTouched && opacity < 0.99 && !gsap.isTweening(el)) {
            gsap.to(el, { autoAlpha: 1, y: 0, scale: 1, x: 0, rotateX: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
          }
        });
      });
    };

    // Run the sweep periodically — cheap, and guarantees nothing stays stuck
    const firstSweep = setTimeout(sweep, 4000);
    const interval = setInterval(sweep, 3000);

    // 3) Handle tab visibility changes (background-tab animation freeze)
    let wasHidden = document.hidden;
    const handleVisibilityChange = () => {
      if (wasHidden && !document.hidden) {
        // Tab just became visible
        gsap.globalTimeline.getChildren(true, true, false).forEach((tween) => {
          if (!tween.isActive() && tween.progress() < 1 && tween.progress() > 0) {
            tween.progress(1);
          }
        });
        ScrollTrigger.refresh();
        sweep();
      }
      wasHidden = document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearTimeout(refresh1);
      clearTimeout(refresh2);
      clearTimeout(refresh3);
      clearTimeout(firstSweep);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return null;
}

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let mm: gsap.MatchMedia | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let modalObserver: MutationObserver | null = null;
let menuObserver: MutationObserver | null = null;
let modalEl: HTMLDialogElement | null = null;
let statsObserver: IntersectionObserver | null = null;
let isInitialized = false;

/**
 * Checks whether either the lead modal or mobile menu sheet is currently open,
 * and halts or resumes Lenis smooth scrolling accordingly.
 */
function updateScrollLockState() {
  if (!lenis) return;

  const modal = document.getElementById('lead-modal') as HTMLDialogElement | null;
  const menuSheet = document.getElementById('mobile-menu-sheet');

  const isModalOpen = modal ? modal.hasAttribute('open') : false;
  const isMenuOpen = menuSheet ? menuSheet.getAttribute('aria-hidden') === 'false' : false;

  if (isModalOpen || isMenuOpen) {
    lenis.stop();
  } else {
    lenis.start();
  }
}

/**
 * Rolls numbers in elements with [data-stat-counter] from 0 to their target value over 1.4s.
 * Final value is preserved immediately under prefers-reduced-motion.
 */
function runStatCounters(container: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // Leave final static values untouched
  }

  const counters = container.querySelectorAll<HTMLElement>('[data-stat-counter]');
  if (!counters.length) return;

  // Skip if already animated
  if (Array.from(counters).every((el) => el.getAttribute('data-counted') === 'true')) {
    return;
  }

  // Zero out the counters
  counters.forEach((el) => {
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const valSpan = el.querySelector<HTMLElement>('.counter-val') || el;
    valSpan.textContent = `${prefix}${decimals > 0 ? (0).toFixed(decimals) : '0'}${suffix}`;
  });

  const duration = 1400; // Exact 1.4s requirement
  const startTime = performance.now();

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth out-expo easing
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

    counters.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const valSpan = el.querySelector<HTMLElement>('.counter-val') || el;

      const currentVal = target * ease;
      const formatted =
        decimals > 0
          ? currentVal.toFixed(decimals)
          : Math.round(currentVal).toLocaleString('en-IN');

      valSpan.textContent = `${prefix}${formatted}${suffix}`;
    });

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counters.forEach((el) => el.setAttribute('data-counted', 'true'));
    }
  };

  requestAnimationFrame(step);
}

/**
 * Initializes Lenis smooth scrolling, GSAP ScrollTrigger reveals,
 * Marquee velocity skew, stats count-up, and ghost words drift
 * within a prefers-reduced-motion: no-preference matchMedia context.
 */
export function initMotion() {
  if (isInitialized) return;
  isInitialized = true;

  // Destroy any existing instances prior to re-initializing
  if (mm) {
    mm.revert();
    mm = null;
  }

  // Signal that GSAP motion is active to prevent CSS animation conflicts
  document.documentElement.classList.add('js-motion-active');

  // 1. Stats strip count-up: triggers once when 60% visible
  const statsStrip = document.querySelector<HTMLElement>('.glass-strip');
  if (statsStrip) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Do nothing: final values remain immediately displayed
    } else {
      statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
              runStatCounters(statsStrip);
              statsObserver?.disconnect();
              statsObserver = null;
            }
          });
        },
        { threshold: 0.6 }
      );
      statsObserver.observe(statsStrip);
    }
  }

  mm = gsap.matchMedia();

  // Run animations strictly when user has no preference for reduced motion
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 2. Initialize Lenis Smooth Scroll
    lenis = new Lenis({
      duration: 1.15,
      autoRaf: false,
    });

    // Synchronize Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis RAF exclusively from GSAP's synchronized ticker
    tickerCallback = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // 3. Set up Modal & Mobile Menu Scroll Lock observers
    modalEl = document.getElementById('lead-modal') as HTMLDialogElement | null;
    const menuSheet = document.getElementById('mobile-menu-sheet');

    if (modalEl) {
      modalObserver = new MutationObserver(updateScrollLockState);
      modalObserver.observe(modalEl, { attributes: true, attributeFilter: ['open'] });
      modalEl.addEventListener('close', updateScrollLockState);
    }

    if (menuSheet) {
      menuObserver = new MutationObserver(updateScrollLockState);
      menuObserver.observe(menuSheet, { attributes: true, attributeFilter: ['class', 'aria-hidden'] });
    }

    // 4. Hero Parallax (Synchronized with Lenis & ScrollTrigger)
    const heroEl = document.getElementById('hero');

    if (heroEl) {
      // L0 background: scale 1 to 1.18, moves down 12%, dims to 60%
      gsap.fromTo(
        '.hero-l0',
        { scale: 1, yPercent: 0, opacity: 1, transformOrigin: 'center top' },
        {
          scale: 1.18,
          yPercent: 12,
          opacity: 0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      // L1 ambient glow: moves up 18%
      gsap.fromTo(
        '.hero-l1',
        { yPercent: 0 },
        {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      // L2 foreground content: moves up 8% and fades in the last 40% (progress 0.6 -> 1.0)
      const l2Timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      l2Timeline.fromTo(
        '.hero-l2',
        { yPercent: 0 },
        { yPercent: -8, ease: 'none' },
        0
      );

      l2Timeline.fromTo(
        '.hero-l2',
        { opacity: 1 },
        { opacity: 0, ease: 'power1.in' },
        0.6
      );
    }

    // 5. ScrollTrigger reveals for [data-reveal] elements
    // (clip-path wipe 800ms, inner image scale 1.2 to 1)
    const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
    revealEls.forEach((el) => {
      const innerImg = el.querySelector<HTMLElement>('img');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });

      tl.fromTo(
        el,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.8,
          ease: 'power3.out',
        },
        0
      );

      if (innerImg) {
        tl.fromTo(
          innerImg,
          { scale: 1.2 },
          {
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          0
        );
      }
    });

    // 6. Masked line reveals for h2 headings
    const headings = document.querySelectorAll<HTMLElement>('section:not(#hero) h2');
    headings.forEach((heading) => {
      let maskInner = heading.querySelector<HTMLElement>('.h2-masked-inner');
      if (!maskInner) {
        maskInner = document.createElement('span');
        maskInner.className = 'h2-masked-inner block';
        maskInner.innerHTML = heading.innerHTML;
        heading.innerHTML = '';
        heading.style.overflow = 'hidden';
        heading.appendChild(maskInner);
      }

      gsap.fromTo(
        maskInner,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    // 7. ScrollTrigger Velocity Effect on Marquee (desktop, fine pointer only)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const marqueeVelocityEl = document.querySelector<HTMLElement>('.marquee-velocity');
    const marqueeTracks = document.querySelectorAll<HTMLElement>('.marquee-track');

    if (marqueeVelocityEl && isFinePointer) {
      const clampSkew = gsap.utils.clamp(-2, 2);
      const skewSetter = gsap.quickTo(marqueeVelocityEl, 'skewX', { duration: 0.35, ease: 'power2.out' });
      let resetTimeout: ReturnType<typeof setTimeout> | null = null;

      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity();
          // Skew up to 2 degrees in direction of scroll velocity
          const skew = clampSkew(v / -300);
          skewSetter(skew);

          // Speed up marquee playback rate with scroll velocity
          const absV = Math.abs(v);
          const speedMultiplier = 1 + Math.min(absV / 300, 3.5);

          marqueeTracks.forEach((track) => {
            const anims = track.getAnimations?.();
            if (anims && anims.length > 0) {
              anims.forEach((anim) => {
                anim.playbackRate = speedMultiplier;
              });
            }
          });

          if (resetTimeout) clearTimeout(resetTimeout);
          resetTimeout = setTimeout(() => {
            skewSetter(0);
            marqueeTracks.forEach((track) => {
              const anims = track.getAnimations?.();
              if (anims && anims.length > 0) {
                anims.forEach((anim) => {
                  anim.playbackRate = 1;
                });
              }
            });
          }, 120);
        },
      });
    }

    // 8. Outlined Ghost Words Horizontal Drift across their section
    const ghostWords = document.querySelectorAll<HTMLElement>('[data-ghost-word]');
    ghostWords.forEach((word) => {
      const section = word.closest('section') || word.parentElement;
      const direction = word.dataset.direction === 'right' ? 1 : -1;
      const distance = parseFloat(word.dataset.distance || '160');

      gsap.fromTo(
        word,
        { x: direction * distance },
        {
          x: -direction * distance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    });

    // 9. Refresh ScrollTrigger when fonts and images finish loading
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }
  });
}

/**
 * Tears down Lenis smooth scrolling, stops GSAP ticker, reverts matchMedia,
 * kills all active ScrollTriggers, and unbinds event listeners & observers.
 */
export function destroyMotion() {
  if (modalObserver) {
    modalObserver.disconnect();
    modalObserver = null;
  }

  if (menuObserver) {
    menuObserver.disconnect();
    menuObserver = null;
  }

  if (statsObserver) {
    statsObserver.disconnect();
    statsObserver = null;
  }

  if (modalEl) {
    modalEl.removeEventListener('close', updateScrollLockState);
    modalEl = null;
  }

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenis) {
    lenis.destroy();
    lenis = null;
  }

  if (mm) {
    mm.revert();
    mm = null;
  }

  document.documentElement.classList.remove('js-motion-active');
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  isInitialized = false;
}

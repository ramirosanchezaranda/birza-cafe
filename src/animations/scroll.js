import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Featured image reveal with overlay wipe and parallax.
 */
export function initFeaturedImage() {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: '.featured',
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })
    .to('.featured-overlay', {
      scaleX: 0,
      duration: 1.2,
      ease: 'power3.inOut',
    })
    .to(
      '.featured-wrapper img',
      { scale: 1, duration: 1.4, ease: 'power2.out' },
      '-=.8'
    )

  gsap.to('.featured-wrapper img', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: '.featured',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
  })
}

/**
 * Infinite marquee with scroll-speed acceleration.
 */
export function initMarquee() {
  const marqueeEl = document.getElementById('marquee')
  if (!marqueeEl) return

  const marqueeWidth = marqueeEl.scrollWidth / 2

  const marqueeTween = gsap.to('#marquee', {
    x: -marqueeWidth,
    ease: 'none',
    duration: 24,
    repeat: -1,
  })

  ScrollTrigger.create({
    trigger: '.marquee-section',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const speed = 1 + Math.abs(self.getVelocity()) / 1200
      marqueeTween.timeScale(speed)
    },
  })
}

/**
 * Fade-up animations for elements with .fade-up class.
 */
export function initFadeUps() {
  gsap.utils.toArray('.fade-up').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    })
  })
}

/**
 * Animated stat counters.
 */
export function initStatCounters() {
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count)
    const obj = { val: 0 }

    gsap.to(obj, {
      val: target,
      duration: 2.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        el.textContent = Math.round(obj.val)
      },
    })
  })
}

/**
 * Sparkle rotation animation.
 */
export function initSparkles() {
  gsap.to('.sparkle', {
    rotation: 360,
    duration: 12,
    repeat: -1,
    ease: 'none',
  })
}

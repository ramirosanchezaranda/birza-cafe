import gsap from 'gsap'

/**
 * Hero section reveal animation - title, gold bar, image, and supporting elements.
 */
export function revealHero() {
  const tl = gsap.timeline()

  // Hide nav until its turn in the sequence
  gsap.set('nav', { opacity: 0, y: -16 })

  tl.to('.hero-title .word', {
    y: 0,
    duration: 1.4,
    ease: 'power3.out',
  })
    .to(
      '.hero-gold-bar',
      {
        scaleY: 1,
        duration: 1,
        ease: 'power3.inOut',
      },
      '-=.8'
    )
    .to(
      '.hero-image-frame img',
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out',
      },
      '-=.5'
    )
    .from(
      '.hero-counter, .hero-side-left, .hero-side-right',
      {
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      },
      '-=.6'
    )
    .from(
      '.hero-bottom',
      {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=.4'
    )
    .from(
      '.hero-scroll',
      {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=.3'
    )
    .to(
      'nav',
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=.5'
    )
}

/**
 * Hero parallax effects on scroll.
 */
export function initHeroParallax() {
  gsap.to('.hero-gold-bar', {
    y: -30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })

  gsap.to('.hero-image-frame', {
    y: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })
}

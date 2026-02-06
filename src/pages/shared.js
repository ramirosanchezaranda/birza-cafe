// Shared initialization for inner pages
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import '../styles/main.css'
import '../styles/pages.css'
import { initCursor, initMagnetic } from '../interactions/cursor.js'
import { initMobileMenu } from '../interactions/mobile-menu.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Common page init — loader, fade-ups, sparkles, cursor, magnetic, stat counters.
 */
export function initPage() {
  // --- Loader ---
  const loaderTl = gsap.timeline({
    onComplete: () => {
      gsap.to('#loader', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          document.getElementById('loader').style.display = 'none'
          revealPage()
        },
      })
    },
  })

  loaderTl
    .to('#loaderBrand', { opacity: 1, duration: 0.6, ease: 'power2.out' })
    .to('#loaderFill', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)

  function revealPage() {
    // Page entrance — fade in nav
    gsap.from('nav', { opacity: 0, y: -16, duration: 0.6, ease: 'power2.out' })

    // Page hero entrance
    gsap.utils.toArray('.page-hero .fade-up').forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
        delay: 0.1 + i * 0.12,
      })
    })
  }

  // Scroll fade-ups
  gsap.utils.toArray('.fade-up').forEach((el) => {
    if (el.closest('.page-hero')) return // already animated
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

  // Stat counters (reused on nosotros)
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

  // Sparkles
  gsap.to('.sparkle', {
    rotation: 360,
    duration: 12,
    repeat: -1,
    ease: 'none',
  })

  // Cursor & magnetic
  initCursor()
  initMagnetic()
  initMobileMenu()
}

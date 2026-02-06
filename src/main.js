// Birza — Premium Coffee
// Main entry point

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Styles
import './styles/main.css'

// Animations
import { initLoader } from './animations/loader.js'
import { revealHero, initHeroParallax } from './animations/hero.js'
import {
  initFeaturedImage,
  initMarquee,
  initFadeUps,
  initStatCounters,
  initSparkles,
} from './animations/scroll.js'

// Interactions
import { initCursor, initMagnetic } from './interactions/cursor.js'
import { initMobileMenu } from './interactions/mobile-menu.js'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Initialize everything
function init() {
  // Loader → then reveal hero
  initLoader(() => {
    revealHero()
  })

  // Scroll-triggered animations
  initFeaturedImage()
  initMarquee()
  initFadeUps()
  initStatCounters()
  initSparkles()
  initHeroParallax()

  // Cursor & magnetic effects
  initCursor()
  initMagnetic()
  initMobileMenu()
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

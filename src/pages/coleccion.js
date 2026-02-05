import gsap from 'gsap'
import { initPage } from './shared.js'

initPage()

// Collection filtering
const filterBtns = document.querySelectorAll('.filter-btn')
const cards = document.querySelectorAll('.collection-card')

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Toggle active button
    filterBtns.forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')

    const filter = btn.dataset.filter

    cards.forEach((card) => {
      const category = card.dataset.category
      const shouldShow = filter === 'todos' || category === filter

      if (shouldShow) {
        // Show card
        gsap.to(card, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
          onStart: () => {
            card.style.display = ''
          },
        })
      } else {
        // Hide card
        gsap.to(card, {
          opacity: 0,
          scale: 0.96,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            card.style.display = 'none'
          },
        })
      }
    })
  })
})

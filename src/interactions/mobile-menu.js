// Mobile menu (hamburger) toggle
export function initMobileMenu() {
  const hamburger = document.getElementById('navHamburger')
  const mobileMenu = document.getElementById('mobileMenu')

  if (!hamburger || !mobileMenu) return

  hamburger.addEventListener('click', () => {
    const isActive = hamburger.classList.contains('active')

    if (isActive) {
      // Close
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    } else {
      // Open
      hamburger.classList.add('active')
      mobileMenu.classList.add('active')
      document.body.style.overflow = 'hidden'
    }
  })

  // Close menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    })
  })

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('active')) {
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    }
  })
}

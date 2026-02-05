import gsap from 'gsap'

/**
 * Custom cursor that follows the mouse with easing.
 */
export function initCursor() {
  const cursor = document.getElementById('cursor')
  if (!cursor) return

  let mX = 0
  let mY = 0
  let cX = 0
  let cY = 0

  document.addEventListener('mousemove', (e) => {
    mX = e.clientX - 7
    mY = e.clientY - 7
  })

  function animCursor() {
    cX += (mX - cX) * 0.14
    cY += (mY - cY) * 0.14
    cursor.style.transform = `translate(${cX}px,${cY}px)`
    requestAnimationFrame(animCursor)
  }

  animCursor()

  // Expand cursor on interactive elements
  document
    .querySelectorAll('a, button, .btn, .btn-outline, .product-card')
    .forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'))
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'))
    })
}

/**
 * Magnetic hover effect for elements with [data-magnetic].
 */
export function initMagnetic() {
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' })
    })

    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)' })
    })
  })
}

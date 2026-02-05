import { initPage } from './shared.js'

initPage()

// Contact form handling
const form = document.getElementById('contactForm')
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()

    const btn = form.querySelector('.btn span:first-child')
    const originalText = btn.textContent
    btn.textContent = '¡Mensaje enviado!'

    setTimeout(() => {
      btn.textContent = originalText
      form.reset()
    }, 3000)
  })
}

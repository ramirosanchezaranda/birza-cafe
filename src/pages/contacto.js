import { initPage } from './shared.js'

initPage()

// Contact form handling
const form = document.getElementById('contactForm')
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()

    // Sin servidor: se abre el correo con el mensaje escrito
    const text = [...new FormData(form)].map(([name, value]) => `${name}: ${value}`).join('\n')
    window.location.href = `mailto:hola@birza.ar?subject=${encodeURIComponent('Consulta desde la web')}&body=${encodeURIComponent(text)}`
  })
}

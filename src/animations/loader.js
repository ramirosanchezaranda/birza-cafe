import gsap from 'gsap'

/**
 * Loader animation - shows brand name and progress bar,
 * then fades out and triggers callback.
 */
export function initLoader(onComplete) {
  const loaderTl = gsap.timeline({
    onComplete: () => {
      gsap.to('#loader', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          document.getElementById('loader').style.display = 'none'
          if (onComplete) onComplete()
        },
      })
    },
  })

  loaderTl
    .to('#loaderBrand', { opacity: 1, duration: 0.6, ease: 'power2.out' })
    .to('#loaderFill', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)
}

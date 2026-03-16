import { useEffect, useRef } from 'react'

/**
 * useScrollReveal — attaches an IntersectionObserver to the returned ref.
 * Once the element enters the viewport, it gets a `revealed` CSS class.
 *
 * @param {object} options
 * @param {number} options.threshold   - 0‒1, portion of element visible before triggering (default 0.15)
 * @param {string} options.rootMargin  - margin around viewport (default '0px')
 * @param {number} options.delay       - ms to wait before adding class (default 0), add via CSS var
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = '0px', delay = 0 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          observer.unobserve(el) // fire only once
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, delay])

  return ref
}

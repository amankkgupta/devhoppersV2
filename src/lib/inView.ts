type RevealCallback = () => void

const callbacks = new WeakMap<Element, RevealCallback>()
let observer: IntersectionObserver | null = null

function getObserver() {
  if (typeof IntersectionObserver === 'undefined') return null

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          callbacks.get(entry.target)?.()
          callbacks.delete(entry.target)
          observer?.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
  }

  return observer
}

export function observeOnce(node: Element, callback: RevealCallback) {
  const instance = getObserver()

  if (!instance) {
    callback()
    return () => {}
  }

  callbacks.set(node, callback)
  instance.observe(node)

  return () => {
    callbacks.delete(node)
    instance.unobserve(node)
  }
}

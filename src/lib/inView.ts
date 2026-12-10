type InViewCallback = (inView: boolean) => void

const callbacks = new WeakMap<Element, InViewCallback>()
let observer: IntersectionObserver | null = null

function getObserver() {
  if (typeof IntersectionObserver === 'undefined') return null

  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        callbacks.get(entry.target)?.(entry.isIntersecting)
      }
    })
  }

  return observer
}

export function observeInView(node: Element, callback: InViewCallback) {
  const instance = getObserver()

  if (!instance) {
    callback(true)
    return () => {}
  }

  callbacks.set(node, callback)
  instance.observe(node)

  return () => {
    callbacks.delete(node)
    instance.unobserve(node)
  }
}

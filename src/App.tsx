import { Header, Footer } from './components/SiteChrome'
import { Hero } from './sections/hero/Hero'
import { Services } from './sections/services/Services'
import { About } from './sections/about/About'
import { Testimonials } from './sections/testimonials/Testimonials'
import { Process } from './sections/process/Process'
import { Products } from './sections/products/Products'
import { Contact } from './sections/contact/Contact'

export default function App() {
  return (
    <>
      <div className="site-backdrop" aria-hidden="true">
        <div className="backdrop-shape backdrop-shape-a" />
        <div className="backdrop-shape backdrop-shape-b" />
        <div className="backdrop-shape backdrop-shape-c" />
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-surface focus:p-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Process />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

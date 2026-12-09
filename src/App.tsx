import { Header, Footer } from './components/SiteChrome'
import { Hero } from './sections/hero/Hero'
import { Services } from './sections/services/Services'
import { Projects } from './sections/projects/Projects'
import { Testimonials } from './sections/testimonials/Testimonials'
import { About } from './sections/about/About'
import { Contact } from './sections/contact/Contact'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

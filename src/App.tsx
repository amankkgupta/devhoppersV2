import { Header, Footer } from './components/SiteChrome'
import { HomePage } from './pages/HomePage'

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
      <HomePage />
      <Footer />
    </>
  )
}

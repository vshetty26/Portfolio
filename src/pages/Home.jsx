import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import Intro from '../components/Intro.jsx'
import Ledger from '../components/Ledger.jsx'
import Masthead from '../components/Masthead.jsx'
import Nav from '../components/Nav.jsx'
import Stack from '../components/Stack.jsx'
import Work from '../components/Work.jsx'
import { career, honours, site } from '../content/site.js'

export default function Home() {
  return (
    <div className="relative z-[1] overflow-x-clip">
      <title>{site.pageTitle}</title>
      <meta name="description" content={site.description} />
      <Intro />
      <Masthead />
      <Nav />
      <main>
        <Hero />
        <hr className="border-0 border-t-4 border-ink" />
        <Work />
        <Stack />
        <Ledger data={career} />
        <Ledger data={honours} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

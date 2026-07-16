import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HeroContent } from './components/Hero'
import { ServicesSection } from './components/Services'
import { PortfolioSection } from './components/Portfolio'
import { AboutSection } from './components/About'
import { ProcessSection } from './components/Process'
import { ContactSection } from './components/Contact'
import { Footer } from './components/Footer'
import { NAV_LINKS } from './constants/data'

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        scrolled ? 'bg-brand-navy-dark/95 backdrop-blur-xl border-b border-brand-navy-light/30' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold-bright flex items-center justify-center">
              <span className="text-white font-black text-lg tracking-tight">RAE</span>
            </div>
            <span className="font-black text-xl tracking-tight text-white hidden sm:block">RAE Marketing Services</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * (i + 1), ease: 'easeOut' }}
                className="text-slate-300 hover:text-brand-gold-bright transition-colors font-medium text-sm relative group cursor-pointer"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold-bright scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollTo('#contact')}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-gold to-brand-gold-bright rounded-xl hover:from-brand-gold-bright hover:to-brand-gold-accent transition-all shadow-lg shadow-brand-gold/25 hover:shadow-xl hover:shadow-brand-gold/40"
            >
              Comenzar Ahora
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-white/10"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-3 text-slate-300 hover:text-brand-gold-bright transition-colors font-medium rounded-xl hover:bg-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => scrollTo('#contact')}
                  className="px-4 py-3 text-slate-300 hover:text-white transition-colors font-medium rounded-xl hover:bg-white/5 text-left"
                >
                  Iniciar Sesión
                </button>
                <button
                  onClick={() => scrollTo('#contact')}
                  className="px-6 py-3 text-white bg-gradient-to-r from-brand-gold to-brand-gold-bright font-semibold rounded-xl"
                >
                  Comenzar Ahora
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        className="fixed top-0 left-1/2 -translate-x-1/2 z-40 px-4 py-2 pointer-events-none"
      >
        <div className="bg-brand-navy-dark/90 backdrop-blur-xl border border-brand-navy-light/30 rounded-full px-6 py-2 flex items-center gap-4 text-sm">
          <span className="text-slate-400">¿Listo para crecer?</span>
          <button
            onClick={() => scrollTo('#contact')}
            className="px-4 py-1.5 bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold rounded-full text-xs shadow-lg shadow-brand-gold/30"
          >
            Agendar Llamada Gratis
          </button>
        </div>
      </motion.div>
    </>
  )
}

export default function App() {
  return (
    <>
      <Navigation />
      <main className="pt-0">
        <HeroContent />
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
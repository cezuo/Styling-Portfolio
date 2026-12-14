import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion'

import { HeroSlideshow } from './components/portfolio/HeroSlideshow'
import { MenuDrawer, SiteFooter, SiteHeader } from './components/portfolio/SiteChrome'
import {
  AboutSection,
  CatalogSection,
  ContactSection,
  MotionStudiesSection,
  ServicesSection,
} from './components/portfolio/sections'
import './App.css'

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [slideDirection, setSlideDirection] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const [navVisible, setNavVisible] = useState(true)
  const { scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    let lastScrollY = window.scrollY

    function handleScroll() {
      const currentScrollY = window.scrollY

      if (menuOpen || currentScrollY < 48) {
        setNavVisible(true)
      } else {
        setNavVisible(currentScrollY < lastScrollY)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('hashchange', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('hashchange', handleScroll)
    }
  }, [menuOpen])

  function changeSlide(direction: number) {
    setSlideDirection(direction)
    setActiveSlide((current) => (current + direction + 3) % 3)
  }

  function selectSlide(index: number) {
    if (index === activeSlide) return
    setSlideDirection(index > activeSlide ? 1 : -1)
    setActiveSlide(index)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <motion.div className="scroll-progress" style={{ width: progressWidth }} />
        <SiteHeader navVisible={navVisible} onOpenMenu={() => setMenuOpen(true)} />
        <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

        <main id="top">
          <HeroSlideshow
            activeSlide={activeSlide}
            slideDirection={slideDirection}
            onSelectSlide={selectSlide}
            onChangeSlide={changeSlide}
          />
          <AboutSection />
          <ServicesSection />
          <MotionStudiesSection />
          <CatalogSection />
          <ContactSection />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  )
}

export default App

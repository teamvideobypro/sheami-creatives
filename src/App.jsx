import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WaveDivider from './components/WaveDivider'
import Projects from './components/Projects'
import Statement from './components/Statement'
import Services from './components/Services'
import Marquee from './components/Marquee'
import ToolsMarquee from './components/ToolsMarquee'
import About from './components/About'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import CaseStudyPage from './components/CaseStudyPage'
import CreativePracticesPage from './components/CreativePracticesPage'
import { projectsData } from './data/projectsData'

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname || '/')

  const navigate = (to) => {
    if (to.startsWith('#')) {
      if (route !== '/') {
        window.history.pushState({}, '', '/')
        setRoute('/')
        setTimeout(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      } else {
        document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' })
      }
      return
    }

    if (to !== route) {
      window.history.pushState({}, '', to)
      setRoute(to)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (route !== '/') return
    const els = document.querySelectorAll('.reveal-up')

    const revealVisible = () => {
      const vh = window.innerHeight || 800
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh * 0.95) {
          el.classList.add('is-visible')
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    )

    els.forEach((el) => observer.observe(el))
    revealVisible()
    window.addEventListener('scroll', revealVisible, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealVisible)
    }
  }, [route])

  const renderPage = () => {
    if (route === '/work/freshmenu') {
      return <CaseStudyPage project={projectsData.freshmenu} onNavigate={navigate} />
    }
    if (route === '/work/test-2-build') {
      return <CaseStudyPage project={projectsData['test-2-build']} onNavigate={navigate} />
    }
    if (route === '/work/creative-practices') {
      return (
        <CreativePracticesPage
          project={projectsData['creative-practices']}
          onNavigate={navigate}
        />
      )
    }

    return (
      <>
        <Hero />
        <WaveDivider topColor="#4F46E5" bottomColor="#F4F5F7" />
        <Projects onNavigate={navigate} />
        <Statement />
        <WaveDivider topColor="#F4F5F7" bottomColor="#4F46E5" flip />
        <Services />
        <Marquee />
        <ToolsMarquee />
        <About />
        <WaveDivider topColor="#F4F5F7" bottomColor="#4F46E5" />
        <CtaBanner />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  )
}

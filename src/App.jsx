import { useEffect, useRef, useState } from 'react'
import './App.css'

import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Contact from './sections/Contact'

function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let x = 0, y = 0, rx = 0, ry = 0, raf

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      dot.current.style.opacity = 1
      ring.current.style.opacity = 1
      dot.current.style.transform = `translate(${x}px, ${y}px)`
    }
    const loop = () => {
      rx += (x - rx) * 0.15
      ry += (y - ry) * 0.15
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    const over = (e) => {
      ring.current.classList.toggle('big', !!e.target.closest('a, button'))
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    loop()
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="c-ring" ref={ring}></div>
      <div className="c-dot" ref={dot}></div>
    </>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  // lock scroll while the loader is up
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  // scroll reveal for every .reveal element
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main className={loading ? '' : 'ready'}>
      <Cursor />
      {loading && <Loader onDone={() => setLoading(false)} />}

      <Navbar />
      <Home ready={!loading} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
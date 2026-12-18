import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Scene3D = lazy(() => import('../components/Scene3D'))

const CHARS = '!<>-_\\/[]{}=+*^?#01'

const RESUME_FILE = 'tanvic_resume.pdf'

const roles = [
  'Engineering Student',
  'Web Developer',
  'Software Developer',
  'Continuous Learner'
]

function Scramble({ text, go }) {
  const [out, setOut] = useState(text)
  const raf = useRef(0)

  const run = () => {
    cancelAnimationFrame(raf.current)

    let frame = 0
    const total = text.length * 4

    const tick = () => {
      const done = frame / 4

      setOut(
        text
          .split('')
          .map((c, i) =>
            i < done
              ? c
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      )

      frame++

      if (frame <= total) {
        raf.current = requestAnimationFrame(tick)
      } else {
        setOut(text)
      }
    }

    tick()
  }

  useEffect(() => {
    if (go) run()

    return () => cancelAnimationFrame(raf.current)
  }, [go])

  return (
    <span className="scramble" onMouseEnter={run}>
      {out}
    </span>
  )
}

export default function Home({ ready }) {
  const hud = useRef(null)
  const [role, setRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRole((r) => (r + 1) % roles.length)
    }, 2800)

    return () => clearInterval(interval)
  }, [])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()

    const x = (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2)
    const y = (-(((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(2)

    if (hud.current) {
      hud.current.textContent = `X ${x}   Y ${y}`
    }
  }

  return (
    <section className="hero" id="home">

      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="chip">
          <i></i> AVAILABLE FOR OPPORTUNITIES
        </div>

        <p className="hero-hello">
          // welcome to my digital space.
        </p>

        <h1 className="hero-name">
          <span className="n1">
            <Scramble text="TANVI" go={ready} />
          </span>

          <span className="n2">
            <Scramble text="CHAUDHARI" go={ready} />
          </span>
        </h1>

        <p className="hero-role">
          <b>&gt;</b>

          <AnimatePresence mode="wait">
            <motion.span
              className="role-text"
              key={role}
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
              transition={{ duration: 0.45 }}
            >
              {roles[role]}
            </motion.span>
          </AnimatePresence>

          <span className="caret"></span>
        </p>

        <p className="hero-desc">
          I enjoy turning ideas into functional web experiences, combining
          thoughtful frontend design with backend development to build
          responsive and user-friendly applications.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-lime">
            View my work ↗
          </a>

          <a
            href={`/${RESUME_FILE}`}
            download={RESUME_FILE}
            className="btn btn-ghost"
          >
            Resume ↓
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        onMouseMove={onMove}
        initial={{ opacity: 0, scale: 0.85, rotateY: 12 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <Suspense fallback={<div className="scene-loading">INITIALIZING 3D...</div>}>
          <Scene3D />
        </Suspense>

        <span className="hud-corner tl"></span>
        <span className="hud-corner tr"></span>
        <span className="hud-corner bl"></span>
        <span className="hud-corner br"></span>

        <span className="hud-tag">LIVE · 3D</span>

        <span className="hud-text" ref={hud}>
          X 0.00   Y 0.00
        </span>
      </motion.div>

      <span className="hero-scroll">
        SCROLL ↓
      </span>

    </section>
  )
}
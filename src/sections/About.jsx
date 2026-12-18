
import { useEffect, useRef, useState } from 'react'

const script = [
  {
    cmd: 'whoami',
    out: 'tanvi chaudhari · engineering student · developer',
  },
  {
    cmd: 'cat skills.txt',
    out: 'ui/ux · frontend · backend · databases',
  },
  {
    cmd: 'ls ./exploring',
    out: 'cybersecurity  data-analytics  ai-ml',
  },
  {
    cmd: 'echo $STATUS',
    out: 'open to internships & collaborations',
  },
]

function Terminal() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )

    if (ref.current) io.observe(ref.current)

    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!started || shown >= script.length * 2) return

    const timer = setTimeout(
      () => setShown((s) => s + 1),
      shown % 2 === 0 ? 700 : 450
    )

    return () => clearTimeout(timer)
  }, [started, shown])

  return (
    <div className="term reveal" style={{ '--d': '.2s' }} ref={ref}>
      <div className="term-bar">
        <i></i>
        <i></i>
        <i></i>
        <span>tanvi@portfolio:~</span>
      </div>

      <div className="term-body">
        {script.map((item, i) => (
          <div key={item.cmd}>
            {shown > i * 2 && (
              <div>
                <span className="prompt">$ </span>
                {item.cmd}
              </div>
            )}

            {shown > i * 2 + 1 && (
              <div className="out">{item.out}</div>
            )}
          </div>
        ))}

        <div>
          <span className="prompt">$ </span>
          <span className="caret"></span>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section className="section" id="about">

      <div className="sec-head reveal">
        <span className="sec-num">01</span>
        <span className="sec-tag">/ About</span>
      </div>

      <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
        Curious mind, <em>sharp</em> execution.
      </h2>

      <div className="about-grid">

        <div className="about-content">

          <p className="about-lead reveal" style={{ '--d': '.15s' }}>
            I'm an engineering student driven by curiosity and a passion
            for technology. I enjoy turning ideas into functional digital
            experiences, exploring how things work, and finding ways to
            <span> solve real-world problems </span>
            through thoughtful and practical solutions.
          </p>

          <div className="about-expertise reveal" style={{ '--d': '.25s' }}>

            <div className="about-category">
              <span className="about-label">
                01 / WHAT I WORK WITH
              </span>

              <div className="about-tags">
                <span>UI/UX Design</span>
                <span>Frontend Development</span>
                <span>Backend Development</span>
                <span>Databases</span>
              </div>
            </div>

            <div className="about-category">
              <span className="about-label">
                02 / CURRENTLY EXPLORING
              </span>

              <div className="about-tags exploring">
                <span>Cybersecurity</span>
                <span>Data Analytics</span>
                <span>AI & Machine Learning</span>
                 <span>Digital Marketing</span>
              </div>
            </div>

          </div>
        </div>

        <Terminal />

      </div>
    </section>
  )
}

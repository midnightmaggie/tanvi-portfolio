
import { useRef, useState } from 'react'

// Your contact details
const EMAIL = 'tanvibchaudhari07@gmail.com'

const socials = [
  {
    label: 'GitHub',
    url: 'https://github.com/midnightmaggie',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tanvi-chaudhari-79b661377/',
  },
]

function Magnetic({ children }) {
  const ref = useRef(null)

  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)

    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
  }

  const leave = () => {
    ref.current.style.transform = ''
  }

  return (
    <div
      className="magnetic"
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </div>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="sec-head reveal">
        <span className="sec-num">06</span>
        <span className="sec-tag">/ Contact</span>
      </div>

      <h2 className="contact-title reveal" style={{ '--d': '.1s' }}>
        Let's build<br />
        something <em>bold.</em>
      </h2>

      <div className="contact-row reveal" style={{ '--d': '.2s' }}>
        <Magnetic>
          <a href={`mailto:${EMAIL}`} className="bubble">
            Say<br />
            hello ↗
          </a>
        </Magnetic>

        <div className="contact-info">
          <button className="mail-btn" onClick={copy}>
            {copied ? 'COPIED ✓' : `${EMAIL}  ⧉`}
          </button>

          <div className="social-list">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

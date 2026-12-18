import { useEffect, useRef, useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    const ids = [...links.map((l) => l.id), 'contact']
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.width = `${(window.scrollY / h) * 100}%`
    }
    window.addEventListener('scroll', onScroll)

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const all = [...links, { id: 'contact', label: 'Contact' }]

  return (
    <>
      <nav className="nav">
        <a href="#home" className="nav-logo">
          TC<span>.</span>
        </a>

        <div className="nav-links">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn btn-lime nav-cta">
          Let's Connect ↗
        </a>

        <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span></span>
          <span></span>
        </button>

        <div className="nav-progress" ref={bar}></div>
      </nav>

      <div className={`menu ${open ? 'open' : ''}`}>
        {all.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            <span>0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}
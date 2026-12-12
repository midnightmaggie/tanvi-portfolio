import { useEffect, useState } from 'react'

const lines = [
  '> booting portfolio.exe',
  '> loading modules: react, three, fiber',
  '> compiling creativity ...',
  '> access granted ✔',
]

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0)
  const [exit, setExit] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => (c >= 100 ? 100 : c + 2))
    }, 30)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (count < 100) return
    const t1 = setTimeout(() => setExit(true), 350)
    const t2 = setTimeout(onDone, 1150)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [count])

  return (
    <div className={`loader ${exit ? 'exit' : ''}`}>
      <div className="loader-term">
        {lines.map((l, i) => (count >= i * 25 + 5 ? <div key={l}>{l}</div> : null))}
      </div>
      <div className="loader-count">
        {count}
        <small>%</small>
      </div>
      <div className="loader-bar">
        <i style={{ width: `${count}%` }}></i>
      </div>
    </div>
  )
}
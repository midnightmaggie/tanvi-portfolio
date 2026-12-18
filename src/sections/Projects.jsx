/* EDIT: replace with your real projects */
const projects = [
  { num: '01', title: 'Project One', year: '2026', desc: 'One line on what it does and the problem it solves.', tags: ['React', 'Firebase'], link: '#' },
  { num: '02', title: 'Project Two', year: '2026', desc: 'One line on what it does and the problem it solves.', tags: ['PHP', 'MySQL'], link: '#' },
  { num: '03', title: 'Project Three', year: '2025', desc: 'One line on what it does and the problem it solves.', tags: ['JavaScript', 'CSS'], link: '#' },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="sec-head reveal">
        <span className="sec-num">03</span>
        <span className="sec-tag">/ Selected work</span>
      </div>
      <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
        Things I've <em>built.</em>
      </h2>

      <div className="proj-list">
        {projects.map((p, i) => (
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="proj reveal"
            style={{ '--d': `${i * 0.1}s` }}
            key={p.num}
          >
            <span className="proj-num">{p.num}</span>
            <div>
              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.desc}</p>
            </div>
            <div className="proj-tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <span className="proj-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
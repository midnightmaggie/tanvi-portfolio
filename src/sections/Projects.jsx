const projects = [
  {
    title: 'Personal Portfolio',
    year: '2026',
    desc: 'Responsive portfolio with a 3D hero section to showcase my projects and skills.',
    tags: ['React.js', 'Vite', 'JavaScript', 'CSS'],
    link: 'https://github.com/midnightmaggie/personal-portfolio',
  },
  {
    title: 'YOLO Tours & Travels',
    year: '2026',
    desc: 'Travel website to explore destinations and tour packages, with user sign-in and live hosting.',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'Firebase Auth', 'Cloud Firestore', 'Firebase Hosting'],
    link: 'https://github.com/midnightmaggie/YOLO-Tours-and-Travels-',
  },
  {
    title: 'AdFlow',
    year: '2025',
    desc: 'Web platform for advertising and campaign management with responsive, well-organized interfaces.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'API'],
    link: 'https://679e1c4a563cdaa25682cd34--fascinating-mandazi-53dc55.netlify.app/login.html',
  },
  {
    title: 'Password Strength Analyzer',
    year: '2026', // EDIT
    desc: 'Checks password strength, flags weak passwords and generates secure ones.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/midnightmaggie/Password-strength-analyzer',
  },
  {
    title: 'Vulnerability Scanner',
    year: '2026', // EDIT
    desc: 'Scans targets with Nmap to find open ports and exposed services.',
    tags: ['Python', 'Nmap', 'Python-Nmap'],
    link: 'https://github.com/midnightmaggie/Vulnerability-Scanner-',
  },
  {
    title: 'College Management App',
    year: '2025', // EDIT
    desc: 'Mobile app for managing college activities, with Gemini API integration.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Gemini API'],
    link: '', // no link yet
  },
  {
    title: 'MindMaze Quiz App',
    year: '2025', // EDIT
    desc: 'Android quiz app with multiple-choice questions and score tracking.',
    tags: ['Java', 'Android Studio'],
    link: '', // no link yet
  },
]

const pad = (n) => String(n + 1).padStart(2, '0')

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="sec-head reveal">
        <span className="sec-num">03</span>
        <span className="sec-tag">/ Selected work</span>
      </div>

      <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
        Built, tested &amp; <em>secured.</em>
      </h2>

      <div className="proj-list">
        {projects.map((p, i) => {
          const hasLink = Boolean(p.link)
          const Wrapper = hasLink ? 'a' : 'div'
          const linkProps = hasLink
            ? { href: p.link, target: '_blank', rel: 'noreferrer' }
            : {}

          return (
            <Wrapper
              key={p.title}
              {...linkProps}
              className="proj reveal"
              style={{ '--d': `${i * 0.1}s` }}
            >
              <span className="proj-num">{pad(i)}</span>

              <div>
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
              </div>

              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {hasLink && <span className="proj-arrow" aria-hidden="true">↗</span>}
            </Wrapper>
          )
        })}
      </div>
    </section>
  )
}
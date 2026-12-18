
const items = [
  {
    time: '03 JUNE — 13 JULY 2024',
    role: 'Web Developer Intern',
    org: 'Digikraf · Marketing Agency',

    points: [
      'Developed and updated webpages for the company website and portal.',
      'Managed website pages and content to keep information organized and updated.',
      'Gained practical experience in website development and website management.',
      'Learned the fundamentals of digital marketing and Search Engine Optimization (SEO).',
    ],

    certificate: {
      title: 'View Internship Certificate',
      file: '/certificates/digikraf_tanvi.pdf',
    },

    website: {
      title: 'View EdGrade Portal',
      link: 'https://edgrade.com/index.php',
    },
  },
]

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="exp-grid">
        <div className="exp-left">
          <div className="sec-head reveal">
            <span className="sec-num">04</span>
            <span className="sec-tag">/ Experience</span>
          </div>

          <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
            My <em>journey</em> so far.
          </h2>

          <p className="reveal" style={{ '--d': '.2s' }}>
            Internships and hands-on work that moved me from theory to practice.
          </p>
        </div>

        <div className="exp-list">
          {items.map((it) => (
            <div className="exp-item reveal" key={it.role}>
              <span className="exp-time">{it.time}</span>

              <h3 className="exp-role">{it.role}</h3>
              <p className="exp-org">{it.org}</p>

              <ul className="exp-points">
                {it.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <div className="exp-links">
                <a
                  href={it.certificate.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  {it.certificate.title} ↗
                </a>

                <a
                  href={it.website.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  {it.website.title} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

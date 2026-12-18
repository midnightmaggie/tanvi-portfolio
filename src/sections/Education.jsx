
const education = [
  {
    year: '2025 — 2028',
    degree: 'B.E. Computer Engineering',
    school: 'Datta Meghe College of Engineering',
    location: 'Airoli, Navi Mumbai',
    board: 'University of Mumbai',
    detail: 'CGPA: 8.74',
  },
  {
    year: '2022 — 2025',
    degree: 'Diploma in Computer Engineering',
    school: "V.P.M.'s Polytechnic",
    location: 'Thane',
    board: 'Maharashtra State Board of Technical Education (MSBTE)',
    detail: 'Percentage: 89.03%',
  },
  {
    year: '2021 — 2022',
    degree: 'Secondary School Certificate (SSC)',
    school: "St. Jude's High School",
    location: '',
    board: 'Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE)',
    detail: 'Class 10 · Percentage: 90.42%',
  },
]

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="sec-head reveal">
        <span className="sec-num">05</span>
        <span className="sec-tag">/ Education</span>
      </div>

      <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
        Always <em>learning.</em>
      </h2>

      <div className="edu-grid">
        {education.map((e, i) => (
          <div
            className="edu-card reveal"
            style={{ '--d': `${i * 0.12}s` }}
            key={e.degree}
          >
            <span className="edu-idx">
              {String(i + 1).padStart(2, '0')}
            </span>

            <span className="edu-year">{e.year}</span>

            <h3 className="edu-degree">{e.degree}</h3>

            <p className="edu-school">{e.school}</p>

            {e.location && (
              <p className="edu-detail">{e.location}</p>
            )}

            <p className="edu-detail">{e.board}</p>

            <p className="edu-detail">{e.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

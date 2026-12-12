
const groups = [
  {
    title: 'Programming Languages',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    title: 'Frontend Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js','Three.js'],
  },
  {
    title: 'Backend & Databases',
    items: [
      'PHP',
      'Node.js',
      'MySQL',
      'Microsoft Access',
      'Firebase',
    ],
  },
  {
    title: 'Mobile App Development',
    items: ['Flutter', 'Android Studio'],
  },
  {
    title: 'Core Computer Science',
    items: [
      'OOP',
      'Data Structures',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Data Communication',
      'Software Engineering',
      'Wireless Communications',
      'Microprocessors & Languages',
      'Data Warehousing & Mining',
    ],
  },
  {
    title: 'Tools & Design',
    items: [
      'VS Code',
      'Git & GitHub',
      'Vite',
      'Vercel',
      'Windows',
      'MS Office',
      'UI/UX Design',
      'Canva',
    ],
  },
  {
    title: 'Creative & Soft Skills',
    items: [
      'Content Ideation',
      'Scriptwriting',
      'Video Editing',
      'Graphic Design',
      'Team Collaboration',
      'Written Communication',
      'Verbal Communication',
      'Problem-Solving',
      'Adaptability',
      'Time Management',
    ],
  },
  {
    title: 'Languages',
    items: [
      'English',
      'Hindi',
      'Marathi',
      'German · Learning',
      'Korean · Learning',
    ],
  },
]

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="sec-head reveal">
        <span className="sec-num">02</span>
        <span className="sec-tag">/ Toolkit</span>
      </div>

      <h2 className="sec-title reveal" style={{ '--d': '.1s' }}>
        What I work <em>with.</em>
      </h2>

      <div className="skill-grid">
        {groups.map((g, i) => (
          <div
            className="skill-group reveal"
            style={{ '--d': `${(i % 4) * 0.1}s` }}
            key={g.title}
          >
            <span className="sg-num">
              {String(i + 1).padStart(2, '0')}
            </span>

            <h3 className="sg-title">{g.title}</h3>

            <div className="chips">
              {g.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

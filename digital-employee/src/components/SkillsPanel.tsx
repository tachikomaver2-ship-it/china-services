import { Link } from 'react-router-dom'
import { Wrench, ChevronRight } from 'lucide-react'
import { skills } from '../data/agent'
import './Panel.css'

export function SkillsPanel() {
  return (
    <section className="panel panel--skills">
      <div className="panel__head">
        <h2>能力</h2>
        <Link to="/skills" className="panel__more">
          管理
          <ChevronRight size={14} />
        </Link>
      </div>
      <ul className="skill-list">
        {skills.map((s) => (
          <li key={s.id} className="skill-item">
            <div className="skill-item__icon">
              <Wrench size={15} strokeWidth={1.8} />
            </div>
            <div className="skill-item__body">
              <div className="skill-item__title">
                <strong>{s.name}</strong>
                <span>{s.source}</span>
              </div>
              <p>{s.description}</p>
              <div className="skill-item__tags">
                {s.tags.map((t) => (
                  <em key={t}>{t}</em>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

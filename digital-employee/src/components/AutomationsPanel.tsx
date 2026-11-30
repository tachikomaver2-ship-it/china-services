import { Link } from 'react-router-dom'
import { Clock3, Zap, ChevronRight } from 'lucide-react'
import { automations } from '../data/agent'
import './Panel.css'

export function AutomationsPanel() {
  return (
    <section className="panel panel--auto">
      <div className="panel__head">
        <h2>最近自动执行</h2>
        <Link to="/schedule" className="panel__more">
          全部
          <ChevronRight size={14} />
        </Link>
      </div>
      <ul className="auto-list">
        {automations.map((a) => (
          <li key={a.id} className="auto-item">
            <div className={`auto-item__icon auto-item__icon--${a.icon}`}>
              {a.icon === 'clock' ? (
                <Clock3 size={16} strokeWidth={1.8} />
              ) : (
                <Zap size={16} strokeWidth={1.8} />
              )}
            </div>
            <div className="auto-item__body">
              <strong>{a.name}</strong>
              <span>{a.schedule}</span>
            </div>
            <span className="status status--success">运行中</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

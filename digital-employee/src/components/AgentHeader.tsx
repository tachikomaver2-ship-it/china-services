import { Link } from 'react-router-dom'
import { MessageCircle, ChevronRight, Users } from 'lucide-react'
import { agent } from '../data/agent'
import './AgentHeader.css'

export function AgentHeader() {
  return (
    <section className="agent-header">
      <div className="agent-header__crumb">
        <Link to="/">我的数字员工</Link>
        <ChevronRight size={14} strokeWidth={2} />
        <span>{agent.name}</span>
      </div>

      <div className="agent-header__main">
        <div className="agent-header__identity">
          <div className="agent-header__avatar" aria-hidden>
            <span>万</span>
            <i className="agent-header__pulse" />
          </div>
          <div className="agent-header__info">
            <div className="agent-header__name-row">
              <h1>{agent.name}</h1>
              <span className="tag tag--role">{agent.role}</span>
              <span className="tag tag--id">ID {agent.id}</span>
            </div>
            <p className="agent-header__mission">{agent.mission}</p>
            <div className="agent-header__meta">
              <span>
                申请人 <strong>{agent.applicant}</strong>
              </span>
              <span className="dot" />
              <span className="agent-header__managers">
                <Users size={13} strokeWidth={2} />
                协管员 {agent.managers.length} 人
                <span className="avatar-stack">
                  {agent.managers.map((m) => (
                    <i
                      key={m.name}
                      style={{ background: m.color }}
                      title={m.name}
                    >
                      {m.name.slice(0, 1)}
                    </i>
                  ))}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="agent-header__actions">
          <Link to="/templates" className="btn btn--ghost">
            我的模板
          </Link>
          <Link to="/chat" className="btn btn--primary">
            <MessageCircle size={15} strokeWidth={2} />
            对话
          </Link>
        </div>
      </div>
    </section>
  )
}

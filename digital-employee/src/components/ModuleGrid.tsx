import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import {
  Cpu,
  Box,
  MessageSquareText,
  BookOpen,
  Wallet,
  Share2,
  GraduationCap,
  ChevronRight,
} from 'lucide-react'
import { modules } from '../data/agent'
import './ModuleGrid.css'

const icons: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  runtime: Cpu,
  sandbox: Box,
  prompt: MessageSquareText,
  knowledge: BookOpen,
  credits: Wallet,
  channel: Share2,
  template: GraduationCap,
}

export function ModuleGrid() {
  return (
    <div className="module-grid">
      {modules.map((m, i) => {
        const Icon = icons[m.id] ?? Cpu
        return (
          <Link
            key={m.id}
            to={m.path}
            className="module-card"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div className="module-card__top">
              <span className="module-card__tag">{m.tag}</span>
              <ChevronRight size={14} className="module-card__arrow" strokeWidth={2} />
            </div>
            <div className="module-card__icon">
              <Icon size={18} strokeWidth={1.8} />
            </div>
            <h3>{m.title}</h3>
            {m.meta ? <p className="module-card__meta">{m.meta}</p> : null}
            <p className="module-card__desc">{m.description}</p>
            {m.status ? (
              <span className={`status status--${m.status.tone}`}>{m.status.label}</span>
            ) : null}
          </Link>
        )
      })}
    </div>
  )
}

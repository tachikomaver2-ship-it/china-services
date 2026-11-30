import type { ComponentType } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutGrid,
  Cpu,
  Box,
  MessageSquareText,
  Puzzle,
  BookOpen,
  Clock3,
  Radio,
  Send,
  GitBranch,
  ShieldCheck,
  KeyRound,
  Share2,
  Wallet,
  LineChart,
  GraduationCap,
  FlaskConical,
  Plug,
} from 'lucide-react'
import { advancedNav, configNav, governNav } from '../data/agent'
import type { NavItem } from '../data/agent'
import './Sidebar.css'

const icons: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  overview: LayoutGrid,
  runtime: Cpu,
  sandbox: Box,
  prompt: MessageSquareText,
  skills: Puzzle,
  knowledge: BookOpen,
  schedule: Clock3,
  events: Radio,
  proactive: Send,
  workflow: GitBranch,
  identity: ShieldCheck,
  permission: KeyRound,
  channel: Share2,
  credits: Wallet,
  insights: LineChart,
  'template-learn': GraduationCap,
  experimental: FlaskConical,
  'open-service': Plug,
}

function NavGroup({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div className="sidebar__group">
      <div className="sidebar__group-title">{title}</div>
      <ul>
        {items.map((item) => {
          const Icon = icons[item.id] ?? LayoutGrid
          return (
            <li key={item.id}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `sidebar__link${isActive ? ' is-active' : ''}`
                }
              >
                <Icon size={16} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.badge ? <em className="sidebar__badge">{item.badge}</em> : null}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <NavGroup title="配置" items={configNav} />
      <NavGroup title="治理" items={governNav} />
      <NavGroup title="高级设置" items={advancedNav} />
    </aside>
  )
}

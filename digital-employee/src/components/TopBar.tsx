import { Link, useLocation } from 'react-router-dom'
import { HelpCircle, Globe, Search, Bell } from 'lucide-react'
import { topNav } from '../data/agent'
import './TopBar.css'

export function TopBar() {
  const { pathname } = useLocation()

  return (
    <header className="topbar">
      <div className="topbar__brand">
        <div className="topbar__logo" aria-hidden>
          <span>数</span>
        </div>
        <span className="topbar__title">数字员工管理平台</span>
      </div>

      <nav className="topbar__nav" aria-label="主导航">
        {topNav.map((item) => {
          const active =
            item.path === '/'
              ? pathname === '/' || !['/org', '/templates'].includes(pathname)
              : pathname.startsWith(item.path)
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`topbar__link${active ? ' is-active' : ''}`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="topbar__actions">
        <label className="topbar__search">
          <Search size={15} strokeWidth={2} />
          <input type="search" placeholder="搜索数字员工 / 能力 / 模板" />
        </label>
        <button className="topbar__icon" type="button" aria-label="语言">
          <Globe size={18} strokeWidth={1.8} />
        </button>
        <button className="topbar__icon" type="button" aria-label="帮助">
          <HelpCircle size={18} strokeWidth={1.8} />
        </button>
        <button className="topbar__icon" type="button" aria-label="通知">
          <Bell size={18} strokeWidth={1.8} />
        </button>
        <div className="topbar__avatar" title="京果">
          京
        </div>
      </div>
    </header>
  )
}

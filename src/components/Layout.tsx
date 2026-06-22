import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/workbench', label: '服务生成工作台' },
  { path: '/templates', label: '模板市场' },
  { path: '/preview', label: '体验预览' },
  { path: '/dashboard', label: '数据看板' },
  { path: '/export', label: '导出发布' }
]

function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="app">
      <nav className="nav">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <span className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="logo-text">CareGame Studio</span>
        </Link>

        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="菜单"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-brand">CareGame Studio</div>
        <div>公共服务互动内容生成平台 · 让每一份关怀都可被体验</div>
        <div className="footer-competition">TRAE AI 创造力大赛 · 社会服务赛道</div>
      </footer>
    </div>
  )
}

export default Layout

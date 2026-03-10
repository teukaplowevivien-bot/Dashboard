import { NavLink, useLocation } from 'react-router-dom'
import { LayoutGrid, Briefcase, Receipt, Settings } from 'lucide-react'

const navItems = [
  { to: '/',         label: 'Overview',  icon: LayoutGrid },
  { to: '/portfolio',label: 'Portfolio', icon: Briefcase },
  { to: '/finance',  label: 'Finance',   icon: Receipt },
  { to: '/settings', label: 'Settings',  icon: Settings },
]

export default function Sidebar() {
  return (
    <aside style={{
      width: '200px',
      minHeight: '100vh',
      background: 'var(--bg-2)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
    }}>
      {/* Logo */}
      <div style={{
        padding: '32px 24px 28px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{
          fontSize: '10px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          marginBottom: '4px',
          fontFamily: 'var(--font-mono)',
        }}>Studio</div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '26px',
          fontWeight: 300,
          color: 'var(--text-primary)',
          letterSpacing: '-0.5px',
        }}>Forma</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 24px',
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              background: isActive ? 'var(--accent-bg)' : 'transparent',
              borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              fontSize: '12px',
              letterSpacing: '0.5px',
              transition: 'all var(--transition)',
              textDecoration: 'none',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={14} strokeWidth={isActive ? 2 : 1.5} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div style={{
        padding: '20px 24px',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            background: 'var(--accent-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', color: 'var(--accent)', flexShrink: 0,
          }}>M</div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-primary)' }}>Marie D.</div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>Art Director</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Folder, Clock, Euro } from 'lucide-react'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { projects, invoices, monthlyRevenue } from '../data'

const totalPaid    = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)
const totalPending = invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0)
const active       = projects.filter(p => p.status === 'In Progress').length
const lastMonth    = monthlyRevenue[monthlyRevenue.length - 1]

const stats = [
  { label: 'Revenue (Mar)',   value: `€${lastMonth.revenue.toLocaleString()}`, icon: Euro,      trend: '+18%' },
  { label: 'Active Projects', value: active,                                   icon: Folder,     trend: null  },
  { label: 'Pending Invoices',value: `€${totalPending.toLocaleString()}`,      icon: Clock,      trend: null  },
  { label: 'Total Paid (YTD)',value: `€${totalPaid.toLocaleString()}`,         icon: TrendingUp, trend: '+22%'},
]

export default function Overview() {
  return (
    <div className="fade-up" style={{ padding: '48px 52px', maxWidth: '1100px' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
          March 2026
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '42px', fontWeight: 300,
          letterSpacing: '-1px', lineHeight: 1.1,
          color: 'var(--text-primary)',
        }}>
          Bonjour, Marie.
        </h1>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '40px' }}>
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <Card key={i} style={{ padding: '22px' }} className="fade-up" style={{ padding: '22px', animationDelay: `${i * 0.06}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  {s.label}
                </div>
                <Icon size={13} color="var(--text-muted)" strokeWidth={1.5} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 300, color: 'var(--text-primary)', letterSpacing: '-1px' }}>
                {s.value}
              </div>
              {s.trend && (
                <div style={{ fontSize: '10px', color: 'var(--green)', marginTop: '6px' }}>
                  {s.trend} vs last month
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Bottom two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Recent Projects */}
        <Card>
          <div style={{ padding: '20px 22px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Recent Projects</span>
            <Link to="/portfolio" style={{ fontSize: '10px', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              All <ArrowRight size={10} />
            </Link>
          </div>
          {projects.slice(0, 4).map((p, i) => (
            <div key={p.id} style={{
              padding: '14px 22px',
              borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', marginBottom: '2px' }}>{p.title}</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{p.category} · {p.year}</div>
              </div>
              <Badge status={p.status} />
            </div>
          ))}
        </Card>

        {/* Recent Invoices */}
        <Card>
          <div style={{ padding: '20px 22px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Recent Invoices</span>
            <Link to="/finance" style={{ fontSize: '10px', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              All <ArrowRight size={10} />
            </Link>
          </div>
          {invoices.slice(0, 4).map((inv, i) => (
            <div key={inv.id} style={{
              padding: '14px 22px',
              borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', marginBottom: '2px' }}>{inv.client}</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{inv.id}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', marginBottom: '4px' }}>€{inv.amount.toLocaleString()}</div>
                <Badge status={inv.status} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

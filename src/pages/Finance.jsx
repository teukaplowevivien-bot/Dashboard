import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { invoices, monthlyRevenue, expenses } from '../data'

const totalRevenue  = monthlyRevenue.reduce((s, m) => s + m.revenue, 0)
const totalExpenses = monthlyRevenue.reduce((s, m) => s + m.expenses, 0)
const totalPaid     = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)
const totalPending  = invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0)

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-3)', border: '1px solid var(--border)',
      borderRadius: '4px', padding: '10px 14px', fontSize: '11px',
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '1px' }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, marginBottom: '2px' }}>
          {p.dataKey}: €{p.value.toLocaleString()}
        </div>
      ))}
    </div>
  )
}

export default function Finance() {
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = statusFilter === 'All'
    ? invoices
    : invoices.filter(i => i.status === statusFilter)

  return (
    <div className="fade-up" style={{ padding: '48px 52px', maxWidth: '1100px' }}>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
          Sep 2025 — Mar 2026
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '42px', fontWeight: 300,
          letterSpacing: '-1px', color: 'var(--text-primary)',
        }}>Finance</h1>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '28px' }}>
        {[
          { label: 'Total Revenue',   value: `€${totalRevenue.toLocaleString()}`,  color: 'var(--text-primary)' },
          { label: 'Total Expenses',  value: `€${totalExpenses.toLocaleString()}`, color: 'var(--red)' },
          { label: 'Invoices Paid',   value: `€${totalPaid.toLocaleString()}`,     color: 'var(--green)' },
          { label: 'Awaiting Payment',value: `€${totalPending.toLocaleString()}`,  color: 'var(--accent)' },
        ].map((k, i) => (
          <Card key={i} style={{ padding: '20px 22px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
              {k.label}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 300, color: k.color, letterSpacing: '-1px' }}>
              {k.value}
            </div>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px', marginBottom: '28px' }}>
        {/* Revenue chart */}
        <Card style={{ padding: '22px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '22px' }}>
            Revenue & Expenses
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyRevenue} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#C9A96E" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#C9A96E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#C97A6A" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#C97A6A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#4A443E' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#4A443E' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue"  stroke="#C9A96E" strokeWidth={1.5} fill="url(#gradRevenue)" dot={false} />
              <Area type="monotone" dataKey="expenses" stroke="#C97A6A" strokeWidth={1.5} fill="url(#gradExpenses)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Expenses breakdown */}
        <Card style={{ padding: '22px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '22px' }}>
            Expenses Breakdown
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {expenses.map(e => (
              <div key={e.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{e.label}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>€{e.amount}</span>
                </div>
                <div style={{ height: '2px', background: 'var(--bg-3)', borderRadius: '2px' }}>
                  <div style={{
                    height: '100%', borderRadius: '2px',
                    background: e.color,
                    width: `${(e.amount / 420) * 100}%`,
                    transition: 'width 0.4s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Invoices table */}
      <Card>
        <div style={{ padding: '18px 22px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
            Invoices
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['All', 'Paid', 'Pending', 'Overdue'].map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                style={{
                  padding: '3px 10px',
                  background: statusFilter === f ? 'var(--accent)' : 'var(--bg-3)',
                  color: statusFilter === f ? 'var(--bg)' : 'var(--text-secondary)',
                  border: '1px solid ' + (statusFilter === f ? 'var(--accent)' : 'var(--border)'),
                  borderRadius: '3px',
                  fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase',
                  transition: 'all var(--transition)',
                }}
              >{f}</button>
            ))}
          </div>
        </div>

        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 0.8fr',
          padding: '10px 22px',
          borderBottom: '1px solid var(--border)',
        }}>
          {['Invoice', 'Client', 'Amount', 'Due', 'Status'].map(h => (
            <div key={h} style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              {h}
            </div>
          ))}
        </div>

        {filtered.map((inv, i) => (
          <div
            key={inv.id}
            style={{
              display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 0.8fr',
              padding: '13px 22px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{inv.id}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{inv.client}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>€{inv.amount.toLocaleString()}</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{inv.due}</span>
            <Badge status={inv.status} />
          </div>
        ))}
      </Card>
    </div>
  )
}

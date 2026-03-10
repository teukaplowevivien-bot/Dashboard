const config = {
  Delivered:   { bg: 'var(--green-bg)',  color: 'var(--green)',   label: 'Delivered' },
  'In Progress':{ bg: 'var(--accent-bg)',color: 'var(--accent)',  label: 'In Progress' },
  Draft:       { bg: 'var(--bg-3)',      color: 'var(--text-muted)', label: 'Draft' },
  Paid:        { bg: 'var(--green-bg)',  color: 'var(--green)',   label: 'Paid' },
  Pending:     { bg: 'var(--accent-bg)', color: 'var(--accent)',  label: 'Pending' },
  Overdue:     { bg: 'var(--red-bg)',    color: 'var(--red)',     label: 'Overdue' },
}

export default function Badge({ status }) {
  const c = config[status] || { bg: 'var(--bg-3)', color: 'var(--text-muted)', label: status }
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: '3px',
      fontSize: '10px',
      letterSpacing: '0.8px',
      textTransform: 'uppercase',
      background: c.bg,
      color: c.color,
      whiteSpace: 'nowrap',
    }}>
      {c.label}
    </span>
  )
}

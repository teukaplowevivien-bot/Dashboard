import Card from '../components/Card'

const fields = [
  { label: 'Full Name',     value: 'Marie Dupont',      type: 'text' },
  { label: 'Email',         value: 'marie@studio.fr',   type: 'email' },
  { label: 'Studio Name',   value: 'Studio Forma',      type: 'text' },
  { label: 'Currency',      value: 'EUR (€)',            type: 'text' },
  { label: 'Default Rate',  value: '120',                type: 'number' },
]

export default function Settings() {
  return (
    <div className="fade-up" style={{ padding: '48px 52px', maxWidth: '640px' }}>
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
          Preferences
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '42px', fontWeight: 300,
          letterSpacing: '-1px', color: 'var(--text-primary)',
        }}>Settings</h1>
      </div>

      <Card style={{ padding: '28px', marginBottom: '16px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '22px' }}>
          Profile
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {fields.map(f => (
            <div key={f.label}>
              <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                {f.label}
              </label>
              <input
                type={f.type}
                defaultValue={f.value}
                style={{
                  width: '100%', padding: '9px 12px',
                  background: 'var(--bg-3)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  outline: 'none',
                  transition: 'border-color var(--transition)',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-dim)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
          ))}
        </div>
      </Card>

      <button style={{
        padding: '10px 24px',
        background: 'var(--accent)',
        color: 'var(--bg)',
        border: 'none',
        borderRadius: 'var(--radius)',
        fontSize: '11px',
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        transition: 'opacity var(--transition)',
      }}
        onMouseEnter={e => e.target.style.opacity = '0.85'}
        onMouseLeave={e => e.target.style.opacity = '1'}
      >
        Save Changes
      </button>
    </div>
  )
}

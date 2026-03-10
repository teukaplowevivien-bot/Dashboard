import { useState } from 'react'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { projects, categories } from '../data'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hovered, setHovered] = useState(null)

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <div className="fade-up" style={{ padding: '48px 52px', maxWidth: '1100px' }}>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
          {projects.length} Projects
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '42px', fontWeight: 300,
          letterSpacing: '-1px', color: 'var(--text-primary)',
        }}>Portfolio</h1>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '5px 14px',
              background: activeCategory === cat ? 'var(--accent)' : 'var(--bg-3)',
              color: activeCategory === cat ? 'var(--bg)' : 'var(--text-secondary)',
              border: '1px solid ' + (activeCategory === cat ? 'var(--accent)' : 'var(--border)'),
              borderRadius: '3px',
              fontSize: '10px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transition: 'all var(--transition)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
        {filtered.map((p, i) => (
          <Card
            key={p.id}
            className="fade-up"
            style={{
              padding: '0',
              overflow: 'hidden',
              animationDelay: `${i * 0.05}s`,
              cursor: 'pointer',
              transition: 'border-color var(--transition), transform var(--transition)',
              borderColor: hovered === p.id ? p.accentColor + '60' : 'var(--border)',
              transform: hovered === p.id ? 'translateY(-2px)' : 'none',
            }}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Color bar */}
            <div style={{
              height: '3px',
              background: p.accentColor,
              opacity: hovered === p.id ? 1 : 0.4,
              transition: 'opacity var(--transition)',
            }} />

            <div style={{ padding: '22px' }}>
              {/* Category + Year */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  {p.category}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {p.year}
                </span>
              </div>

              {/* Title */}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px', fontWeight: 300,
                color: 'var(--text-primary)',
                letterSpacing: '-0.5px',
                marginBottom: '4px',
              }}>{p.title}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                {p.subtitle}
              </div>

              {/* Description */}
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '18px' }}>
                {p.description}
              </div>

              {/* Tags + Status */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: '9px', padding: '2px 7px',
                      background: 'var(--bg-3)', color: 'var(--text-muted)',
                      borderRadius: '2px', letterSpacing: '0.5px',
                    }}>{tag}</span>
                  ))}
                </div>
                <Badge status={p.status} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

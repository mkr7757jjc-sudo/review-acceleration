export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: '640px', margin: '0 auto', padding: '80px 24px', textAlign: 'center', color: '#111' }}>
      <h1 style={{ fontSize: '2.25rem', fontWeight: 600, marginBottom: '16px', letterSpacing: '-0.02em' }}>
        Get more Google reviews
      </h1>
      <p style={{ fontSize: '1.125rem', color: '#555', marginBottom: '40px', lineHeight: 1.5 }}>
        Free scorecard for your Google Business Profile. See exactly what is costing you reviews and ranking.
      </p>
      <a
        href="mailto:9m6c6sc7yy@privaterelay.appleid.com?subject=Free%20GBP%20Scorecard&body=Business%20name%20%2B%20city%20or%20Google%20Business%20link%3A"
        style={{
          display: 'inline-block',
          background: '#111',
          color: '#fff',
          padding: '14px 28px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 500,
          fontSize: '1rem'
        }}
      >
        Get your free scorecard
      </a>
      <p style={{ marginTop: '48px', fontSize: '0.875rem', color: '#888' }}>
        First 10 businesses get the full system free.
      </p>
    </main>
  );
}
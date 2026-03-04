export default function SelectField({ label, children, error, style = {}, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{ display: 'block', marginBottom: 5, fontWeight: 500, fontSize: 14 }}>
          {label}
        </label>
      )}
      <select
        {...props}
        style={{
          width: '100%', padding: '10px 14px',
          border: `1.5px solid ${error ? '#ff4d4f' : '#e2e8f0'}`,
          borderRadius: 8, fontSize: 14, outline: 'none',
          background: '#fff', fontFamily: 'DM Sans, sans-serif', ...style,
        }}
      >
        {children}
      </select>
      {error && <p style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4 }}>{error}</p>}
    </div>
  )
}

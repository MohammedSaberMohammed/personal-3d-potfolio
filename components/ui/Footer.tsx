'use client';

/**
 * Footer — minimal site footer.
 */

export function Footer() {
  return (
    <footer
      style={{
        padding: '2rem clamp(1.5rem, 6vw, 6rem)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-jetbrains-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.1em',
          color: 'var(--text-muted)',
        }}
      >
        © {new Date().getFullYear()} Mohammed Saber
      </p>
      <p
        style={{
          fontFamily: 'var(--font-jetbrains-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.1em',
          color: 'rgba(85,85,85,0.5)',
        }}
      >
        Built with Next.js · Three.js
      </p>
    </footer>
  );
}

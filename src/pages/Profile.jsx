import Sidebar from '../components/Sidebar';
import { useSettings } from '../context/SettingsContext';

/* ── Helpers ──────────────────────────────────────────── */
const THEME_LABELS = {
  'cyber-purple':  'Cyber Purple',
  'midnight-blue': 'Midnight Blue',
  'matrix-green':  'Matrix Green',
};

const ENC_LABELS = {
  aes256:  'AES-256',
  rsa2048: 'RSA-2048',
};

/* ── Info row ─────────────────────────────────────────── */
function InfoRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 0',
      borderBottom: '1px solid var(--accent-dim)',
    }}>
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '9px',
        fontWeight: 700,
        color: 'var(--text-muted)',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '11px',
        fontWeight: 600,
        color: 'var(--text-primary)',
        letterSpacing: '0.04em',
      }}>
        {value}
      </span>
    </div>
  );
}

/* ── Main ─────────────────────────────────────────────── */
export default function Profile() {
  const { settings } = useSettings();

  const initial      = (settings.username ?? 'U')[0].toUpperCase();
  const themeLabel   = THEME_LABELS[settings.theme]              ?? 'Cyber Purple';
  const encLabel     = ENC_LABELS[settings.encryptionStrength]   ?? 'AES-256';
  const timeoutLabel = settings.sessionTimeout                   ?? '30min';

  return (
    <div className="profile-page" style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(15,10,40,0.95) 0%, rgba(6,6,14,1) 70%)',
    }}>
      <Sidebar />

      <main style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '36px 40px',
        gap: '28px',
      }}>

        {/* Page heading */}
        <div style={{ marginBottom: '4px' }}>
          <h1 style={{
            fontFamily: 'var(--mono)',
            fontSize: '17px',
            fontWeight: 700,
            color: 'var(--text-bright)',
            letterSpacing: '-0.2px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: 0,
          }}>
            <span style={{ color: 'var(--accent-primary)', fontSize: '13px', opacity: 0.8 }}>{'>'}</span>
            Profile
          </h1>
          <p style={{
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: 'var(--text-muted)',
            margin: '6px 0 0 23px',
            letterSpacing: '0.06em',
          }}>
            // identity &amp; account overview
          </p>
        </div>

        {/* ── Identity card ───────────────────────────── */}
        <div style={{
          background: 'rgba(8, 6, 20, 0.82)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border-accent)',
          borderRadius: '12px',
          padding: '28px 32px',
          maxWidth: '520px',
          width: '100%',
          position: 'relative',
          overflow: 'hidden',
        }}>

          {/* Top shimmer line */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, var(--accent-primary) 30%, var(--accent-secondary) 70%, transparent 100%)',
          }} />

          {/* Avatar + name row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '24px',
          }}>

            {/* Avatar circle */}
            <div style={{
              width: '68px',
              height: '68px',
              minWidth: '68px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              border: '2px solid var(--border-accent)',
              boxShadow: '0 0 0 4px var(--accent-dim), 0 0 24px var(--accent-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--mono)',
              fontSize: '26px',
              fontWeight: 800,
              color: '#fff',
              flexShrink: 0,
              userSelect: 'none',
            }}>
              {initial}
            </div>

            {/* Name + badge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
              <span style={{
                fontFamily: 'var(--mono)',
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--text-bright)',
                letterSpacing: '-0.3px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}>
                {settings.username}
              </span>

              {/* Member badge */}
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 10px',
                borderRadius: '20px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--border-accent)',
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                fontWeight: 700,
                color: 'var(--accent-tertiary)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                alignSelf: 'flex-start',
              }}>
                {/* Status dot */}
                <span style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: 'var(--accent-primary)',
                  boxShadow: '0 0 6px var(--accent-primary)',
                  flexShrink: 0,
                }} />
                Member
              </span>
            </div>
          </div>

          {/* Divider */}
          <div style={{
            height: '1px',
            background: 'var(--accent-dim)',
            marginBottom: '4px',
          }} />

          {/* Info rows */}
          <InfoRow label="Member Since"    value="June 2026"   />
          <InfoRow label="Encryption"      value={encLabel}     />
          <InfoRow label="Session Timeout" value={timeoutLabel} />
          <div style={{ borderBottom: 'none' }}>
            <InfoRow label="Theme" value={themeLabel} />
          </div>

        </div>
      </main>
    </div>
  );
}

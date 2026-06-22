import { useState } from 'react';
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

/* ── Device icons (inline SVG, 20×20) ────────────────── */
const IconDesktop = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);
const IconGlobe = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

/* ── Stat icons (inline SVG, 18×18) ──────────────────── */
const IconMsg     = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IconRoute   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 3 21 7 17 11"/><path d="M3 11V7a4 4 0 0 1 4-4h14"/><polyline points="7 21 3 17 7 13"/><path d="M21 13v4a4 4 0 0 1-4 4H3"/></svg>;
const IconLatency = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconShield  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconNodes   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><circle cx="5" cy="19" r="3"/><line x1="12" y1="8" x2="5" y2="16"/><line x1="12" y1="8" x2="19" y2="16"/><line x1="5" y1="19" x2="19" y2="19"/></svg>;
const IconLogin   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>;

/* ── Stat data ────────────────────────────────────────── */
const STATS = [
  { Icon: IconMsg,     label: 'Messages Sent',  value: '1,247',   accent: 'var(--accent-secondary)' },
  { Icon: IconRoute,   label: 'Routes Created', value: '38',      accent: 'var(--accent-primary)'   },
  { Icon: IconLatency, label: 'Avg Latency',    value: '94ms',    accent: 'var(--accent-tertiary)'  },
  { Icon: IconShield,  label: 'Privacy Score',  value: '97.3%',   accent: 'var(--accent-secondary)' },
  { Icon: IconNodes,   label: 'Nodes Used',     value: '14',      accent: 'var(--accent-primary)'   },
  { Icon: IconLogin,   label: 'Last Login',     value: 'Just now',accent: 'var(--accent-tertiary)'  },
];

/* ── Info row ─────────────────────────────────────────── */
function InfoRow({ label, value, last }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 0',
      borderBottom: last ? 'none' : '1px solid var(--accent-dim)',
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

/* ── Stat card ────────────────────────────────────────── */
function StatCard({ Icon, label, value, accent }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'rgba(8, 6, 20, 0.82)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${hovered ? accent : 'var(--border-accent)'}`,
        borderRadius: '12px',
        padding: '20px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transform: hovered ? 'scale(1.02)' : 'scale(1)',
        boxShadow: hovered
          ? `0 8px 28px var(--accent-dim), 0 0 0 1px ${accent}`
          : '0 2px 10px rgba(0,0,0,0.35)',
        transition: 'transform var(--transition-speed), box-shadow var(--transition-speed), border-color var(--transition-speed)',
      }}
    >
      {/* Top shimmer line — accent-colored */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '2px',
        borderRadius: '12px 12px 0 0',
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        opacity: hovered ? 1 : 0.5,
        transition: 'opacity var(--transition-speed)',
      }} />

      {/* Icon */}
      <span style={{
        color: accent,
        display: 'flex',
        filter: `drop-shadow(0 0 5px ${accent})`,
        opacity: hovered ? 1 : 0.75,
        transition: 'opacity var(--transition-speed)',
      }}>
        <Icon />
      </span>

      {/* Value */}
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '26px',
        fontWeight: 700,
        color: 'var(--text-bright)',
        letterSpacing: '-0.5px',
        lineHeight: 1,
        textShadow: hovered ? `0 0 18px ${accent}` : 'none',
        transition: 'text-shadow var(--transition-speed)',
      }}>
        {value}
      </span>

      {/* Label */}
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '8.5px',
        fontWeight: 700,
        color: 'var(--text-muted)',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>
    </div>
  );
}

/* ── Device row ───────────────────────────────────────── */
function DeviceRow({ Icon, name, lastSeen, last }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '14px 0',
      borderBottom: last ? 'none' : '1px solid var(--accent-dim)',
    }}>
      {/* Icon badge */}
      <div style={{
        width: '40px',
        height: '40px',
        minWidth: '40px',
        borderRadius: '10px',
        background: 'var(--accent-dim)',
        border: '1px solid var(--border-accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--accent-secondary)',
        flexShrink: 0,
      }}>
        <Icon />
      </div>

      {/* Name + last seen */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: 0 }}>
        <span style={{
          fontFamily: 'var(--mono)',
          fontSize: '12px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '0.02em',
        }}>
          {name}
        </span>
        <span style={{
          fontFamily: 'var(--mono)',
          fontSize: '9px',
          color: 'var(--text-muted)',
          letterSpacing: '0.06em',
        }}>
          Last seen: {lastSeen}
        </span>
      </div>

      {/* Active badge */}
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '3px 9px',
        borderRadius: '20px',
        background: 'rgba(16,185,129,0.1)',
        border: '1px solid rgba(16,185,129,0.28)',
        fontFamily: 'var(--mono)',
        fontSize: '8.5px',
        fontWeight: 700,
        color: 'var(--green-bright, #34d399)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        flexShrink: 0,
      }}>
        <span style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          background: 'var(--green, #34d399)',
          boxShadow: '0 0 5px var(--green, #34d399)',
          flexShrink: 0,
        }} />
        Active
      </span>
    </div>
  );
}

/* ── Main ─────────────────────────────────────────────── */
export default function Profile() {
  const { settings } = useSettings();

  const initial      = (settings.username ?? 'U')[0].toUpperCase();
  const themeLabel   = THEME_LABELS[settings.theme]             ?? 'Cyber Purple';
  const encLabel     = ENC_LABELS[settings.encryptionStrength]  ?? 'AES-256';
  const timeoutLabel = settings.sessionTimeout                  ?? '30min';

  const browser = navigator.userAgent.includes('Chrome')
    ? 'Chrome'
    : navigator.userAgent.includes('Firefox')
      ? 'Firefox'
      : 'Browser';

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

        {/* ── Page heading ────────────────────────────── */}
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
          <div style={{ height: '1px', background: 'var(--accent-dim)', marginBottom: '4px' }} />

          {/* Info rows */}
          <InfoRow label="Member Since"    value="June 2026"   />
          <InfoRow label="Encryption"      value={encLabel}    />
          <InfoRow label="Session Timeout" value={timeoutLabel}/>
          <InfoRow label="Theme"           value={themeLabel}  last />
        </div>

        {/* ── Statistics section ──────────────────────── */}
        <div>
          {/* Section heading */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px',
          }}>
            <div style={{
              width: '3px',
              height: '14px',
              borderRadius: '3px',
              background: 'var(--accent-secondary)',
              boxShadow: '0 0 8px var(--accent-secondary)',
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              fontWeight: 700,
              color: 'var(--text-muted)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}>
              Statistics
            </span>
          </div>

          {/* 2×3 grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(150px, 200px))',
            gap: '12px',
          }}>
            {STATS.map(({ Icon, label, value, accent }) => (
              <StatCard key={label} Icon={Icon} label={label} value={value} accent={accent} />
            ))}
          </div>
        </div>

        {/* ── Devices section ─────────────────────────── */}
        <div>
          {/* Section heading */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px',
          }}>
            <div style={{
              width: '3px',
              height: '14px',
              borderRadius: '3px',
              background: 'var(--accent-primary)',
              boxShadow: '0 0 8px var(--accent-primary)',
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              fontWeight: 700,
              color: 'var(--text-muted)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}>
              Active Devices
            </span>
          </div>

          {/* Devices card */}
          <div style={{
            background: 'rgba(8, 6, 20, 0.82)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid var(--border-accent)',
            borderRadius: '12px',
            padding: '4px 24px 0',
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
              background: 'linear-gradient(90deg, transparent 0%, var(--accent-primary) 40%, var(--accent-tertiary) 70%, transparent 100%)',
            }} />

            <DeviceRow
              Icon={IconDesktop}
              name="Desktop"
              lastSeen="Now"
            />
            <DeviceRow
              Icon={IconGlobe}
              name={`${browser} Browser`}
              lastSeen="Current session"
              last
            />
          </div>
        </div>

      </main>
    </div>
  );
}

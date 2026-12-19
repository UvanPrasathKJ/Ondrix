import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useSettings } from '../context/SettingsContext';
import '../styles/Profile.css';

/* ── Helpers ───────────────────────────────────────────── */
const THEME_LABELS = {
  'cyber-purple':  'Cyber Purple',
  'midnight-blue': 'Midnight Blue',
  'matrix-green':  'Matrix Green',
};
const ENC_LABELS = { aes256: 'AES-256', rsa2048: 'RSA-2048' };

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, var(--accent-primary),   var(--accent-secondary))',
  'linear-gradient(135deg, var(--accent-secondary),  var(--accent-tertiary))',
  'linear-gradient(135deg, var(--accent-tertiary),   var(--accent-primary))',
  'linear-gradient(135deg, var(--accent-primary),   var(--accent-tertiary))',
  'linear-gradient(160deg, var(--accent-secondary),  var(--accent-primary))',
  'linear-gradient(160deg, var(--accent-tertiary),   var(--accent-secondary))',
];

/* ── Icons ─────────────────────────────────────────────── */
const IconDesktop  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>;
const IconGlobe    = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
const IconMsg      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IconRoute    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 3 21 7 17 11"/><path d="M3 11V7a4 4 0 0 1 4-4h14"/><polyline points="7 21 3 17 7 13"/><path d="M21 13v4a4 4 0 0 1-4 4H3"/></svg>;
const IconLatency  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconNodes    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><circle cx="5" cy="19" r="3"/><line x1="12" y1="8" x2="5" y2="16"/><line x1="12" y1="8" x2="19" y2="16"/><line x1="5" y1="19" x2="19" y2="19"/></svg>;
const IconActivity = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>; // eslint-disable-line no-unused-vars
const IconDownload = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconRefresh  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>;

/* ── Simulated stats ───────────────────────────────────── */
const STATS = [
  { Icon: IconMsg,     label: 'Messages Sent',  value: '1,247', accent: 'var(--accent-secondary)' },
  { Icon: IconRoute,   label: 'Routes Created', value: '38',    accent: 'var(--accent-primary)'   },
  { Icon: IconLatency, label: 'Avg Latency',    value: '94ms',  accent: 'var(--accent-tertiary)'  },
  { Icon: IconNodes,   label: 'Nodes Used',     value: '14',    accent: 'var(--accent-secondary)' },
];

/* ── Simulated recent activity ─────────────────────────── */
const RECENT_ACTIVITY = [
  { color: 'var(--green)',         text: 'Logged in from Desktop browser',         time: 'Just now'   },
  { color: 'var(--accent-secondary)', text: 'Route RT-3A9F12 generated successfully', time: '4m ago'   },
  { color: 'var(--accent-primary)', text: 'Settings updated — theme changed',       time: '12m ago'  },
  { color: 'var(--amber)',          text: 'RTX-07 node latency spike detected',      time: '31m ago'  },
  { color: 'var(--green)',          text: 'Secure message sent to anon_x47',         time: '1h ago'   },
];

/* ── Sub-components ────────────────────────────────────── */
function SectionHead({ barClass, label }) {
  return (
    <div className="profile-section-head">
      <div className={`profile-section-bar ${barClass}`} />
      <span className="profile-section-label">{label}</span>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="profile-info-row">
      <span className="profile-info-label">{label}</span>
      <span className="profile-info-value">{value}</span>
    </div>
  );
}

function StatCard({ Icon, label, value, accent }) {
  return (
    <div
      className="profile-stat-card"
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = accent;
        e.currentTarget.style.boxShadow   = `0 6px 22px var(--accent-dim), 0 0 0 1px ${accent}`;
        e.currentTarget.querySelector('.profile-stat-value').style.textShadow = `0 0 14px ${accent}`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow   = '';
        e.currentTarget.querySelector('.profile-stat-value').style.textShadow = '';
      }}
    >
      <div
        className="profile-stat-shimmer"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <span className="profile-stat-icon" style={{ color: accent }}>
        <Icon />
      </span>
      <span className="profile-stat-value">{value}</span>
      <span className="profile-stat-label">{label}</span>
    </div>
  );
}

function DeviceRow({ Icon, name, lastSeen }) {
  return (
    <div className="profile-device-row">
      <div className="profile-device-icon-wrap"><Icon /></div>
      <div className="profile-device-info">
        <span className="profile-device-name">{name}</span>
        <span className="profile-device-seen">Last seen: {lastSeen}</span>
      </div>
      <span className="profile-active-badge">
        <span className="profile-active-dot" />
        Active
      </span>
    </div>
  );
}

/* ── Main component ────────────────────────────────────── */
export default function Profile() {
  const { settings } = useSettings();
  const [avatarIdx, setAvatarIdx] = useState(0);

  const initial    = (settings.username ?? 'U')[0].toUpperCase();
  const themeLabel = THEME_LABELS[settings.theme]            ?? 'Cyber Purple';
  const encLabel   = ENC_LABELS[settings.encryptionStrength] ?? 'AES-256';
  const timeout    = settings.sessionTimeout                 ?? '30min';

  const browser = navigator.userAgent.includes('Chrome')
    ? 'Chrome'
    : navigator.userAgent.includes('Firefox') ? 'Firefox' : 'Browser';

  function handleExport() {
    const payload = {
      username:           settings.username,
      theme:              settings.theme,
      encryptionStrength: settings.encryptionStrength,
      hopCount:           settings.hopCount,
      exportedAt:         new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `ondrix-identity-${settings.username}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="profile-page">
      <Sidebar />

      <main className="profile-main">

        {/* ── Header ───────────────────────────────── */}
        <div className="profile-header">
          <div className="profile-heading-wrap">
            <h1 className="profile-heading">
              <span className="profile-heading-caret">{'>'}</span>
              Profile
            </h1>
            <p className="profile-subheading">// identity &amp; account overview</p>
          </div>
        </div>

        {/* ── Two-column body ──────────────────────── */}
        <div className="profile-body">

          {/* LEFT COLUMN ──────────────────────────── */}
          <div className="profile-col-left">

            {/* Identity card */}
            <div className="profile-card profile-card--identity profile-identity-card">
              <div className="profile-identity-top">
                <div
                  className="profile-avatar"
                  style={{ background: AVATAR_GRADIENTS[avatarIdx] }}
                  onClick={() => setAvatarIdx(i => (i + 1) % AVATAR_GRADIENTS.length)}
                  title="Click to change avatar"
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && setAvatarIdx(i => (i + 1) % AVATAR_GRADIENTS.length)}
                  aria-label="Change avatar gradient"
                >
                  {initial}
                </div>
                <div className="profile-identity-info">
                  <span className="profile-username">{settings.username}</span>
                  <span className="profile-member-badge">
                    <span className="profile-member-dot" />
                    Member
                  </span>
                </div>
              </div>

              <div className="profile-divider" />

              <InfoRow label="Member Since"    value="June 2026"   />
              <InfoRow label="Encryption"      value={encLabel}    />
              <InfoRow label="Session Timeout" value={timeout}     />
              <InfoRow label="Theme"           value={themeLabel}  />
            </div>

            {/* Active Devices */}
            <div>
              <SectionHead barClass="profile-section-bar--purple" label="Active Devices" />
              <div className="profile-card profile-card--devices profile-devices-card">
                <DeviceRow Icon={IconDesktop} name="Desktop"              lastSeen="Now"             />
                <DeviceRow Icon={IconGlobe}   name={`${browser} Browser`} lastSeen="Current session" />
              </div>
            </div>

            {/* Actions */}
            <div>
              <SectionHead barClass="profile-section-bar--dim" label="Actions" />
              <div className="profile-actions">
                <button className="profile-action-btn profile-action-btn--export" onClick={handleExport}>
                  <IconDownload />
                  Export Backup
                </button>
                <button
                  className="profile-action-btn profile-action-btn--avatar"
                  onClick={() => setAvatarIdx(i => (i + 1) % AVATAR_GRADIENTS.length)}
                >
                  <IconRefresh />
                  Change Avatar
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN ─────────────────────────── */}
          <div className="profile-col-right">

            {/* Statistics */}
            <div>
              <SectionHead barClass="profile-section-bar--cyan" label="Statistics" />
              <div className="profile-card profile-card--stats profile-stats-card">
                <div className="profile-stats-grid">
                  {STATS.map(({ Icon, label, value, accent }) => (
                    <StatCard key={label} Icon={Icon} label={label} value={value} accent={accent} />
                  ))}
                </div>
                <p className="profile-sim-note">
                  ⚠ Simulated data — these values are for demonstration only
                </p>
              </div>
            </div>

            {/* Security preferences */}
            <div>
              <SectionHead barClass="profile-section-bar--cyan" label="Security Preferences" />
              <div className="profile-card profile-security-card">
                <div className="profile-security-rows">
                  <div className="profile-security-row">
                    <span className="profile-security-key">Encryption</span>
                    <span className="profile-security-val profile-security-val--accent">{encLabel}</span>
                  </div>
                  <div className="profile-security-row">
                    <span className="profile-security-key">Session Timeout</span>
                    <span className="profile-security-val">{timeout}</span>
                  </div>
                  <div className="profile-security-row">
                    <span className="profile-security-key">Hop Count</span>
                    <span className="profile-security-val">{settings.hopCount} relay nodes</span>
                  </div>
                  <div className="profile-security-row">
                    <span className="profile-security-key">Simulation Mode</span>
                    <span className="profile-security-val" style={{textTransform:'capitalize'}}>{settings.simulationMode}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent activity */}
            <div>
              <SectionHead barClass="profile-section-bar--dim" label="Recent Account Activity" />
              <div className="profile-card profile-activity-card">
                <div className="profile-activity-list">
                  {RECENT_ACTIVITY.map(({ color, text, time }, i) => (
                    <div key={i} className="profile-activity-row">
                      <span
                        className="profile-activity-dot"
                        style={{ background: color, boxShadow: `0 0 4px ${color}` }}
                      />
                      <span className="profile-activity-text">{text}</span>
                      <span className="profile-activity-time">{time}</span>
                    </div>
                  ))}
                </div>
                <p className="profile-sim-note" style={{marginTop:'10px'}}>
                  ⚠ Simulated activity — not real account events
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

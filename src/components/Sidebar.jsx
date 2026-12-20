import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import './Sidebar.css';

/* ── Brand icon (shield lock) ─────────────────────────── */
const IconBrand = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <rect x="9" y="10" width="6" height="5" rx="1" strokeWidth="1.5"/>
    <line x1="12" y1="10" x2="12" y2="8.5" strokeWidth="1.5"/>
    <path d="M10.5 8.5a1.5 1.5 0 0 1 3 0" strokeWidth="1.5"/>
  </svg>
);

/* ── Nav icons ────────────────────────────────────────── */
const IconGrid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const IconChat = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const IconNetwork = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3"/>
    <circle cx="19" cy="19" r="3"/>
    <circle cx="5"  cy="19" r="3"/>
    <line x1="12" y1="8"  x2="5"  y2="16"/>
    <line x1="12" y1="8"  x2="19" y2="16"/>
    <line x1="5"  y1="19" x2="19" y2="19"/>
  </svg>
);
const IconSettings = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06
      a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09
      A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83
      l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09
      A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83
      l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09
      a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83
      l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09
      a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconPower = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0"/>
    <line x1="12" y1="2" x2="12" y2="12"/>
  </svg>
);
const IconChevron = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const IconMenu = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const NAV_ITEMS = [
  { Icon: IconGrid,     label: 'Dashboard',   to: '/dashboard' },
  { Icon: IconChat,     label: 'Secure Chat', to: '/chat'      },
  { Icon: IconNetwork,  label: 'Network',     to: '/network'   },
  { Icon: IconSettings, label: 'Settings',    to: '/settings'  },
  { Icon: IconUser,     label: 'Profile',     to: '/profile'   },
];

const itemVariants = {
  hidden:  { opacity: 0, x: -14 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: 0.06 + i * 0.07, duration: 0.28, ease: 'easeOut' },
  }),
};

function Sidebar() {
  const { pathname } = useLocation();
  const navigate     = useNavigate();
  const { settings } = useSettings();
  const [collapsed,   setCollapsed]   = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  /* Close mobile drawer on route change */
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMobileOpen(false); }, [pathname]); // pathname change = nav happened, safe to sync UI state

  /* Derive display initial from username */
  const username  = settings.username ?? 'operator_01';
  const initial   = username[0]?.toUpperCase() ?? 'U';

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(o => !o)}
        aria-label="Open navigation menu"
      >
        <IconMenu />
      </button>

      {/* Mobile backdrop */}
      <div
        className={`sidebar-mobile-backdrop${mobileOpen ? ' visible' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      <aside
        className={`app-sidebar${collapsed ? ' collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        {/* ── Logo ────────────────────────────────── */}
        <motion.div
          className="app-sidebar-logo"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
        >
          <div className="app-sidebar-logo-icon">
            <IconBrand />
          </div>

          <div className="sidebar-brand">
            <span className="app-sidebar-logo-text">Ondrix</span>
            <span className="app-sidebar-logo-tag">secure · anon</span>
          </div>

          <button
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <IconChevron />
          </button>
        </motion.div>

        {/* ── Section label ───────────────────────── */}
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              className="sidebar-section-label"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              Navigation
            </motion.span>
          )}
        </AnimatePresence>

        {/* ── Nav ─────────────────────────────────── */}
        <nav className="app-sidebar-nav">
          {NAV_ITEMS.map(({ Icon, label, to }, i) => {
            const isActive = pathname === to;
            return (
              <motion.div
                key={to}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  to={to}
                  className={`app-nav-item${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  data-tooltip={label}
                  onClick={closeMobile}
                >
                  {/* Animated active background */}
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      style={{
                        position: 'absolute', inset: 0,
                        borderRadius: 10,
                        background: 'rgba(139,92,246,0.10)',
                        border: '1px solid rgba(139,92,246,0.14)',
                      }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="app-nav-icon"><Icon /></span>
                  <span className="app-nav-label">{label}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="app-sidebar-spacer" />

        {/* ── Footer ──────────────────────────────── */}
        <div className="app-sidebar-footer">

          {/* Network status */}
          <div className="sidebar-status" aria-label="Network status: online">
            <span className="sidebar-status-dot" />
            <span>Network Online</span>
          </div>

          {/* User row */}
          <div className="app-sidebar-user" role="presentation">
            <div
              className="app-sidebar-avatar"
              aria-label={`User: ${username}`}
            >
              {initial}
            </div>
            <div className="app-sidebar-user-info">
              <span className="app-sidebar-username">{username}</span>
              <span className="app-sidebar-role">Member</span>
            </div>
          </div>

          {/* Disconnect */}
          <motion.button
            className="app-nav-item logout"
            onClick={() => navigate('/login')}
            aria-label="Disconnect from network"
            data-tooltip="Disconnect"
            whileTap={{ scale: 0.96 }}
          >
            <span className="app-nav-icon"><IconPower /></span>
            <span className="app-nav-label">Disconnect</span>
          </motion.button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

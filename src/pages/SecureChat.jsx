import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import { fireNotification } from '../context/SettingsContext';
import '../styles/Chat.css';

/* ════════════════════════════════════════════════════════
   SVG ICONS
   ════════════════════════════════════════════════════════ */
const IconLock = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconShield = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconSend = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const IconAttach = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19
      a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);
const IconSearch = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconMore = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/>
    <circle cx="12" cy="19" r="1"/>
  </svg>
);
const IconMsgEmpty = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <line x1="9" y1="10" x2="15" y2="10"/>
    <line x1="9" y1="14" x2="13" y2="14"/>
  </svg>
);

/* ── Route Inspector icons ────────────────────────────── */
const IconRoute = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 3 21 7 17 11"/>
    <path d="M3 11V7a4 4 0 0 1 4-4h14"/>
    <polyline points="7 21 3 17 7 13"/>
    <path d="M21 13v4a4 4 0 0 1-4 4H3"/>
  </svg>
);
const IconClose = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconPin = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="17" x2="12" y2="22"/>
    <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>
  </svg>
);
const IconReply = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 17 4 12 9 7"/>
    <path d="M20 18v-2a4 4 0 0 0-4-4H4"/>
  </svg>
);
const IconCopy = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);
const IconTrash = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/>
    <path d="M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);
const IconShieldFill = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconClock = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

/* ════════════════════════════════════════════════════════
   ROUTE INSPECTOR — per-message metadata
   ════════════════════════════════════════════════════════ */
const RTX_POOL = ['RTX-01','RTX-02','RTX-03','RTX-04','RTX-05',
                  'RTX-06','RTX-07','RTX-08','RTX-09','RTX-10'];

function getMsgRoute(msg) {
  const seed   = (typeof msg.id === 'number' ? msg.id : 0) + msg.text.length;
  const hops   = 2 + (seed % 4);
  const relays = [];
  for (let i = 0; i < hops; i++) {
    relays.push(RTX_POOL[(seed * (i + 3)) % RTX_POOL.length]);
  }
  const latency = 18 + (seed % 80);
  const route   = ['Ghost_41', 'Gateway', ...relays, 'Nova_88'];
  return { hops, latency, route };
}

function routeNodeColor(index, total) {
  if (index === 0)         return '#22d3ee';
  if (index === total - 1) return '#34d399';
  if (index === 1)         return '#f59e0b';
  return '#a78bfa';
}

function RouteInspector({ msg, onClose }) {
  const { hops, latency, route } = getMsgRoute(msg);
  return (
    <>
      <motion.div
        className="ri-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.aside
        className="ri-drawer"
        role="complementary"
        aria-label="Message Route Inspector"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 340, damping: 34 }}
      >
        <div className="ri-header">
          <div className="ri-header-left">
            <span className="ri-header-icon"><IconRoute /></span>
            <div>
              <div className="ri-title">Route Inspector</div>
              <div className="ri-subtitle">Simulated trace · AES-256</div>
            </div>
          </div>
          <button className="ri-close" onClick={onClose} aria-label="Close inspector">
            <IconClose />
          </button>
        </div>
        <div className="ri-section">
          <div className="ri-section-label">MESSAGE</div>
          <div className="ri-msg-preview">
            <span className="ri-msg-text">"{msg.text}"</span>
            <span className="ri-msg-time">{msg.time}</span>
          </div>
        </div>
        <div className="ri-section">
          <div className="ri-section-label">TRANSMISSION DETAILS</div>
          <div className="ri-stats">
            <div className="ri-stat">
              <span className="ri-stat-icon ri-stat-cyan"><IconShieldFill /></span>
              <div>
                <div className="ri-stat-val">AES-256</div>
                <div className="ri-stat-lbl">Encryption</div>
              </div>
            </div>
            <div className="ri-stat">
              <span className="ri-stat-icon ri-stat-purple"><IconRoute /></span>
              <div>
                <div className="ri-stat-val">{hops}</div>
                <div className="ri-stat-lbl">Hop Count</div>
              </div>
            </div>
            <div className="ri-stat">
              <span className="ri-stat-icon ri-stat-amber"><IconClock /></span>
              <div>
                <div className="ri-stat-val">{latency}ms</div>
                <div className="ri-stat-lbl">Latency</div>
              </div>
            </div>
          </div>
        </div>
        <div className="ri-section ri-section-grow">
          <div className="ri-section-label">ACTIVE ROUTE</div>
          <div className="ri-route-chain">
            {route.map((node, i) => {
              const color = routeNodeColor(i, route.length);
              const isLast = i === route.length - 1;
              return (
                <div key={i} className="ri-route-step">
                  <div className="ri-node" style={{ borderColor: `${color}55` }}>
                    <span className="ri-node-dot" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                    <span className="ri-node-name" style={{ color }}>{node}</span>
                    <span className="ri-node-type">
                      {i === 0 ? 'Sender' : i === route.length - 1 ? 'Receiver' : i === 1 ? 'Gateway' : 'Relay'}
                    </span>
                  </div>
                  {!isLast && (
                    <div className="ri-connector">
                      <div className="ri-connector-line" />
                      <div className="ri-connector-arrow">↓</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="ri-footer">
          <span className="ri-footer-dot" />
          <span>Simulated end-to-end route · {route.length - 2} relay node{hops !== 1 ? 's' : ''}</span>
        </div>
      </motion.aside>
    </>
  );
}

/* ════════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════════ */
const CONTACTS = [
  { id:1, name:'anon_x47',  initials:'AX', color:'#8b5cf6', status:'online',  lastMsg:'Hey, are you there?',  time:'2m',        unread:3 },
  { id:2, name:'ghost_99',  initials:'GH', color:'#22d3ee', status:'online',  lastMsg:'Message received ✓',   time:'14m',       unread:0 },
  { id:3, name:'shadow_k',  initials:'SK', color:'#0ea5e9', status:'away',    lastMsg:'Will be back soon',     time:'1h',        unread:1 },
  { id:4, name:'nova_v',    initials:'NV', color:'#10b981', status:'online',  lastMsg:'Got it, thanks!',       time:'3h',        unread:0 },
  { id:5, name:'cipher_z',  initials:'CZ', color:'#f59e0b', status:'offline', lastMsg:'See you around',        time:'Yesterday', unread:0 },
  { id:6, name:'wraith_00', initials:'W0', color:'#f43f5e', status:'offline', lastMsg:'Route #3 is down',      time:'Yesterday', unread:0 },
];

const HISTORY = {
  1: [
    { id:1,  from:'them', text:'Hey, are you there?',                         time:'10:42', date:'Today' },
    { id:2,  from:'me',   text:"Yeah, what's up?",                            time:'10:43', date:'Today' },
    { id:3,  from:'them', text:'Just checking in. The new route is working.',  time:'10:43', date:'Today' },
    { id:4,  from:'me',   text:'Nice, which one?',                             time:'10:44', date:'Today' },
    { id:5,  from:'them', text:'RTX-07 — latency dropped by 40ms.',            time:'10:44', date:'Today' },
    { id:6,  from:'them', text:'Cut the hops from 5 to 3.',                    time:'10:44', date:'Today' },
    { id:7,  from:'me',   text:"That's solid. Keep an eye on it tonight.",     time:'10:46', date:'Today' },
    { id:8,  from:'them', text:'Will do 👍',                                   time:'10:48', date:'Today' },
  ],
  2: [
    { id:1, from:'me',   text:'Hey ghost, any updates?',  time:'09:10', date:'Today' },
    { id:2, from:'them', text:'All clear on my end.',     time:'09:12', date:'Today' },
    { id:3, from:'them', text:'Message received ✓',       time:'09:14', date:'Today' },
  ],
  3: [
    { id:1, from:'them', text:'Going offline for a bit.', time:'Yesterday', date:'Yesterday' },
    { id:2, from:'them', text:'Will be back soon',        time:'Yesterday', date:'Yesterday' },
  ],
  4: [
    { id:1, from:'me',   text:'Did the patch go through?', time:'07:30', date:'Today' },
    { id:2, from:'them', text:'Got it, thanks!',            time:'07:35', date:'Today' },
  ],
  5: [{ id:1, from:'them', text:'See you around',            time:'Yesterday', date:'Yesterday' }],
  6: [
    { id:1, from:'them', text:'Route #3 is down',            time:'Yesterday', date:'Yesterday' },
    { id:2, from:'me',   text:'On it, switching to #4.',     time:'Yesterday', date:'Yesterday' },
  ],
};

let nextId = 100;
function uid() { return nextId++; }

const REPLIES = ['Got it 👍', 'Understood.', 'Roger that.', 'Noted.', 'On it.', '✓', 'Copy that.', '10-4.'];

/* ════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ════════════════════════════════════════════════════════ */

/* ── Pinned Message Banner ────────────────────────────── */
function PinnedMessageBanner({ message, onClear }) {
  const snippet = message.text.length > 60
    ? message.text.slice(0, 60) + '…'
    : message.text;

  return (
    <motion.div
      className="sc-pinned-banner"
      role="status"
      aria-label="Pinned message"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '7px 20px',
        background: 'rgba(6, 18, 30, 0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(34, 211, 238, 0.12)',
        borderLeft: '3px solid var(--accent-primary, #22d3ee)',
        flexShrink: 0,
        transition: 'box-shadow 0.2s ease',
      }}
    >
      {/* Pin icon */}
      <span style={{
        display: 'flex',
        alignItems: 'center',
        color: 'var(--accent-primary, #22d3ee)',
        flexShrink: 0,
        opacity: 0.85,
      }}>
        <IconPin />
      </span>

      {/* Label + snippet */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'var(--mono, monospace)',
          fontSize: '8px',
          fontWeight: 700,
          color: 'var(--accent-primary, #22d3ee)',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginBottom: '2px',
          opacity: 0.7,
        }}>
          Pinned Message
        </div>
        <div style={{
          fontFamily: 'var(--mono, monospace)',
          fontSize: '11.5px',
          color: 'rgba(255, 255, 255, 0.72)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {snippet}
        </div>
      </div>

      {/* Clear button */}
      <button
        onClick={onClear}
        aria-label="Unpin message"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'rgba(255,255,255,0.3)',
          display: 'flex',
          alignItems: 'center',
          padding: '4px',
          borderRadius: '6px',
          flexShrink: 0,
          transition: 'color 0.2s ease, background 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--accent-primary, #22d3ee)';
          e.currentTarget.style.background = 'rgba(34, 211, 238, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'rgba(255,255,255,0.3)';
          e.currentTarget.style.background = 'none';
        }}
      >
        <IconClose />
      </button>
    </motion.div>
  );
}

/* ── Replying-To Context Bar ──────────────────────────── */
function ReplyingToBar({ replyingTo, contact, onClear }) {
  const senderLabel = replyingTo.from === 'me' ? 'yourself' : contact.name;
  const snippet = replyingTo.text.length > 55
    ? replyingTo.text.slice(0, 55) + '…'
    : replyingTo.text;

  return (
    <motion.div
      className="sc-replying-bar"
      role="status"
      aria-label={`Replying to ${senderLabel}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '7px 14px',
        background: 'rgba(10, 5, 26, 0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(139, 92, 246, 0.12)',
        borderLeft: '3px solid var(--accent-secondary, #8b5cf6)',
        flexShrink: 0,
        transition: 'box-shadow 0.2s ease',
      }}
    >
      {/* Reply icon */}
      <span style={{
        display: 'flex',
        alignItems: 'center',
        color: 'var(--accent-secondary, #8b5cf6)',
        flexShrink: 0,
        opacity: 0.85,
      }}>
        <IconReply />
      </span>

      {/* Label + snippet */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'var(--mono, monospace)',
          fontSize: '8px',
          fontWeight: 700,
          color: 'var(--accent-secondary, #8b5cf6)',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginBottom: '2px',
          opacity: 0.75,
        }}>
          Replying to {senderLabel}
        </div>
        <div style={{
          fontFamily: 'var(--mono, monospace)',
          fontSize: '11.5px',
          color: 'rgba(255, 255, 255, 0.62)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {snippet}
        </div>
      </div>

      {/* Clear button */}
      <button
        onClick={onClear}
        aria-label="Cancel reply"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'rgba(255,255,255,0.3)',
          display: 'flex',
          alignItems: 'center',
          padding: '4px',
          borderRadius: '6px',
          flexShrink: 0,
          transition: 'color 0.2s ease, background 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--accent-secondary, #8b5cf6)';
          e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'rgba(255,255,255,0.3)';
          e.currentTarget.style.background = 'none';
        }}
      >
        <IconClose />
      </button>
    </motion.div>
  );
}

function ContactItem({ contact, active, onClick }) {
  return (
    <motion.div
      className={`contact-item${active ? ' active' : ''}`}
      onClick={onClick}
      role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`Open conversation with ${contact.name}`}
      whileHover={{ x: 3 }}
      transition={{ duration: 0.14 }}
    >
      <div className="contact-avatar-wrap">
        <div className="contact-avatar" style={{ backgroundColor: contact.color }}>
          {contact.initials}
        </div>
        <span className={`contact-status-dot ${contact.status}`} />
      </div>
      <div className="contact-info">
        <div className="contact-info-row">
          <span className="contact-name">{contact.name}</span>
          <span className="contact-time">{contact.time}</span>
        </div>
        <div className="contact-preview-row">
          <span className="contact-preview">{contact.lastMsg}</span>
          {contact.unread > 0 && (
            <motion.span
              className="contact-unread"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              {contact.unread}
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function MessageRow({ msg, prevMsg, contact, allMessages, onInspect, onPin, onReply, onCopy, onDelete }) {
  const isOut       = msg.from === 'me';
  const consecutive = prevMsg && prevMsg.from === msg.from;
  const [hovered, setHovered] = useState(false);

  // Resolve the original quoted message from replyToId
  const quotedMsg = msg.replyToId != null
    ? (allMessages ?? []).find((m) => m.id === msg.replyToId) ?? null
    : null;

  return (
    <motion.div
      className={`message-row ${isOut ? 'outgoing' : 'incoming'}${consecutive ? ' consecutive' : ''}`}
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0,  scale: 1 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Mini avatar — incoming only */}
      {!isOut && (
        <div className="message-row-avatar" style={{ backgroundColor: contact.color }}>
          {contact.initials}
        </div>
      )}

      {/* Bubble + meta wrapper — position:relative to anchor the action menu */}
      <div className="message-group" style={{ position: 'relative' }}>

        {/* ── Hover action menu ──────────────────────────
            Glass pill: Reply · Copy · Pin · Delete
            Floats above the bubble, opposite to bubble side.
        ───────────────────────────────────────────────── */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className={`msg-action-menu ${isOut ? 'msg-action-menu--out' : 'msg-action-menu--in'}`}
              role="toolbar"
              aria-label="Message actions"
              initial={{ opacity: 0, y: 4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              <button
                className="msg-action-btn"
                aria-label="Reply to message"
                title="Reply"
                onClick={(e) => { e.stopPropagation(); onReply(msg); }}
              >
                <IconReply />
              </button>
              <button
                className="msg-action-btn"
                aria-label="Copy message text"
                title="Copy"
                onClick={(e) => { e.stopPropagation(); onCopy(msg); }}
              >
                <IconCopy />
              </button>
              <button
                className="msg-action-btn"
                aria-label="Pin message"
                title="Pin"
                onClick={(e) => { e.stopPropagation(); onPin(msg); }}
              >
                <IconPin />
              </button>
              <button
                className="msg-action-btn msg-action-btn--danger"
                aria-label="Delete message"
                title="Delete"
                onClick={(e) => { e.stopPropagation(); onDelete(msg); }}
              >
                <IconTrash />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bubble ─────────────────────────────────── */}
        <div
          className="message-bubble"
          onClick={() => onInspect(msg)}
          title="Click to inspect route"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onInspect(msg)}
          aria-label="Inspect message route"
        >
          {/* ── Inline reply-to preview ──────────────
              Rendered only when this message is a reply.
              Semi-transparent mini-bubble above the text.
          ─────────────────────────────────────────────── */}
          {quotedMsg && (
            <div
              className={`msg-reply-preview ${isOut ? 'msg-reply-preview--out' : 'msg-reply-preview--in'}`}
              aria-label="Quoted message"
            >
              <span className="msg-reply-preview__sender">
                {quotedMsg.from === 'me' ? 'You' : contact.name}
              </span>
              <span className="msg-reply-preview__text">
                {quotedMsg.text.length > 60
                  ? quotedMsg.text.slice(0, 60) + '…'
                  : quotedMsg.text}
              </span>
            </div>
          )}

          {msg.text}

          {/* Inline timestamp anchored to the bottom-right of the bubble text */}
          <span className="message-bubble-ts" aria-hidden="true">{msg.time}</span>

          <span className="message-bubble-hint">🔍</span>
        </div>

        {/* ── Meta row (lock + read receipt) ─────────── */}
        <div className="message-meta">
          <span className="message-lock" aria-label="End-to-end encrypted"><IconLock /></span>
          {isOut && <span className="message-status">✓✓</span>}
        </div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   PAGE
   ════════════════════════════════════════════════════════ */
function SecureChat() {
  const [activeId,     setActiveId]     = useState(1);
  const [search,       setSearch]       = useState('');
  const [messages,     setMessages]     = useState(HISTORY);
  const [draft,        setDraft]        = useState('');
  const [inspectedMsg, setInspectedMsg] = useState(null);

  /* ── New state variables ───────────────────────────── */
  const [searchQuery,  setSearchQuery]  = useState('');
  const [pinnedMessage, setPinnedMessage] = useState(null);   // object | null
  const [replyingTo,   setReplyingTo]   = useState(null);     // object | null
  const [isTyping,     setIsTyping]     = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef       = useRef(null);
  const typingTimer    = useRef(null);

  const openInspector  = useCallback((msg) => setInspectedMsg(msg), []);
  const closeInspector = useCallback(() => setInspectedMsg(null), []);
  const pinMessage     = useCallback((msg) => setPinnedMessage(msg), []);
  const replyToMessage = useCallback((msg) => { setReplyingTo(msg); inputRef.current?.focus(); }, []);

  const copyMessage = useCallback((msg) => {
    navigator.clipboard.writeText(msg.text).then(() => {
      fireNotification('success', 'Message copied to clipboard');
    }).catch(() => {
      fireNotification('error', 'Copy failed');
    });
  }, []);

  const deleteMessage = useCallback((msg) => {
    setMessages((prev) => ({
      ...prev,
      [activeId]: (prev[activeId] ?? []).filter((m) => m.id !== msg.id),
    }));
  }, [activeId]);

  const activeContact = CONTACTS.find((c) => c.id === activeId);
  const thread        = messages[activeId] ?? [];

  /* Filter contact list by sidebar search */
  const filteredContacts = CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  /* Filter messages by searchQuery (case-insensitive); show all when empty */
  const displayedMessages = searchQuery.trim()
    ? thread.filter((msg) =>
        msg.text.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : thread;

  /* Scroll to bottom on new messages / typing state */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread, isTyping]);

  /* ── Ambient typing simulation ─────────────────────
     Randomly shows the typing indicator for online contacts
     every 4–9 seconds while not already replying.        */
  useEffect(() => {
    const contact = CONTACTS.find((c) => c.id === activeId);
    // Only simulate for online contacts
    if (!contact || contact.status !== 'online') return;

    let cancelled = false;

    function scheduleNext() {
      if (cancelled) return;
      // Random delay 4–9 seconds between typing bursts
      const delay = 4000 + Math.random() * 5000;
      const timer = setTimeout(() => {
        if (cancelled) return;
        setIsTyping(true);
        // Show dots for 1.5–3 seconds then hide
        const showFor = 1500 + Math.random() * 1500;
        const hideTimer = setTimeout(() => {
          if (cancelled) return;
          setIsTyping(false);
          scheduleNext();
        }, showFor);
        // Store hide timer so we can cancel it
        typingTimer._ambientHide = hideTimer;
      }, delay);
      typingTimer._ambient = timer;
    }

    scheduleNext();

    return () => {
      cancelled = true;
      clearTimeout(typingTimer._ambient);
      clearTimeout(typingTimer._ambientHide);
      setIsTyping(false);
    };
  // Re-run when the active contact changes
  }, [activeId]);

  /* Simulated reply */
  function simulateReply(cid) {
    clearTimeout(typingTimer.current);
    setIsTyping(true);
    typingTimer.current = setTimeout(() => {
      setIsTyping(false);
      const text = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      const now  = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => ({
        ...prev,
        [cid]: [...(prev[cid] ?? []), { id: uid(), from: 'them', text, time: now, date: 'Today' }],
      }));
      fireNotification('message', `from contact #${cid}`);
    }, 1400 + Math.random() * 1000);
  }

  function sendMessage() {
    const text = draft.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: uid(),
      from: 'me',
      text,
      time: now,
      date: 'Today',
      // Attach reply reference when replying to a message
      ...(replyingTo ? { replyToId: replyingTo.id } : {}),
    };
    setMessages((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] ?? []), newMsg],
    }));
    setDraft('');
    setReplyingTo(null);
    inputRef.current?.focus();
    simulateReply(activeId);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function selectContact(id) {
    setActiveId(id);
    setIsTyping(false);
    setSearchQuery('');
    clearTimeout(typingTimer.current);
  }

  /* Build message list with date dividers — uses filtered messages */
  function renderThread() {
    if (displayedMessages.length === 0) {
      return (
        <div className="chat-empty">
          <div className="chat-empty-icon"><IconMsgEmpty /></div>
          <p>// No messages match your search.</p>
        </div>
      );
    }

    const items = [];
    let lastDate = null;
    displayedMessages.forEach((msg, i) => {
      if (msg.date !== lastDate) {
        lastDate = msg.date;
        items.push(
          <div key={`divider-${msg.id}`} className="date-divider">
            <span>{msg.date}</span>
          </div>
        );
      }
      items.push(
        <MessageRow
          key={msg.id}
          msg={msg}
          prevMsg={displayedMessages[i - 1] ?? null}
          contact={activeContact}
          allMessages={thread}
          onInspect={openInspector}
          onPin={pinMessage}
          onReply={replyToMessage}
          onCopy={copyMessage}
          onDelete={deleteMessage}
        />
      );
    });
    return items;
  }

  const statusLabel = {
    online:  '● Online',
    away:    '◐ Away',
    offline: '○ Offline',
  }[activeContact.status];

  return (
    <div className="chat-page">
      <Sidebar />

      {/* ════════════════════════════════════════════
          CONTACTS PANEL
          ════════════════════════════════════════════ */}
      <aside className="contacts-panel">
        <div className="contacts-header">
          <div className="contacts-header-top">
            <span className="contacts-title">Secure Channels</span>
            <button className="contacts-new-btn" aria-label="New conversation">＋</button>
          </div>
          <div className="contacts-search-wrap">
            <span className="contacts-search-icon"><IconSearch /></span>
            <input
              className="contacts-search"
              type="text"
              placeholder="Search nodes…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search contacts"
            />
          </div>
        </div>

        <div className="contacts-list" role="list">
          <AnimatePresence>
            {filteredContacts.map((c) => (
              <ContactItem
                key={c.id}
                contact={c}
                active={c.id === activeId}
                onClick={() => selectContact(c.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      </aside>

      {/* ════════════════════════════════════════════
          CHAT AREA
          ════════════════════════════════════════════ */}
      <section className="chat-area" aria-label={`Conversation with ${activeContact.name}`}>

        {/* ── Header ──────────────────────────────── */}
        <header className="chat-header">
          <div className="chat-header-left">
            <div className="chat-header-avatar-wrap">
              <div className="chat-header-avatar" style={{ backgroundColor: activeContact.color }}>
                {activeContact.initials}
              </div>
              <div className={`chat-header-avatar-ring ${activeContact.status}`} />
            </div>
            <div>
              <div className="chat-header-name-row">
                <span className="chat-header-name">{activeContact.name}</span>
                <span className="encrypted-badge">
                  <IconShield size={9} />
                  Encrypted · demo
                </span>
              </div>
              <span className={`chat-header-status ${activeContact.status}`}>{statusLabel}</span>
            </div>
          </div>
          <div className="chat-header-actions">
            <button className="chat-action-btn" aria-label="Search in conversation"><IconSearch /></button>
            <button className="chat-action-btn" aria-label="More options"><IconMore /></button>
          </div>
        </header>

        {/* ── Encryption info bar ──────────────────── */}
        <div className="chat-route-bar">
          <span className="route-bar-dot" />
          <span>Simulated route via</span>
          <span className="route-bar-tag">RTX-07</span>
          <span>·</span>
          <span>3 Hops</span>
          <span>·</span>
          <span style={{ color: 'var(--green-bright)' }}>AES-256 (demo)</span>
        </div>

        {/* ── Message Search Bar ───────────────────────
            Glassmorphism container, search icon + input.
            Positioned below the contact header / route bar,
            above the message history area.
        ──────────────────────────────────────────────── */}
        <div
          className="sc-search-bar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 20px',
            background: 'rgba(8, 5, 20, 0.72)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            borderBottom: '1px solid var(--border-accent, rgba(139, 92, 246, 0.18))',
            flexShrink: 0,
          }}
        >
          {/* Search icon */}
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              color: searchQuery ? 'var(--accent-primary, #8b5cf6)' : 'rgba(255,255,255,0.28)',
              transition: 'color 0.22s',
              flexShrink: 0,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            <IconSearch />
          </span>

          {/* Search input */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search messages…"
            aria-label="Search messages in conversation"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary, #e2e8f0)',
              fontFamily: 'var(--mono, monospace)',
              fontSize: '12px',
              letterSpacing: '0.03em',
            }}
            onFocus={(e) => {
              e.currentTarget.parentElement.style.borderBottom =
                '1px solid var(--accent-primary, rgba(139, 92, 246, 0.6))';
              e.currentTarget.parentElement.style.boxShadow =
                '0 2px 12px rgba(139, 92, 246, 0.12)';
            }}
            onBlur={(e) => {
              e.currentTarget.parentElement.style.borderBottom =
                '1px solid var(--border-accent, rgba(139, 92, 246, 0.18))';
              e.currentTarget.parentElement.style.boxShadow = 'none';
            }}
          />

          {/* Clear button — shown only when query is non-empty */}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted, rgba(255,255,255,0.35))',
                display: 'flex',
                alignItems: 'center',
                padding: '2px',
                transition: 'color 0.18s',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-primary, #8b5cf6)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted, rgba(255,255,255,0.35))'; }}
            >
              <IconClose />
            </button>
          )}

          {/* Match count badge */}
          {searchQuery.trim() && (
            <span
              style={{
                fontFamily: 'var(--mono, monospace)',
                fontSize: '9px',
                color: 'var(--accent-primary, #8b5cf6)',
                letterSpacing: '0.08em',
                flexShrink: 0,
                opacity: 0.8,
              }}
            >
              {displayedMessages.length} match{displayedMessages.length !== 1 ? 'es' : ''}
            </span>
          )}
        </div>

        {/* ── Pinned Message Banner ────────────────────
            Shown only when pinnedMessage is non-null.
            Sits below search bar, above message history.
        ──────────────────────────────────────────────── */}
        <AnimatePresence>
          {pinnedMessage && (
            <PinnedMessageBanner
              message={pinnedMessage}
              onClear={() => setPinnedMessage(null)}
            />
          )}
        </AnimatePresence>

        {/* ── Message history ───────────────────────── */}
        <div className="chat-messages" role="log" aria-live="polite">
          <div className="chat-messages-inner">
          {thread.length === 0 ? (
            <div className="chat-empty">
              <div className="chat-empty-icon"><IconMsgEmpty /></div>
              <p>// No messages. Initiate secure channel.</p>
            </div>
          ) : (
            renderThread()
          )}

          {/* Typing indicator — only show when not filtering */}
          <AnimatePresence>
            {isTyping && !searchQuery && (
              <motion.div
                className="message-row incoming"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.22 }}
              >
                <div
                  className="message-row-avatar"
                  style={{ backgroundColor: activeContact.color }}
                >
                  {activeContact.initials}
                </div>
                <div className="sc-typing-bubble" aria-label={`${activeContact.name} is typing`} aria-live="polite">
                  <span className="sc-typing-dot" />
                  <span className="sc-typing-dot" />
                  <span className="sc-typing-dot" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
          </div>
        </div>

        {/* ── Floating input bar ────────────────────── */}
        <div className="chat-input-outer">
          <div className="chat-input-inner">
          {/* Replying-To Context Bar — shown only when replyingTo is non-null */}
          <AnimatePresence>
            {replyingTo && (
              <ReplyingToBar
                replyingTo={replyingTo}
                contact={activeContact}
                onClear={() => setReplyingTo(null)}
              />
            )}
          </AnimatePresence>

          <div className="chat-input-bar">
            <motion.button
              className="input-attach-btn"
              aria-label="Attach file"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
            >
              <IconAttach />
            </motion.button>

            <div className="chat-input-wrap">
              <textarea
                ref={inputRef}
                className="chat-input"
                rows={1}
                placeholder={`Message to ${activeContact.name}…`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Message input"
              />
            </div>

            <motion.button
              className="chat-send-btn"
              onClick={sendMessage}
              disabled={!draft.trim()}
              aria-label="Send message"
              whileHover={draft.trim() ? { scale: 1.08 } : {}}
              whileTap={draft.trim() ? { scale: 0.90 } : {}}
            >
              <IconSend />
            </motion.button>
          </div>
          </div>
        </div>
      </section>
      {/* ════════════════════════════════════════════
          MESSAGE ROUTE INSPECTOR DRAWER
          ════════════════════════════════════════════ */}
      <AnimatePresence>
        {inspectedMsg && (
          <RouteInspector msg={inspectedMsg} onClose={closeInspector} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default SecureChat;

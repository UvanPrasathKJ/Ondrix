import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import '../styles/SystemLogs.css';

/* ════════════════════════════════════════════════════════
   ICONS
   ════════════════════════════════════════════════════════ */
const IconShield = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconAlert = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const IconNode = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3"/>
    <circle cx="19" cy="19" r="3"/>
    <circle cx="5"  cy="19" r="3"/>
    <line x1="12" y1="8"  x2="5"  y2="16"/>
    <line x1="12" y1="8"  x2="19" y2="16"/>
    <line x1="5"  y1="19" x2="19" y2="19"/>
  </svg>
);
const IconKey = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
  </svg>
);
const IconSearch = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconDownload = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const IconPause = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
  </svg>
);
const IconPlay = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);
const IconClear = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

/* ════════════════════════════════════════════════════════
   DATA  —  mock log pool
   ════════════════════════════════════════════════════════ */

// level: 'success' | 'warning' | 'error' | 'info'
// type:  'NODE' | 'ROUTE' | 'ENC' | 'SYS' | 'MSG' | 'AUTH'
const LOG_POOL = [
  { level:'success', type:'NODE',  msg:'Node RTX-15 Synced'                   },
  { level:'success', type:'NODE',  msg:'Node RTX-08 Online'                   },
  { level:'success', type:'NODE',  msg:'Node RTX-11 Connected'                },
  { level:'success', type:'ROUTE', msg:'Route Generated [RTX-07 → RTX-02]'   },
  { level:'success', type:'ROUTE', msg:'Hop Count Reduced  5 → 3'            },
  { level:'success', type:'ROUTE', msg:'Route Refreshed'                      },
  { level:'success', type:'MSG',   msg:'Message Delivered'                    },
  { level:'success', type:'MSG',   msg:'Packet Acknowledged'                  },
  { level:'success', type:'ENC',   msg:'Key Rotation Complete'                },
  { level:'success', type:'ENC',   msg:'Handshake Verified'                   },
  { level:'success', type:'ENC',   msg:'Encryption Active  [AES-256]'         },
  { level:'success', type:'SYS',   msg:'Failover Complete  RTX-04 active'     },
  { level:'success', type:'SYS',   msg:'Heartbeat OK'                         },
  { level:'success', type:'SYS',   msg:'Network Initialised'                  },
  { level:'success', type:'AUTH',  msg:'Auth Token Renewed'                   },
  { level:'success', type:'NET',   msg:'Bandwidth Optimised'                  },
  { level:'success', type:'NET',   msg:'Latency Improved  8ms → 4ms'         },
  { level:'warning', type:'NODE',  msg:'Node RTX-02 High Latency  38ms'       },
  { level:'warning', type:'NODE',  msg:'Node RTX-13 Degraded Performance'     },
  { level:'warning', type:'ROUTE', msg:'Route RTX-05 High Load  91%'          },
  { level:'warning', type:'SYS',   msg:'Memory Usage 78%'                     },
  { level:'warning', type:'SYS',   msg:'CPU Spike Detected  85%'              },
  { level:'warning', type:'ENC',   msg:'Cert Expiry in 7 days'                },
  { level:'warning', type:'AUTH',  msg:'Failed Login Attempt  anon_x47'       },
  { level:'error',   type:'NODE',  msg:'Node RTX-06 Offline'                  },
  { level:'error',   type:'NODE',  msg:'Node RTX-03 Unreachable'              },
  { level:'error',   type:'ROUTE', msg:'Route RTX-13 Timeout'                 },
  { level:'error',   type:'SYS',   msg:'Packet Loss  12%  on RTX-10'          },
  { level:'error',   type:'AUTH',  msg:'Brute Force Detected  IP blocked'     },
  { level:'error',   type:'ENC',   msg:'Decryption Failed  corrupt payload'   },
  { level:'info',    type:'SYS',   msg:'Scheduled Maintenance in 2h'          },
  { level:'info',    type:'ENC',   msg:'TLS 1.3 Negotiated'                   },
  { level:'info',    type:'ROUTE', msg:'Topology Updated'                     },
  { level:'info',    type:'NODE',  msg:'Node RTX-09 Idle'                     },
];

// 25 seed entries pre-populated so the page looks full on first load
const SEED_COUNT = 25;
let logSeq = 1;

function tsNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  });
}

function seededEntry(index) {
  const tpl = LOG_POOL[index % LOG_POOL.length];
  // Back-fill timestamps a few minutes apart for the seed data
  const d = new Date();
  d.setSeconds(d.getSeconds() - (SEED_COUNT - index) * 18);
  const time = d.toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  });
  return { ...tpl, id: logSeq++, time };
}

const INITIAL_LOGS = Array.from({ length: SEED_COUNT }, (_, i) => seededEntry(i));

/* ════════════════════════════════════════════════════════
   CONSTANTS / HELPERS
   ════════════════════════════════════════════════════════ */
const LEVEL_COLOR = {
  success: 'var(--green-bright)',
  warning: 'var(--amber)',
  error:   '#fb7185',
  info:    'var(--cyan)',
};
const LEVEL_PREFIX = { success: '✓', warning: '⚠', error: '✕', info: '·' };
const LEVEL_BG = {
  success: 'rgba(16,185,129,0.08)',
  warning: 'rgba(245,158,11,0.08)',
  error:   'rgba(244,63,94,0.08)',
  info:    'rgba(34,211,238,0.07)',
};
const LEVEL_BORDER = {
  success: 'rgba(16,185,129,0.18)',
  warning: 'rgba(245,158,11,0.18)',
  error:   'rgba(244,63,94,0.18)',
  info:    'rgba(34,211,238,0.15)',
};
const TYPE_FILTERS = ['ALL', 'SUCCESS', 'WARNING', 'ERROR', 'ROUTE', 'NODE'];

/* ════════════════════════════════════════════════════════
   STAT CARD
   ════════════════════════════════════════════════════════ */
function StatCard({ label, value, icon: Icon, accent, delta }) {
  return (
    <motion.div
      className={`sl-stat sl-stat-${accent}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -3, transition: { duration: 0.16 } }}
    >
      <div className="sl-stat-header">
        <span className="sl-stat-label">{label}</span>
        <span className={`sl-stat-icon sl-icon-${accent}`}><Icon /></span>
      </div>
      <div className="sl-stat-value">{value}</div>
      {delta && <div className={`sl-stat-delta sl-delta-${delta.dir}`}>{delta.text}</div>}
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   LIVE CLOCK
   ════════════════════════════════════════════════════════ */
function LiveClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const tick = () => setT(new Date().toLocaleTimeString([], { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="sl-clock">{t}</span>;
}

/* ════════════════════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════════════════════ */
export default function SystemLogs() {
  const [logs,    setLogs]    = useState(INITIAL_LOGS);
  const [paused,  setPaused]  = useState(false);
  const [filter,  setFilter]  = useState('ALL');
  const [search,  setSearch]  = useState('');
  const bottomRef  = useRef(null);
  const pausedRef  = useRef(false);
  const tableRef   = useRef(null);

  useEffect(() => { pausedRef.current = paused; }, [paused]);

  // Live stream — random entry every 2.5–6s
  useEffect(() => {
    const schedule = () => {
      const delay = 2500 + Math.random() * 3500;
      return setTimeout(() => {
        if (!pausedRef.current) {
          const tpl = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)];
          setLogs(prev => {
            const next = [...prev, { ...tpl, id: logSeq++, time: tsNow() }];
            return next.length > 300 ? next.slice(-300) : next;
          });
        }
        timerId = schedule();
      }, delay);
    };
    let timerId = schedule();
    return () => clearTimeout(timerId);
  }, []);

  // Auto-scroll when not paused and no search/filter active
  useEffect(() => {
    if (!paused && filter === 'ALL' && !search) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, paused, filter, search]);

  // Derive visible rows
  const visible = logs.filter(l => {
    const matchFilter =
      filter === 'ALL'     ? true :
      filter === 'SUCCESS' ? l.level === 'success' :
      filter === 'WARNING' ? l.level === 'warning'  :
      filter === 'ERROR'   ? l.level === 'error'    :
      filter === 'ROUTE'   ? l.type === 'ROUTE'     :
      filter === 'NODE'    ? l.type === 'NODE'       : true;
    const matchSearch = search
      ? (l.msg.toLowerCase().includes(search.toLowerCase()) ||
         l.type.toLowerCase().includes(search.toLowerCase()))
      : true;
    return matchFilter && matchSearch;
  });

  // Stats derived from all logs
  const errorsToday   = logs.filter(l => l.level === 'error').length;
  const warningsToday = logs.filter(l => l.level === 'warning').length;
  const nodeFailures  = logs.filter(l => l.level === 'error' && l.type === 'NODE').length;
  const encEvents     = logs.filter(l => l.type === 'ENC').length;

  // Export helpers
  const exportTXT = useCallback(() => {
    const lines = visible.map(l => `${l.time}  [${l.level.toUpperCase().padEnd(7)}]  [${l.type.padEnd(5)}]  ${l.msg}`);
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    triggerDownload(blob, 'system-logs.txt');
  }, [visible]);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(visible, null, 2)], { type: 'application/json' });
    triggerDownload(blob, 'system-logs.json');
  }, [visible]);

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
  }

  const clearLogs = () => setLogs([]);

  return (
    <div className="sl-page">
      <Sidebar />

      <main className="sl-main">

        {/* ── Header ──────────────────────────────── */}
        <header className="sl-header">
          <div className="sl-header-left">
            <h1 className="sl-title">System Logs</h1>
            <span className={`sl-live-badge${paused ? ' sl-live-paused' : ''}`}>
              <span className="sl-live-dot" />
              {paused ? 'PAUSED' : 'LIVE'}
            </span>
          </div>
          <div className="sl-header-right">
            <LiveClock />
            <span className="sl-entry-count">{logs.length} entries</span>
          </div>
        </header>

        <div className="sl-content">

          {/* ── Stat cards ──────────────────────── */}
          <div className="sl-stats-grid">
            <StatCard label="Errors Today"       value={errorsToday}   icon={IconAlert}  accent="red"    delta={{ dir:'up',   text:`+${errorsToday} today` }} />
            <StatCard label="Warnings"           value={warningsToday} icon={IconAlert}  accent="amber"  delta={{ dir:'up',   text:`+${warningsToday} today` }} />
            <StatCard label="Node Failures"      value={nodeFailures}  icon={IconNode}   accent="purple" delta={{ dir:'down', text:`${nodeFailures} failures` }} />
            <StatCard label="Encryption Events"  value={encEvents}     icon={IconKey}    accent="cyan"   delta={{ dir:'up',   text:`+${encEvents} events` }} />
          </div>

          {/* ── Toolbar ─────────────────────────── */}
          <div className="sl-toolbar">

            {/* Filter pills */}
            <div className="sl-filters" role="group" aria-label="Log level filter">
              {TYPE_FILTERS.map(f => (
                <button
                  key={f}
                  className={`sl-filter-btn sl-f-${f.toLowerCase()}${filter === f ? ' active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="sl-search-wrap">
              <span className="sl-search-icon"><IconSearch /></span>
              <input
                className="sl-search"
                type="text"
                placeholder="Search logs… e.g. RTX-13"
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Search logs"
              />
              {search && (
                <button className="sl-search-clear" onClick={() => setSearch('')} aria-label="Clear search">✕</button>
              )}
            </div>

            {/* Actions */}
            <div className="sl-actions">
              <button
                className={`sl-action-btn${paused ? ' sl-btn-resume' : ' sl-btn-pause'}`}
                onClick={() => setPaused(p => !p)}
                aria-label={paused ? 'Resume log stream' : 'Pause log stream'}
              >
                {paused ? <><IconPlay /> RESUME</> : <><IconPause /> PAUSE</>}
              </button>
              <button className="sl-action-btn sl-btn-export" onClick={exportTXT} aria-label="Download TXT">
                <IconDownload /> TXT
              </button>
              <button className="sl-action-btn sl-btn-export" onClick={exportJSON} aria-label="Download JSON">
                <IconDownload /> JSON
              </button>
              <button className="sl-action-btn sl-btn-clear" onClick={clearLogs} aria-label="Clear logs">
                <IconClear /> CLEAR
              </button>
            </div>
          </div>

          {/* ── Log table ───────────────────────── */}
          <div className="sl-table-wrap" ref={tableRef}>

            {/* Scanline overlay */}
            <div className="sl-scanlines" aria-hidden="true" />

            {/* Table head */}
            <div className="sl-table-head">
              <span className="sl-col-time">TIME</span>
              <span className="sl-col-level">LVL</span>
              <span className="sl-col-type">TYPE</span>
              <span className="sl-col-msg">MESSAGE</span>
            </div>

            {/* Table body */}
            <div className="sl-table-body" role="log" aria-live="polite" aria-label="System event log">
              {visible.length === 0 ? (
                <div className="sl-empty">
                  // no events match current filter
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {visible.map((log, i) => (
                    <motion.div
                      key={log.id}
                      className={`sl-row sl-row-${log.level}`}
                      initial={{ opacity: 0, x: -10, backgroundColor: LEVEL_BG[log.level] }}
                      animate={{ opacity: 1, x: 0,  backgroundColor: 'transparent' }}
                      transition={{ duration: 0.22 }}
                      layout={false}
                    >
                      {/* Left accent bar */}
                      <span className="sl-row-bar" style={{ background: LEVEL_COLOR[log.level] }} />

                      <span className="sl-col-time sl-time">{log.time}</span>

                      <span className="sl-col-level">
                        <span
                          className="sl-level-badge"
                          style={{
                            color:        LEVEL_COLOR[log.level],
                            background:   LEVEL_BG[log.level],
                            borderColor:  LEVEL_BORDER[log.level],
                          }}
                        >
                          {LEVEL_PREFIX[log.level]} {log.level.toUpperCase()}
                        </span>
                      </span>

                      <span className="sl-col-type">
                        <span className="sl-type-tag">{log.type}</span>
                      </span>

                      <span className="sl-col-msg sl-msg"
                        style={{ color: LEVEL_COLOR[log.level] }}>
                        {log.msg}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Result count footer */}
            <div className="sl-table-foot">
              <span className="sl-foot-left">
                Showing <strong>{visible.length}</strong> of <strong>{logs.length}</strong> entries
                {search && <> · filtered by "<em>{search}</em>"</>}
              </span>
              <span className="sl-foot-right">
                {paused ? '⏸ Stream paused' : '● Live stream active'}
              </span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

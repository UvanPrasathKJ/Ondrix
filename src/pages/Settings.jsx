import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import '../styles/Settings.css';

/* ════════════════════════════════════════════════════════
   ICONS
   ════════════════════════════════════════════════════════ */
const IconPalette = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
    <circle cx="8.5"  cy="7.5"  r=".5" fill="currentColor"/>
    <circle cx="6.5"  cy="12.5" r=".5" fill="currentColor"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688
      0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125
      a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554
      C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);
const IconZap = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconCpu = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/>
    <rect x="9" y="9" width="6" height="6"/>
    <line x1="9"  y1="1"  x2="9"  y2="4"/>  <line x1="15" y1="1"  x2="15" y2="4"/>
    <line x1="9"  y1="20" x2="9"  y2="23"/> <line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9"  x2="23" y2="9"/>  <line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1"  y1="9"  x2="4"  y2="9"/>  <line x1="1"  y1="14" x2="4"  y2="14"/>
  </svg>
);
const IconSliders = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4"  y1="21" x2="4"  y2="14"/>
    <line x1="4"  y1="10" x2="4"  y2="3"/>
    <line x1="12" y1="21" x2="12" y2="12"/>
    <line x1="12" y1="8"  x2="12" y2="3"/>
    <line x1="20" y1="21" x2="20" y2="16"/>
    <line x1="20" y1="12" x2="20" y2="3"/>
    <line x1="1"  y1="14" x2="7"  y2="14"/>
    <line x1="9"  y1="8"  x2="15" y2="8"/>
    <line x1="17" y1="16" x2="23" y2="16"/>
  </svg>
);
const IconMonitor = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);
const IconSave = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);
const IconReset = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"/>
    <path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
  </svg>
);
const IconCheck = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* ════════════════════════════════════════════════════════
   DEFAULTS + STORAGE KEY
   ════════════════════════════════════════════════════════ */
const STORAGE_KEY = 'anonchat_settings';

const DEFAULTS = {
  theme:           'cyber-purple',
  animationSpeed:  'normal',
  simulationMode:  'auto',
  crtEffect:       false,
  soundEffects:    false,
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

function saveSettings(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

/* ════════════════════════════════════════════════════════
   THEME DEFINITIONS
   ════════════════════════════════════════════════════════ */
const THEMES = [
  {
    id:    'cyber-purple',
    label: 'Cyber Purple',
    desc:  'Deep violet + cyan neon',
    dot1:  '#8b5cf6',
    dot2:  '#22d3ee',
    dot3:  '#a78bfa',
    preview: [
      'rgba(139,92,246,0.7)',
      'rgba(34,211,238,0.5)',
      'rgba(99,40,200,0.8)',
    ],
  },
  {
    id:    'midnight-blue',
    label: 'Midnight Blue',
    desc:  'Ocean deep + electric blue',
    dot1:  '#3b82f6',
    dot2:  '#06b6d4',
    dot3:  '#60a5fa',
    preview: [
      'rgba(59,130,246,0.7)',
      'rgba(6,182,212,0.5)',
      'rgba(29,78,216,0.8)',
    ],
  },
  {
    id:    'matrix-green',
    label: 'Matrix Green',
    desc:  'Terminal green + phosphor',
    dot1:  '#22c55e',
    dot2:  '#4ade80',
    dot3:  '#16a34a',
    preview: [
      'rgba(34,197,94,0.7)',
      'rgba(74,222,128,0.5)',
      'rgba(21,128,61,0.8)',
    ],
  },
];

const SPEEDS = [
  { id: 'slow',   label: 'Slow',   desc: '0.7×  relaxed' },
  { id: 'normal', label: 'Normal', desc: '1.0×  default'  },
  { id: 'fast',   label: 'Fast',   desc: '1.6×  snappy'   },
];

const SIM_MODES = [
  { id: 'auto',   label: 'Auto',   desc: 'Routes generated automatically' },
  { id: 'manual', label: 'Manual', desc: 'Trigger routes on demand'        },
];

/* ════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ════════════════════════════════════════════════════════ */

/* ── Section card wrapper ──────────────────────────────── */
function Section({ icon: Icon, title, accent, children, index }) {
  return (
    <motion.div
      className={`st-section st-section-${accent}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: index * 0.07, ease: 'easeOut' }}
    >
      <div className="st-section-head">
        <span className={`st-section-icon st-icon-${accent}`}><Icon /></span>
        <span className="st-section-title">{title}</span>
      </div>
      <div className="st-section-body">{children}</div>
    </motion.div>
  );
}

/* ── Theme card ────────────────────────────────────────── */
function ThemeCard({ theme, selected, onSelect }) {
  return (
    <button
      className={`st-theme-card${selected ? ' selected' : ''}`}
      onClick={() => onSelect(theme.id)}
      aria-label={`Select ${theme.label} theme`}
      aria-pressed={selected}
      style={selected ? {
        borderColor: theme.dot1,
        boxShadow: `0 0 0 1px ${theme.dot1}55, 0 0 20px ${theme.dot1}22`,
      } : {}}
    >
      {/* Colour preview swatches */}
      <div className="st-theme-preview">
        {theme.preview.map((c, i) => (
          <span key={i} className="st-theme-swatch" style={{ background: c }} />
        ))}
      </div>
      <div className="st-theme-info">
        <span className="st-theme-label" style={selected ? { color: theme.dot1 } : {}}>
          {theme.label}
        </span>
        <span className="st-theme-desc">{theme.desc}</span>
      </div>
      {selected && (
        <motion.span
          className="st-theme-check"
          style={{ background: theme.dot1, boxShadow: `0 0 8px ${theme.dot1}` }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <IconCheck />
        </motion.span>
      )}
      {/* Neon border shimmer on hover */}
      <span className="st-theme-shimmer" style={{ background: `linear-gradient(90deg,transparent,${theme.dot1}33,transparent)` }} />
    </button>
  );
}

/* ── Option pill row ───────────────────────────────────── */
function OptionRow({ options, value, onChange, accent }) {
  return (
    <div className="st-option-row" role="group">
      {options.map(opt => (
        <button
          key={opt.id}
          className={`st-option-btn st-opt-${accent}${value === opt.id ? ' selected' : ''}`}
          onClick={() => onChange(opt.id)}
          aria-pressed={value === opt.id}
        >
          <span className="st-opt-label">{opt.label}</span>
          <span className="st-opt-desc">{opt.desc}</span>
        </button>
      ))}
    </div>
  );
}

/* ── Toggle switch ─────────────────────────────────────── */
function Toggle({ id, label, desc, value, onChange, accent }) {
  return (
    <div className="st-toggle-row">
      <div className="st-toggle-info">
        <span className="st-toggle-label">{label}</span>
        <span className="st-toggle-desc">{desc}</span>
      </div>
      <button
        id={id}
        className={`st-toggle${value ? ' on' : ''} st-toggle-${accent}`}
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
      >
        <motion.span
          className="st-toggle-thumb"
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════════════════════ */
export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [saved,    setSaved]    = useState(false);       // flash "Saved" feedback
  const [changed,  setChanged]  = useState(false);

  const update = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setChanged(true);
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    saveSettings(settings);
    setChanged(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }, [settings]);

  const handleReset = useCallback(() => {
    setSettings({ ...DEFAULTS });
    saveSettings({ ...DEFAULTS });
    setChanged(false);
    setSaved(false);
  }, []);

  // Auto-save on every change (debounced via useEffect)
  useEffect(() => {
    if (!changed) return;
    const t = setTimeout(() => {
      saveSettings(settings);
      setChanged(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    }, 800);
    return () => clearTimeout(t);
  }, [settings, changed]);

  const activeTheme = THEMES.find(t => t.id === settings.theme) ?? THEMES[0];

  return (
    <div className="st-page">
      <Sidebar />

      <main className="st-main">

        {/* ── Header ──────────────────────────────── */}
        <motion.header
          className="st-header"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
        >
          <div className="st-header-left">
            <h1 className="st-title">Settings</h1>
            <span className="st-subtitle">// system configuration</span>
          </div>

          <div className="st-header-right">
            {/* Saved indicator */}
            <AnimatePresence>
              {saved && (
                <motion.span
                  className="st-saved-badge"
                  initial={{ opacity: 0, scale: 0.85, y: 4 }}
                  animate={{ opacity: 1, scale: 1,    y: 0 }}
                  exit={{   opacity: 0, scale: 0.85, y: -4 }}
                  transition={{ duration: 0.22 }}
                >
                  <IconCheck /> Saved
                </motion.span>
              )}
            </AnimatePresence>

            <button className="st-btn st-btn-reset" onClick={handleReset} aria-label="Reset to defaults">
              <IconReset /> Reset
            </button>
            <button
              className={`st-btn st-btn-save${changed ? ' active' : ''}`}
              onClick={handleSave}
              aria-label="Save settings"
            >
              <IconSave /> Save
            </button>
          </div>
        </motion.header>

        <div className="st-content">

          {/* ════════════════════════════════════════
              THEME
              ════════════════════════════════════════ */}
          <Section icon={IconPalette} title="Theme" accent="purple" index={0}>
            <p className="st-section-hint">
              Choose a colour palette for the interface. Changes apply immediately.
            </p>
            <div className="st-theme-grid">
              {THEMES.map(t => (
                <ThemeCard
                  key={t.id}
                  theme={t}
                  selected={settings.theme === t.id}
                  onSelect={v => update('theme', v)}
                />
              ))}
            </div>
            {/* Live preview swatch bar */}
            <div className="st-theme-bar">
              <span className="st-theme-bar-label">ACTIVE PALETTE</span>
              <div className="st-theme-bar-swatches">
                {activeTheme.preview.map((c, i) => (
                  <motion.span
                    key={`${activeTheme.id}-${i}`}
                    className="st-bar-dot"
                    style={{ background: c, boxShadow: `0 0 8px ${c}` }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 400, damping: 20 }}
                  />
                ))}
                <span className="st-theme-bar-name" style={{ color: activeTheme.dot1 }}>
                  {activeTheme.label}
                </span>
              </div>
            </div>
          </Section>

          {/* ════════════════════════════════════════
              ANIMATION SPEED
              ════════════════════════════════════════ */}
          <Section icon={IconZap} title="Animation Speed" accent="cyan" index={1}>
            <p className="st-section-hint">
              Controls the speed of transitions, route animations, and UI effects.
            </p>
            <OptionRow
              options={SPEEDS}
              value={settings.animationSpeed}
              onChange={v => update('animationSpeed', v)}
              accent="cyan"
            />
          </Section>

          {/* ════════════════════════════════════════
              SIMULATION MODE
              ════════════════════════════════════════ */}
          <Section icon={IconCpu} title="Simulation Mode" accent="amber" index={2}>
            <p className="st-section-hint">
              Controls how network routes are generated in the Network Monitor.
            </p>
            <OptionRow
              options={SIM_MODES}
              value={settings.simulationMode}
              onChange={v => update('simulationMode', v)}
              accent="amber"
            />
          </Section>

          {/* ════════════════════════════════════════
              DISPLAY TOGGLES
              ════════════════════════════════════════ */}
          <Section icon={IconMonitor} title="Display & Effects" accent="green" index={3}>
            <p className="st-section-hint">
              Fine-tune visual and audio effects.
            </p>
            <div className="st-toggles">
              <Toggle
                id="crt-toggle"
                label="CRT Effect"
                desc="Adds scanlines and phosphor glow to the interface"
                value={settings.crtEffect}
                onChange={v => update('crtEffect', v)}
                accent="green"
              />
              <Toggle
                id="sound-toggle"
                label="Sound Effects"
                desc="Plays subtle audio cues on events and interactions"
                value={settings.soundEffects}
                onChange={v => update('soundEffects', v)}
                accent="cyan"
              />
            </div>
          </Section>

          {/* ════════════════════════════════════════
              CURRENT CONFIG READOUT
              ════════════════════════════════════════ */}
          <motion.div
            className="st-readout"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.32 }}
          >
            <div className="st-readout-head">
              <span className="st-readout-icon"><IconSliders /></span>
              <span className="st-readout-title">CONFIG SNAPSHOT</span>
              <span className="st-readout-tag">localStorage</span>
            </div>
            <pre className="st-readout-code">
              <span className="st-code-key">theme            </span>
              <span className="st-code-val" style={{ color: activeTheme.dot1 }}>
                {settings.theme}
              </span>{'\n'}
              <span className="st-code-key">animation_speed  </span>
              <span className="st-code-val st-code-cyan">{settings.animationSpeed}</span>{'\n'}
              <span className="st-code-key">simulation_mode  </span>
              <span className="st-code-val st-code-amber">{settings.simulationMode}</span>{'\n'}
              <span className="st-code-key">crt_effect       </span>
              <span className={`st-code-val ${settings.crtEffect ? 'st-code-green' : 'st-code-dim'}`}>
                {settings.crtEffect ? 'enabled' : 'disabled'}
              </span>{'\n'}
              <span className="st-code-key">sound_effects    </span>
              <span className={`st-code-val ${settings.soundEffects ? 'st-code-green' : 'st-code-dim'}`}>
                {settings.soundEffects ? 'enabled' : 'disabled'}
              </span>
            </pre>
          </motion.div>

        </div>
      </main>
    </div>
  );
}

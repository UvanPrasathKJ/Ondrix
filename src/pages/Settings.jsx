import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import '../styles/Settings.css';

/* ═══════════════════════════════════════════════════════════
   ICONS
═══════════════════════════════════════════════════════════ */
const IconPalette = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);
const IconZap = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconCpu = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
    <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
    <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
  </svg>
);
const IconMonitor = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);
const IconTerminal = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
  </svg>
);
const IconReset = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
  </svg>
);
const IconSave = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
  </svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* ═══════════════════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════════════════ */
const STORAGE_KEY = 'anonchat_settings_v3';

const DEFAULTS = {
  theme:          'cyber-purple',
  animationSpeed: 'normal',
  simulationMode: 'auto',
  crtEffect:      false,
  soundEffects:   false,
};

const THEMES = [
  {
    id:      'cyber-purple',
    label:   'Cyber Purple',
    desc:    'Deep violet + cyan neon',
    primary: '#8b5cf6',
    secondary: '#22d3ee',
    tertiary:  '#a78bfa',
    swatches: ['rgba(139,92,246,0.85)', 'rgba(34,211,238,0.65)', 'rgba(168,85,247,0.75)'],
  },
  {
    id:      'midnight-blue',
    label:   'Midnight Blue',
    desc:    'Ocean deep + electric blue',
    primary: '#3b82f6',
    secondary: '#06b6d4',
    tertiary:  '#60a5fa',
    swatches: ['rgba(59,130,246,0.85)', 'rgba(6,182,212,0.65)', 'rgba(29,78,216,0.75)'],
  },
  {
    id:      'matrix-green',
    label:   'Matrix Green',
    desc:    'Terminal green + phosphor glow',
    primary: '#22c55e',
    secondary: '#4ade80',
    tertiary:  '#16a34a',
    swatches: ['rgba(34,197,94,0.85)', 'rgba(74,222,128,0.65)', 'rgba(21,128,61,0.75)'],
  },
];

const SPEEDS = [
  { id: 'slow',   label: 'Slow',   desc: '0.7×',  icon: '▷' },
  { id: 'normal', label: 'Normal', desc: '1.0×',  icon: '▶' },
  { id: 'fast',   label: 'Fast',   desc: '1.6×',  icon: '▶▶' },
];

const SIM_MODES = [
  { id: 'auto',   label: 'Auto',   desc: 'Routes generated automatically' },
  { id: 'manual', label: 'Manual', desc: 'Trigger routes on demand' },
];

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch { return { ...DEFAULTS }; }
}
function saveSettings(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

/* ═══════════════════════════════════════════════════════════
   SECTION CARD
═══════════════════════════════════════════════════════════ */
function Section({ icon: Icon, title, accent, children, index, tag }) {
  return (
    <motion.div
      className={`ss-card ss-card--${accent}`}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="ss-card__head">
        <span className={`ss-card__icon ss-icon--${accent}`}><Icon /></span>
        <span className="ss-card__title">{title}</span>
        {tag && <span className={`ss-card__tag ss-tag--${accent}`}>{tag}</span>}
      </div>
      <div className="ss-card__body">{children}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   THEME CARD
═══════════════════════════════════════════════════════════ */
function ThemeCard({ theme, selected, onSelect }) {
  return (
    <motion.button
      className={`ss-theme${selected ? ' ss-theme--active' : ''}`}
      onClick={() => onSelect(theme.id)}
      aria-label={`Select ${theme.label} theme`}
      aria-pressed={selected}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
      whileTap={{ scale: 0.97 }}
      style={selected ? {
        borderColor: theme.primary,
        boxShadow: `0 0 0 1px ${theme.primary}44, 0 0 24px ${theme.primary}1a`,
      } : {}}
    >
      {/* Swatch column */}
      <div className="ss-theme__swatches">
        {theme.swatches.map((c, i) => (
          <span key={i} className="ss-theme__swatch" style={{ background: c }} />
        ))}
      </div>

      {/* Info */}
      <div className="ss-theme__info">
        <span className="ss-theme__label" style={selected ? { color: theme.primary } : {}}>
          {theme.label}
        </span>
        <span className="ss-theme__desc">{theme.desc}</span>
      </div>

      {/* Check */}
      <AnimatePresence>
        {selected && (
          <motion.span
            className="ss-theme__check"
            style={{ background: theme.primary, boxShadow: `0 0 10px ${theme.primary}` }}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
          >
            <IconCheck />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Shimmer sweep */}
      <span
        className="ss-theme__shimmer"
        style={{ background: `linear-gradient(105deg,transparent 40%,${theme.primary}22 50%,transparent 60%)` }}
      />
    </motion.button>
  );
}

/* ═══════════════════════════════════════════════════════════
   OPTION PILLS  (speed / sim mode)
═══════════════════════════════════════════════════════════ */
function OptionPills({ options, value, onChange, accent }) {
  return (
    <div className="ss-pills" role="group">
      {options.map(opt => {
        const active = value === opt.id;
        return (
          <motion.button
            key={opt.id}
            className={`ss-pill ss-pill--${accent}${active ? ' ss-pill--active' : ''}`}
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            whileHover={{ y: -2, transition: { duration: 0.15 } }}
            whileTap={{ scale: 0.96 }}
          >
            {opt.icon && <span className="ss-pill__icon">{opt.icon}</span>}
            <span className="ss-pill__label">{opt.label}</span>
            <span className="ss-pill__desc">{opt.desc}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TOGGLE SWITCH
═══════════════════════════════════════════════════════════ */
function Toggle({ id, label, desc, value, onChange, accent }) {
  return (
    <div className="ss-toggle-row">
      <div className="ss-toggle-row__info">
        <label htmlFor={id} className="ss-toggle-row__label">{label}</label>
        <span className="ss-toggle-row__desc">{desc}</span>
      </div>
      <button
        id={id}
        className={`ss-toggle ss-toggle--${accent}${value ? ' ss-toggle--on' : ''}`}
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
      >
        <motion.span
          className="ss-toggle__knob"
          layout
          transition={{ type: 'spring', stiffness: 600, damping: 34 }}
        />
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [saved,    setSaved]    = useState(false);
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

  // Debounced auto-save
  useEffect(() => {
    if (!changed) return;
    const t = setTimeout(() => {
      saveSettings(settings);
      setChanged(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    }, 700);
    return () => clearTimeout(t);
  }, [settings, changed]);

  const activeTheme = THEMES.find(t => t.id === settings.theme) ?? THEMES[0];

  return (
    <div className="ss-page">
      <Sidebar />

      <main className="ss-main">

        {/* ── HEADER ───────────────────────────────── */}
        <motion.header
          className="ss-header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36 }}
        >
          <div className="ss-header__left">
            <h1 className="ss-header__title">
              <span className="ss-header__caret">›</span>
              Settings
            </h1>
            <span className="ss-header__sub">// system configuration</span>
          </div>

          <div className="ss-header__right">
            <AnimatePresence>
              {saved && (
                <motion.span
                  className="ss-saved"
                  initial={{ opacity: 0, scale: 0.82, x: 8 }}
                  animate={{ opacity: 1, scale: 1,    x: 0 }}
                  exit={{   opacity: 0, scale: 0.82, x: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  <IconCheck /> Saved
                </motion.span>
              )}
            </AnimatePresence>

            <button className="ss-btn ss-btn--ghost" onClick={handleReset} aria-label="Reset to defaults">
              <IconReset /> Reset
            </button>
            <button
              className={`ss-btn ss-btn--primary${changed ? ' ss-btn--lit' : ''}`}
              onClick={handleSave}
              aria-label="Save settings"
            >
              <IconSave /> Save
            </button>
          </div>
        </motion.header>

        {/* ── CONTENT ──────────────────────────────── */}
        <div className="ss-content">

          {/* ─── 1. THEME ────────────────────────── */}
          <Section icon={IconPalette} title="Theme" accent="purple" tag="PALETTE" index={0}>
            <p className="ss-hint">Choose a colour palette — changes apply immediately.</p>
            <div className="ss-theme-grid">
              {THEMES.map(t => (
                <ThemeCard
                  key={t.id}
                  theme={t}
                  selected={settings.theme === t.id}
                  onSelect={v => update('theme', v)}
                />
              ))}
            </div>

            {/* Active palette readout bar */}
            <div className="ss-palette-bar">
              <span className="ss-palette-bar__label">ACTIVE</span>
              <div className="ss-palette-bar__dots">
                {activeTheme.swatches.map((c, i) => (
                  <motion.span
                    key={`${activeTheme.id}-${i}`}
                    className="ss-palette-bar__dot"
                    style={{ background: c, boxShadow: `0 0 8px ${c}` }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 500, damping: 22 }}
                  />
                ))}
              </div>
              <span className="ss-palette-bar__name" style={{ color: activeTheme.primary }}>
                {activeTheme.label}
              </span>
            </div>
          </Section>

          {/* ─── 2. ANIMATION SPEED ──────────────── */}
          <Section icon={IconZap} title="Animation Speed" accent="cyan" tag="MOTION" index={1}>
            <p className="ss-hint">Controls the speed of all transitions and route animations.</p>
            <OptionPills
              options={SPEEDS}
              value={settings.animationSpeed}
              onChange={v => update('animationSpeed', v)}
              accent="cyan"
            />
          </Section>

          {/* ─── 3. SIMULATION MODE ──────────────── */}
          <Section icon={IconCpu} title="Simulation Mode" accent="amber" tag="ROUTING" index={2}>
            <p className="ss-hint">Controls how routes are generated in the Network Monitor.</p>
            <OptionPills
              options={SIM_MODES}
              value={settings.simulationMode}
              onChange={v => update('simulationMode', v)}
              accent="amber"
            />
          </Section>

          {/* ─── 4. DISPLAY & EFFECTS ────────────── */}
          <Section icon={IconMonitor} title="Display & Effects" accent="green" tag="FX" index={3}>
            <p className="ss-hint">Fine-tune visual and audio effects.</p>
            <div className="ss-toggles">
              <Toggle
                id="toggle-crt"
                label="CRT Effect"
                desc="Scanlines and phosphor glow overlay on the interface"
                value={settings.crtEffect}
                onChange={v => update('crtEffect', v)}
                accent="green"
              />
              <Toggle
                id="toggle-sound"
                label="Sound Effects"
                desc="Subtle audio cues on events, clicks, and route changes"
                value={settings.soundEffects}
                onChange={v => update('soundEffects', v)}
                accent="cyan"
              />
            </div>
          </Section>

          {/* ─── 5. CONFIG SNAPSHOT ──────────────── */}
          <motion.div
            className="ss-snapshot"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.32 }}
          >
            <div className="ss-snapshot__head">
              <span className="ss-snapshot__icon"><IconTerminal /></span>
              <span className="ss-snapshot__title">CONFIG SNAPSHOT</span>
              <span className="ss-snapshot__tag">localStorage</span>
            </div>
            <pre className="ss-snapshot__body">
              {[
                ['theme',            settings.theme,            activeTheme.primary],
                ['animation_speed',  settings.animationSpeed,   'var(--cyan)'],
                ['simulation_mode',  settings.simulationMode,   'var(--amber)'],
                ['crt_effect',       settings.crtEffect ? 'enabled' : 'disabled',  settings.crtEffect   ? 'var(--green-bright)' : null],
                ['sound_effects',    settings.soundEffects ? 'enabled' : 'disabled', settings.soundEffects ? 'var(--green-bright)' : null],
              ].map(([k, v, col]) => (
                <span key={k}>
                  <span className="ss-snap-key">{(k + ' ').padEnd(20, '·')} </span>
                  <span className="ss-snap-val" style={{ color: col || 'rgba(255,255,255,0.25)' }}>{v}</span>{'\n'}
                </span>
              ))}
            </pre>
          </motion.div>

        </div>{/* /ss-content */}
      </main>
    </div>
  );
}

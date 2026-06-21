import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import '../styles/Settings.css';

/* ═══════════════════════════════════════════════════════════
   ICONS
═══════════════════════════════════════════════════════════ */
const IconPalette   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
const IconZap       = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const IconCpu       = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>;
const IconMonitor   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>;
const IconTerminal  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>;
const IconReset     = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/></svg>;
const IconSave      = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;
const IconCheck     = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconUser      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconShield    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="15" r=".5" fill="currentColor"/></svg>;
const IconRoute     = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 3 21 7 17 11"/><path d="M3 11V7a4 4 0 0 1 4-4h14"/><polyline points="7 21 3 17 7 13"/><path d="M21 13v4a4 4 0 0 1-4 4H3"/></svg>;
const IconBell      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IconDatabase  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>;
const IconInfo      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>;
const IconX         = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconKey       = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>;
const IconTrash     = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
const IconGithub    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
const IconExport    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconLock      = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;

/* ═══════════════════════════════════════════════════════════
   CONSTANTS & DEFAULTS
═══════════════════════════════════════════════════════════ */
const STORAGE_KEY = 'anonchat_settings_v3';

const DEFAULTS = {
  /* existing */
  theme:            'cyber-purple',
  animationSpeed:   'normal',
  simulationMode:   'auto',
  crtEffect:        false,
  soundEffects:     false,
  /* account */
  username:         'operator_01',
  email:            'operator@anonnet.io',
  /* security */
  encryptionStrength: 'aes256',
  sessionTimeout:   '30min',
  /* network prefs */
  hopCount:         6,
  relayRegion:      'auto',
  /* notifications */
  notifMessages:    true,
  notifRoute:       false,
  notifNodeOffline: true,
};

const THEMES = [
  { id:'cyber-purple', label:'Cyber Purple',  desc:'Deep violet + cyan neon',      primary:'#8b5cf6', secondary:'#22d3ee', tertiary:'#a78bfa', swatches:['rgba(139,92,246,0.85)','rgba(34,211,238,0.65)','rgba(168,85,247,0.75)'] },
  { id:'midnight-blue',label:'Midnight Blue', desc:'Ocean deep + electric blue',   primary:'#3b82f6', secondary:'#06b6d4', tertiary:'#60a5fa', swatches:['rgba(59,130,246,0.85)','rgba(6,182,212,0.65)','rgba(29,78,216,0.75)']  },
  { id:'matrix-green', label:'Matrix Green',  desc:'Terminal green + phosphor glow',primary:'#22c55e',secondary:'#4ade80', tertiary:'#16a34a', swatches:['rgba(34,197,94,0.85)','rgba(74,222,128,0.65)','rgba(21,128,61,0.75)']  },
];
const SPEEDS    = [ {id:'slow',label:'Slow',desc:'0.7×',icon:'▷'}, {id:'normal',label:'Normal',desc:'1.0×',icon:'▶'}, {id:'fast',label:'Fast',desc:'1.6×',icon:'▶▶'} ];
const SIM_MODES = [ {id:'auto',label:'Auto',desc:'Routes generated automatically'}, {id:'manual',label:'Manual',desc:'Trigger routes on demand'} ];
const ENC_OPTS  = [ {id:'aes256',label:'AES-256',desc:'Symmetric'}, {id:'rsa2048',label:'RSA-2048',desc:'Asymmetric'} ];
const TIMEOUT_OPTS = ['15min','30min','1hr','Never'];
const REGION_OPTS  = ['auto','Asia','Europe','Americas'];

function loadSettings() {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? {...DEFAULTS,...JSON.parse(r)} : {...DEFAULTS}; }
  catch { return {...DEFAULTS}; }
}
function saveSettings(s) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {} }

/* ═══════════════════════════════════════════════════════════
   SHARED PRIMITIVES
═══════════════════════════════════════════════════════════ */

/* Section card */
function Section({ icon: Icon, title, accent, tag, children, index }) {
  return (
    <motion.div className={`ss-card ss-card--${accent}`}
      initial={{ opacity:0, y:22 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.4, delay:index*0.055, ease:[0.16,1,0.3,1] }}>
      <div className="ss-card__head">
        <span className={`ss-card__icon ss-icon--${accent}`}><Icon /></span>
        <span className="ss-card__title">{title}</span>
        {tag && <span className={`ss-card__tag ss-tag--${accent}`}>{tag}</span>}
      </div>
      <div className="ss-card__body">{children}</div>
    </motion.div>
  );
}

/* Theme card */
function ThemeCard({ theme, selected, onSelect }) {
  return (
    <motion.button className={`ss-theme${selected?' ss-theme--active':''}`}
      onClick={() => onSelect(theme.id)} aria-label={`Select ${theme.label}`} aria-pressed={selected}
      whileHover={{ y:-3, transition:{duration:0.18} }} whileTap={{ scale:0.97 }}
      style={selected ? {borderColor:theme.primary, boxShadow:`0 0 0 1px ${theme.primary}44,0 0 24px ${theme.primary}1a`} : {}}>
      <div className="ss-theme__swatches">{theme.swatches.map((c,i) => <span key={i} className="ss-theme__swatch" style={{background:c}}/>)}</div>
      <div className="ss-theme__info">
        <span className="ss-theme__label" style={selected?{color:theme.primary}:{}}>{theme.label}</span>
        <span className="ss-theme__desc">{theme.desc}</span>
      </div>
      <AnimatePresence>{selected && <motion.span className="ss-theme__check" style={{background:theme.primary,boxShadow:`0 0 10px ${theme.primary}`}} initial={{scale:0,rotate:-20}} animate={{scale:1,rotate:0}} exit={{scale:0}} transition={{type:'spring',stiffness:500,damping:22}}><IconCheck /></motion.span>}</AnimatePresence>
      <span className="ss-theme__shimmer" style={{background:`linear-gradient(105deg,transparent 40%,${theme.primary}22 50%,transparent 60%)`}}/>
    </motion.button>
  );
}

/* Option pills */
function OptionPills({ options, value, onChange, accent }) {
  return (
    <div className="ss-pills" role="group">
      {options.map(opt => {
        const active = value === opt.id;
        return (
          <motion.button key={opt.id} className={`ss-pill ss-pill--${accent}${active?' ss-pill--active':''}`}
            onClick={() => onChange(opt.id)} aria-pressed={active}
            whileHover={{ y:-2, transition:{duration:0.15} }} whileTap={{ scale:0.96 }}>
            {opt.icon && <span className="ss-pill__icon">{opt.icon}</span>}
            <span className="ss-pill__label">{opt.label}</span>
            <span className="ss-pill__desc">{opt.desc}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* Toggle */
function Toggle({ id, label, desc, value, onChange, accent }) {
  return (
    <div className="ss-toggle-row">
      <div className="ss-toggle-row__info">
        <label htmlFor={id} className="ss-toggle-row__label">{label}</label>
        {desc && <span className="ss-toggle-row__desc">{desc}</span>}
      </div>
      <button id={id} className={`ss-toggle ss-toggle--${accent}${value?' ss-toggle--on':''}`}
        role="switch" aria-checked={value} aria-label={label} onClick={() => onChange(!value)}>
        <motion.span className="ss-toggle__knob" layout transition={{type:'spring',stiffness:600,damping:34}}/>
      </button>
    </div>
  );
}

/* Inline text field */
function Field({ label, value, onChange, type='text', placeholder='' }) {
  return (
    <div className="ss-field">
      <label className="ss-field__label">{label}</label>
      <input className="ss-field__input" type={type} value={value}
        onChange={e => onChange(e.target.value)} placeholder={placeholder} autoComplete="off" spellCheck={false}/>
    </div>
  );
}

/* Select dropdown */
function Select({ label, value, onChange, options, desc }) {
  return (
    <div className="ss-field">
      <label className="ss-field__label">{label}</label>
      {desc && <span className="ss-field__desc">{desc}</span>}
      <div className="ss-select-wrap">
        <select className="ss-select" value={value} onChange={e => onChange(e.target.value)}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <span className="ss-select-arrow">▾</span>
      </div>
    </div>
  );
}

/* Hop-count slider */
function HopSlider({ value, onChange }) {
  const pct = ((value - 3) / (10 - 3)) * 100;
  return (
    <div className="ss-hop-wrap">
      <div className="ss-hop-top">
        <span className="ss-field__label">Hop Count</span>
        <span className="ss-hop-badge">{value} <span className="ss-hop-sub">relay nodes</span></span>
      </div>
      <div className="ss-slider-track-wrap">
        <div className="ss-slider-fill" style={{ width:`${pct}%` }}/>
        <input type="range" min={3} max={10} step={1} value={value}
          className="ss-slider" onChange={e => onChange(Number(e.target.value))}
          aria-label="Hop count" aria-valuetext={`${value} relay nodes`}/>
      </div>
      <div className="ss-slider-ticks"><span>3</span><span>6</span><span>10</span></div>
    </div>
  );
}

/* Password change modal */
function PasswordModal({ onClose }) {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [done, setDone] = useState(false);
  const submit = () => { if (pw.length >= 6 && pw === pw2) { setDone(true); setTimeout(onClose, 1200); } };
  return (
    <motion.div className="ss-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      transition={{duration:0.16}} onClick={onClose}>
      <motion.div className="ss-modal" initial={{scale:0.88,opacity:0,y:16}} animate={{scale:1,opacity:1,y:0}}
        exit={{scale:0.88,opacity:0,y:8}} transition={{type:'spring',stiffness:420,damping:28}}
        onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Change password">
        <div className="ss-modal__head">
          <span className="ss-modal__icon"><IconLock /></span>
          <span className="ss-modal__title">Change Password</span>
          <button className="ss-modal__close" onClick={onClose} aria-label="Close"><IconX /></button>
        </div>
        {done ? (
          <div className="ss-modal__done"><IconCheck /> Password updated</div>
        ) : (
          <div className="ss-modal__body">
            <input className="ss-field__input" type="password" placeholder="New password (min 6 chars)"
              value={pw} onChange={e=>setPw(e.target.value)} autoComplete="new-password"/>
            <input className="ss-field__input" type="password" placeholder="Confirm new password"
              value={pw2} onChange={e=>setPw2(e.target.value)} autoComplete="new-password"/>
            {pw.length > 0 && pw2.length > 0 && pw !== pw2 && (
              <span className="ss-modal__err">Passwords do not match</span>
            )}
            <button className="ss-action-btn ss-action-btn--purple" onClick={submit}
              disabled={pw.length < 6 || pw !== pw2}>
              <IconCheck /> Update Password
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [saved,    setSaved]    = useState(false);
  const [changed,  setChanged]  = useState(false);
  const [pwModal,  setPwModal]  = useState(false);

  const update = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setChanged(true); setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    saveSettings(settings); setChanged(false); setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }, [settings]);

  const handleReset = useCallback(() => {
    setSettings({...DEFAULTS}); saveSettings({...DEFAULTS});
    setChanged(false); setSaved(false);
  }, []);

  useEffect(() => {
    if (!changed) return;
    const t = setTimeout(() => {
      saveSettings(settings); setChanged(false); setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    }, 700);
    return () => clearTimeout(t);
  }, [settings, changed]);

  const activeTheme = THEMES.find(t => t.id === settings.theme) ?? THEMES[0];

  return (
    <div className="ss-page">
      <Sidebar />
      <main className="ss-main">

        {/* HEADER */}
        <motion.header className="ss-header"
          initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} transition={{duration:0.36}}>
          <div className="ss-header__left">
            <h1 className="ss-header__title"><span className="ss-header__caret">›</span> Settings</h1>
            <span className="ss-header__sub">// system configuration</span>
          </div>
          <div className="ss-header__right">
            <AnimatePresence>
              {saved && (
                <motion.span className="ss-saved"
                  initial={{opacity:0,scale:0.82,x:8}} animate={{opacity:1,scale:1,x:0}}
                  exit={{opacity:0,scale:0.82,x:8}} transition={{duration:0.2}}>
                  <IconCheck /> Saved
                </motion.span>
              )}
            </AnimatePresence>
            <button className="ss-btn ss-btn--ghost" onClick={handleReset} aria-label="Reset to defaults"><IconReset /> Reset</button>
            <button className={`ss-btn ss-btn--primary${changed?' ss-btn--lit':''}`} onClick={handleSave} aria-label="Save settings"><IconSave /> Save</button>
          </div>
        </motion.header>

        <div className="ss-content">

          {/* 1 ── THEME */}
          <Section icon={IconPalette} title="Theme" accent="purple" tag="PALETTE" index={0}>
            <p className="ss-hint">Choose a colour palette — changes apply immediately.</p>
            <div className="ss-theme-grid">
              {THEMES.map(t => <ThemeCard key={t.id} theme={t} selected={settings.theme===t.id} onSelect={v=>update('theme',v)}/>)}
            </div>
            <div className="ss-palette-bar">
              <span className="ss-palette-bar__label">ACTIVE</span>
              <div className="ss-palette-bar__dots">
                {activeTheme.swatches.map((c,i) => (
                  <motion.span key={`${activeTheme.id}-${i}`} className="ss-palette-bar__dot"
                    style={{background:c,boxShadow:`0 0 8px ${c}`}}
                    initial={{scale:0}} animate={{scale:1}}
                    transition={{delay:i*0.05,type:'spring',stiffness:500,damping:22}}/>
                ))}
              </div>
              <span className="ss-palette-bar__name" style={{color:activeTheme.primary}}>{activeTheme.label}</span>
            </div>
          </Section>

          {/* 2 ── ANIMATION SPEED */}
          <Section icon={IconZap} title="Animation Speed" accent="cyan" tag="MOTION" index={1}>
            <p className="ss-hint">Controls the speed of all transitions and route animations.</p>
            <OptionPills options={SPEEDS} value={settings.animationSpeed} onChange={v=>update('animationSpeed',v)} accent="cyan"/>
          </Section>

          {/* 3 ── SIMULATION MODE */}
          <Section icon={IconCpu} title="Simulation Mode" accent="amber" tag="ROUTING" index={2}>
            <p className="ss-hint">Controls how routes are generated in the Network Monitor.</p>
            <OptionPills options={SIM_MODES} value={settings.simulationMode} onChange={v=>update('simulationMode',v)} accent="amber"/>
          </Section>

          {/* 4 ── DISPLAY & EFFECTS */}
          <Section icon={IconMonitor} title="Display &amp; Effects" accent="green" tag="FX" index={3}>
            <p className="ss-hint">Fine-tune visual and audio effects.</p>
            <div className="ss-toggles">
              <Toggle id="toggle-crt"   label="CRT Effect"    desc="Scanlines and phosphor glow overlay on the interface" value={settings.crtEffect}    onChange={v=>update('crtEffect',v)}    accent="green"/>
              <Toggle id="toggle-sound" label="Sound Effects" desc="Subtle audio cues on events, clicks, and route changes" value={settings.soundEffects} onChange={v=>update('soundEffects',v)} accent="cyan"/>
            </div>
          </Section>

          {/* 5 ── ACCOUNT */}
          <Section icon={IconUser} title="Account" accent="purple" tag="PROFILE" index={4}>
            <p className="ss-hint">Manage your identity and credentials for this session.</p>
            <Field label="Username" value={settings.username} onChange={v=>update('username',v)} placeholder="operator_01"/>
            <Field label="Email" value={settings.email} onChange={v=>update('email',v)} type="email" placeholder="you@anonnet.io"/>
            <div className="ss-action-row">
              <button className="ss-action-btn ss-action-btn--purple" onClick={() => setPwModal(true)}>
                <IconLock /> Change Password
              </button>
            </div>
          </Section>

          {/* 6 ── SECURITY */}
          <Section icon={IconShield} title="Security" accent="cyan" tag="ENCRYPTION" index={5}>
            <p className="ss-hint">Configure encryption, session management, and key rotation.</p>
            <div className="ss-field">
              <label className="ss-field__label">Encryption Strength</label>
            </div>
            <OptionPills options={ENC_OPTS} value={settings.encryptionStrength} onChange={v=>update('encryptionStrength',v)} accent="cyan"/>
            <Select label="Session Timeout" value={settings.sessionTimeout} onChange={v=>update('sessionTimeout',v)} options={TIMEOUT_OPTS} desc="Auto-disconnect after idle period"/>
            <div className="ss-action-row ss-action-row--col">
              <button className="ss-action-btn ss-action-btn--amber">
                <IconKey /> Regenerate Keys
              </button>
              <span className="ss-action-warn">⚠ This will invalidate your current session</span>
            </div>
            <button className="ss-action-btn ss-action-btn--red">
              <IconTrash /> Clear Chat History
            </button>
          </Section>

          {/* 7 ── NETWORK PREFERENCES */}
          <Section icon={IconRoute} title="Network Preferences" accent="amber" tag="ROUTING" index={6}>
            <p className="ss-hint">Tune routing behaviour and regional relay selection.</p>
            <HopSlider value={settings.hopCount} onChange={v=>update('hopCount',v)}/>
            <Select label="Relay Region" value={settings.relayRegion} onChange={v=>update('relayRegion',v)} options={REGION_OPTS} desc="Geographic region for relay node selection"/>
          </Section>

          {/* 8 ── NOTIFICATIONS */}
          <Section icon={IconBell} title="Notifications" accent="green" tag="ALERTS" index={7}>
            <p className="ss-hint">Choose which system events trigger alerts.</p>
            <div className="ss-toggles">
              <Toggle id="notif-msg"  label="New Message Alerts"   desc="Alert when new encrypted messages arrive"           value={settings.notifMessages}    onChange={v=>update('notifMessages',v)}    accent="green"/>
              <Toggle id="notif-rt"   label="Route Change Alerts"  desc="Alert when the active routing path is recalculated"  value={settings.notifRoute}       onChange={v=>update('notifRoute',v)}       accent="cyan"/>
              <Toggle id="notif-node" label="Node Offline Alerts"  desc="Alert when a relay node drops from the network"      value={settings.notifNodeOffline} onChange={v=>update('notifNodeOffline',v)} accent="amber"/>
            </div>
          </Section>

          {/* 9 ── DATA & PRIVACY */}
          <Section icon={IconDatabase} title="Data &amp; Privacy" accent="red" tag="DATA" index={8}>
            <p className="ss-hint">Manage locally stored data and account deletion.</p>
            <div className="ss-btn-group">
              <button className="ss-action-btn ss-action-btn--ghost"><IconExport /> Export Chat Logs</button>
              <button className="ss-action-btn ss-action-btn--orange"><IconTrash /> Clear Local Data</button>
              <button className="ss-action-btn ss-action-btn--red"><IconX /> Delete Account</button>
            </div>
          </Section>

          {/* 10 ── ABOUT */}
          <Section icon={IconInfo} title="About" accent="cyan" tag="INFO" index={9}>
            <div className="ss-about-grid">
              <div className="ss-about-row">
                <span className="ss-about-key">Version</span>
                <span className="ss-about-val ss-about-val--cyan">v2.0</span>
              </div>
              <div className="ss-about-row">
                <span className="ss-about-key">Build</span>
                <span className="ss-about-val">2026-06-21</span>
              </div>
              <div className="ss-about-row">
                <span className="ss-about-key">Last Updated</span>
                <span className="ss-about-val">June 2026</span>
              </div>
              <div className="ss-about-row">
                <span className="ss-about-key">License</span>
                <span className="ss-about-val">MIT</span>
              </div>
            </div>
            <a className="ss-action-btn ss-action-btn--ghost ss-github-btn"
              href="https://github.com" target="_blank" rel="noopener noreferrer">
              <IconGithub /> View on GitHub
            </a>
          </Section>

          {/* CONFIG SNAPSHOT */}
          <motion.div className="ss-snapshot"
            initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:0.4,delay:0.32}}>
            <div className="ss-snapshot__head">
              <span className="ss-snapshot__icon"><IconTerminal /></span>
              <span className="ss-snapshot__title">CONFIG SNAPSHOT</span>
              <span className="ss-snapshot__tag">localStorage</span>
            </div>
            <pre className="ss-snapshot__body">
              {[
                ['theme',               settings.theme,                                        activeTheme.primary],
                ['animation_speed',     settings.animationSpeed,                               'var(--cyan)'],
                ['simulation_mode',     settings.simulationMode,                               'var(--amber)'],
                ['crt_effect',          settings.crtEffect    ? 'enabled':'disabled',          settings.crtEffect    ? 'var(--green-bright)':null],
                ['sound_effects',       settings.soundEffects ? 'enabled':'disabled',          settings.soundEffects ? 'var(--green-bright)':null],
                ['username',            settings.username,                                     'var(--purple-bright)'],
                ['encryption_strength', settings.encryptionStrength,                           'var(--cyan)'],
                ['session_timeout',     settings.sessionTimeout,                               'var(--amber)'],
                ['hop_count',           String(settings.hopCount),                             'var(--cyan)'],
                ['relay_region',        settings.relayRegion,                                  'var(--amber)'],
                ['notif_messages',      settings.notifMessages    ? 'enabled':'disabled',      settings.notifMessages    ? 'var(--green-bright)':null],
                ['notif_route',         settings.notifRoute       ? 'enabled':'disabled',      settings.notifRoute       ? 'var(--green-bright)':null],
                ['notif_node_offline',  settings.notifNodeOffline ? 'enabled':'disabled',      settings.notifNodeOffline ? 'var(--green-bright)':null],
              ].map(([k, v, col]) => (
                <span key={k}>
                  <span className="ss-snap-key">{(k + ' ').padEnd(22,'·')} </span>
                  <span className="ss-snap-val" style={{color: col || 'rgba(255,255,255,0.22)'}}>{v}</span>{'\n'}
                </span>
              ))}
            </pre>
          </motion.div>

        </div>{/* /ss-content */}
      </main>

      {/* Password modal */}
      <AnimatePresence>
        {pwModal && <PasswordModal onClose={() => setPwModal(false)} />}
      </AnimatePresence>
    </div>
  );
}

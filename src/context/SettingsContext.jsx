/**
 * SettingsContext  —  single source of truth for all app settings.
 *
 * Responsibilities:
 *  1. Load / persist settings in localStorage.
 *  2. Apply CSS custom properties to :root immediately on every change.
 *  3. Expose { settings, updateSetting, resetSettings } to every page.
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

/* ─────────────────────────────────────────────────────────
   STORAGE
───────────────────────────────────────────────────────── */
const STORAGE_KEY = 'anonchat_settings_v3';

export const DEFAULTS = {
  /* ── appearance ── */
  theme:              'cyber-purple',   // 'cyber-purple' | 'midnight-blue' | 'matrix-green'
  animationSpeed:     'normal',          // 'slow' | 'normal' | 'fast'
  crtEffect:          false,
  soundEffects:       false,
  /* ── simulation ── */
  simulationMode:     'auto',            // 'auto' | 'manual'
  hopCount:           6,                 // 3-10
  relayRegion:        'auto',
  /* ── account (display only — no backend) ── */
  username:           'operator_01',
  email:              'operator@anonnet.io',
  /* ── security (display only) ── */
  encryptionStrength: 'aes256',
  sessionTimeout:     '30min',
  /* ── notifications ── */
  notifMessages:      true,
  notifRoute:         false,
  notifNodeOffline:   true,
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch { return { ...DEFAULTS }; }
}

function persist(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

/* ─────────────────────────────────────────────────────────
   THEME PALETTES  →  CSS custom properties
───────────────────────────────────────────────────────── */
const THEME_VARS = {
  'cyber-purple': {
    '--accent-primary':   '#8b5cf6',
    '--accent-secondary': '#22d3ee',
    '--accent-tertiary':  '#a78bfa',
    '--accent-glow':      'rgba(139,92,246,0.35)',
    '--accent-dim':       'rgba(139,92,246,0.15)',
    '--border-accent':    'rgba(139,92,246,0.25)',
  },
  'midnight-blue': {
    '--accent-primary':   '#3b82f6',
    '--accent-secondary': '#06b6d4',
    '--accent-tertiary':  '#60a5fa',
    '--accent-glow':      'rgba(59,130,246,0.35)',
    '--accent-dim':       'rgba(59,130,246,0.15)',
    '--border-accent':    'rgba(59,130,246,0.25)',
  },
  'matrix-green': {
    '--accent-primary':   '#22c55e',
    '--accent-secondary': '#4ade80',
    '--accent-tertiary':  '#16a34a',
    '--accent-glow':      'rgba(34,197,94,0.35)',
    '--accent-dim':       'rgba(34,197,94,0.15)',
    '--border-accent':    'rgba(34,197,94,0.25)',
  },
};

/* ─────────────────────────────────────────────────────────
   SPEED  →  CSS --transition-speed
───────────────────────────────────────────────────────── */
const SPEED_MS = { slow: '600ms', normal: '300ms', fast: '120ms' };

/* ─────────────────────────────────────────────────────────
   APPLY ALL CSS VARS FROM CURRENT SETTINGS
───────────────────────────────────────────────────────── */
function applyCSS(settings) {
  const root = document.documentElement;

  // Theme palette
  const vars = THEME_VARS[settings.theme] ?? THEME_VARS['cyber-purple'];
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));

  // Animation speed
  root.style.setProperty('--transition-speed', SPEED_MS[settings.animationSpeed] ?? '300ms');

  // CRT scanline overlay
  if (settings.crtEffect) {
    root.classList.add('crt-on');
  } else {
    root.classList.remove('crt-on');
  }
}

/* ─────────────────────────────────────────────────────────
   CONTEXT
───────────────────────────────────────────────────────── */
export const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const s = load();
    // Apply immediately so first render already has the right theme
    applyCSS(s);
    return s;
  });

  // Re-apply every time settings change
  useEffect(() => {
    applyCSS(settings);
    persist(settings);
  }, [settings]);

  const updateSetting = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings({ ...DEFAULTS });
    persist({ ...DEFAULTS });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

/** Convenience hook */
export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}

/**
 * Notification trigger helper.
 * Call this from anywhere in the app. It reads the current settings from
 * localStorage directly (avoids needing the context in every module) and
 * console.logs the event if the matching toggle is enabled.
 */
export function fireNotification(type, detail = '') {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const s   = raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
    const map = {
      message:     { flag: 'notifMessages',    label: '[NOTIF] new message alert'   },
      route:       { flag: 'notifRoute',       label: '[NOTIF] route change alert'  },
      nodeOffline: { flag: 'notifNodeOffline', label: '[NOTIF] node offline alert'  },
    };
    const entry = map[type];
    if (entry && s[entry.flag]) {
      console.log(`${entry.label}${detail ? ` — ${detail}` : ''}`);
    }
  } catch {}
}

/**
 * ToastContext — global cyber-themed toast notification system.
 *
 * Usage:
 *   const { addToast } = useToast();
 *   addToast({ type: 'success', title: 'Route Generated', message: 'RT-3AB4C2 is active' });
 *
 * Types: 'success' | 'warning' | 'error' | 'info'
 * Each toast auto-dismisses after `duration` ms (default 4000).
 * Duplicate detection: same type+title within 2s is suppressed.
 */
import {
  createContext, useContext, useState, useCallback, useRef, useEffect,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import '../styles/Toast.css';

/* ── Icons ──────────────────────────────────────────────── */
const IconSuccess = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconWarning = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const IconError = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
  </svg>
);
const IconInfo = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);
const IconClose = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const ICONS = {
  success: IconSuccess,
  warning: IconWarning,
  error:   IconError,
  info:    IconInfo,
};

/* ── Context ───────────────────────────────────────────── */
const ToastContext = createContext(null);

let _toastIdCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts]    = useState([]);
  // Track recently shown toasts for dedup: key → timestamp
  const recentRef = useRef({});

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(({
    type     = 'info',
    title    = '',
    message  = '',
    duration = 4000,
  }) => {
    // Dedup: suppress same type+title within 2 seconds
    const dedupKey = `${type}:${title}`;
    const now      = Date.now();
    if (recentRef.current[dedupKey] && now - recentRef.current[dedupKey] < 2000) return;
    recentRef.current[dedupKey] = now;

    const id = ++_toastIdCounter;
    setToasts((prev) => {
      // Cap to 5 stacked toasts — remove oldest if exceeded
      const capped = prev.length >= 5 ? prev.slice(1) : prev;
      return [...capped, { id, type, title, message, duration }];
    });

    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
  }, [removeToast]);

  // Listen for fireNotification() events dispatched via the DOM
  useEffect(() => {
    function handleGlobal(e) {
      const { toastType, title, message } = e.detail ?? {};
      addToast({ type: toastType ?? 'info', title, message });
    }
    window.addEventListener('anonchat:toast', handleGlobal);
    return () => window.removeEventListener('anonchat:toast', handleGlobal);
  }, [addToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

/* ── Single Toast Item ──────────────────────────────────── */
function ToastItem({ toast, onRemove }) {
  const { id, type, title, message } = toast;
  const IconComp = ICONS[type] ?? IconInfo;

  return (
    <motion.div
      className={`toast toast--${type}`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      layout
      initial={{ opacity: 0, x: 60, scale: 0.92 }}
      animate={{ opacity: 1, x: 0,  scale: 1    }}
      exit={{    opacity: 0, x: 60, scale: 0.90, transition: { duration: 0.22 } }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      {/* Neon left accent bar */}
      <span className="toast__bar" aria-hidden="true" />

      {/* Icon badge */}
      <span className="toast__icon" aria-hidden="true">
        <IconComp />
      </span>

      {/* Text content */}
      <div className="toast__body">
        {title   && <div className="toast__title">{title}</div>}
        {message && <div className="toast__msg">{message}</div>}
      </div>

      {/* Dismiss button */}
      <button
        className="toast__close"
        onClick={() => onRemove(id)}
        aria-label="Dismiss notification"
      >
        <IconClose />
      </button>

      {/* Auto-dismiss progress bar */}
      {toast.duration > 0 && (
        <motion.span
          className="toast__progress"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: toast.duration / 1000, ease: 'linear' }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}

/* ── Toast Container ────────────────────────────────────── */
function ToastContainer({ toasts, onRemove }) {
  return (
    <div
      className="toast-container"
      aria-label="Notifications"
      role="region"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { authAPI } from '../services/api';
import '../styles/Login.css';

/* ── Icons ─────────────────────────────────────────────── */
const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <rect x="9" y="10" width="6" height="5" rx="1" strokeWidth="1.5"/>
    <line x1="12" y1="10" x2="12" y2="8.5" strokeWidth="1.5"/>
    <path d="M10.5 8.5a1.5 1.5 0 0 1 3 0" strokeWidth="1.5"/>
  </svg>
);
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEyeOff = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);
const IconAlertCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);
const IconSpinner = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0 }}>
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
  </svg>
);
const IconUnlock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
  </svg>
);

/* ── Validation ─────────────────────────────────────────── */
function validate(fields) {
  const errors = {};
  if (!fields.username.trim()) errors.username = 'Identifier required';
  if (!fields.password)        errors.password = 'Auth key required';
  return errors;
}

/* ── Animation variants ─────────────────────────────────── */
const cardVariants = {
  hidden:  { opacity: 0, y: 28, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.46, ease: [0.16, 1, 0.3, 1] } },
};
const fieldVariants = {
  hidden:  { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: 0.22 + i * 0.08, duration: 0.3, ease: 'easeOut' },
  }),
};
const errorVariants = {
  hidden:  { opacity: 0, y: -4, height: 0 },
  visible: { opacity: 1, y: 0,  height: 'auto',
    transition: { duration: 0.18 } },
  exit:    { opacity: 0, y: -4, height: 0,
    transition: { duration: 0.14 } },
};

/* ── Component ──────────────────────────────────────────── */
function Login() {
  const navigate = useNavigate();
  const [fields,     setFields]     = useState({ username: '', password: '' });
  const [errors,     setErrors]     = useState({});
  const [submitted,  setSubmitted]  = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [apiError,   setApiError]   = useState('');
  const [showPass,   setShowPass]   = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);
    if (apiError) setApiError('');
    if (submitted) setErrors(validate(updated));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    setApiError('');
    try {
      await authAPI.login(fields.username, fields.password);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.message ?? 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-orb login-orb-1" />
      <div className="login-orb login-orb-2" />
      <div className="login-orb login-orb-3" />
      <div className="login-scanline" />

      <motion.div
        className="login-card"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Encrypted badge */}
        <motion.div
          className="login-enc-badge"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.36 }}
        >
          <span className="enc-dot" />
          Simulated Encrypted Connection
        </motion.div>

        {/* Icon */}
        <motion.div
          className="login-icon-wrap"
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.42, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="login-icon">
            <IconShield />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="login-heading"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.3 }}
        >
          Welcome Back<span className="cursor" />
        </motion.h2>
        <motion.p
          className="login-subheading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.30, duration: 0.3 }}
        >
          Anonymous Network Access
        </motion.p>

        {/* Form */}
        <form noValidate onSubmit={handleSubmit} aria-label="Login form">
          <div className="login-field">

            {/* Username */}
            <motion.div
              className="field-group"
              custom={0} variants={fieldVariants}
              initial="hidden" animate="visible"
            >
              <label className="field-label" htmlFor="login-username">
                User Identifier
              </label>
              <div className="input-wrap">
                <span className="input-icon"><IconUser /></span>
                <input
                  id="login-username"
                  className={`login-input no-toggle${errors.username ? ' invalid' : ''}`}
                  type="text"
                  name="username"
                  placeholder="Enter username"
                  autoComplete="username"
                  value={fields.username}
                  onChange={handleChange}
                  aria-invalid={!!errors.username}
                  aria-describedby={errors.username ? 'username-err' : undefined}
                />
              </div>
              <AnimatePresence>
                {errors.username && (
                  <motion.span
                    className="field-error"
                    id="username-err"
                    role="alert"
                    variants={errorVariants}
                    initial="hidden" animate="visible" exit="exit"
                  >
                    {errors.username}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Password */}
            <motion.div
              className="field-group"
              custom={1} variants={fieldVariants}
              initial="hidden" animate="visible"
            >
              <label className="field-label" htmlFor="login-password">
                Auth Key
              </label>
              <div className="input-wrap">
                <span className="input-icon"><IconLock /></span>
                <input
                  id="login-password"
                  className={`login-input${errors.password ? ' invalid' : ''}`}
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  value={fields.password}
                  onChange={handleChange}
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-err' : undefined}
                />
                <button
                  type="button"
                  className="input-eye-btn"
                  onClick={() => setShowPass(s => !s)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
              <AnimatePresence>
                {errors.password && (
                  <motion.span
                    className="field-error"
                    id="password-err"
                    role="alert"
                    variants={errorVariants}
                    initial="hidden" animate="visible" exit="exit"
                  >
                    {errors.password}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

          {/* API error */}
          <AnimatePresence>
            {apiError && (
              <motion.div
                className="login-api-error"
                role="alert"
                aria-live="assertive"
                variants={errorVariants}
                initial="hidden" animate="visible" exit="exit"
              >
                <IconAlertCircle />
                {apiError}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
            className="login-btn"
            type="submit"
            disabled={loading}
            custom={2} variants={fieldVariants}
            initial="hidden" animate="visible"
            whileTap={{ scale: 0.97 }}
          >
            <span className="login-btn-text">
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                    style={{ display: 'inline-flex' }}
                  >
                    <IconSpinner />
                  </motion.span>
                  Authenticating...
                </>
              ) : (
                <>
                  <IconUnlock />
                  Access Network
                </>
              )}
            </span>
          </motion.button>
        </form>

        {/* Divider */}
        <div className="login-divider">
          <span>Ondrix v2.0</span>
        </div>

        {/* Footer */}
        <motion.p
          className="login-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.52, duration: 0.3 }}
        >
          No account?{' '}
          <Link to="/register">Create Identity</Link>
        </motion.p>

        <motion.p
          className="login-disclaimer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
        >
          Demo only — no real authentication or encryption
        </motion.p>
      </motion.div>
    </div>
  );
}

export default Login;

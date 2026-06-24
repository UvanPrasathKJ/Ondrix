import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import Login    from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Chat     from './pages/SecureChat';
import Settings from './pages/Settings';
import Profile  from './pages/Profile';

// Lazy-load the heavy React Flow page
const NetworkMonitor = lazy(() => import('./pages/NetworkMonitor'));

const NMFallback = (
  <div style={{
    display:'flex', alignItems:'center', justifyContent:'center',
    height:'100vh', background:'#060810',
    fontFamily:'JetBrains Mono, monospace', color:'rgba(34,211,238,0.7)',
    fontSize:13, letterSpacing:'0.1em',
  }}>
    // Loading Network Monitor...
  </div>
);

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<Navigate to="/login" replace />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat"     element={<Chat />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile"  element={<Profile />} />
          <Route path="/network"  element={
            <Suspense fallback={NMFallback}>
              <NetworkMonitor />
            </Suspense>
          } />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}

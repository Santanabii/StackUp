import { useState, useEffect } from 'react'
import LandingPage from './components/landingpage'
import Dashboard from './components/Dashboard'
import Auth from './components/Auth'
import Navbar from './components/Navbar'

function App() {
  // Views: 'landing', 'auth', 'dashboard'
  const [view, setView] = useState('landing');
  
  // Auth Mode: 'login' or 'signup'
  const [authMode, setAuthMode] = useState('login');
  
  const [currentUser, setCurrentUser] = useState(null);

  // Persistence: Check for an existing session on load
  useEffect(() => {
    const sessionUser = localStorage.getItem('stackup_session');
    if (sessionUser) {
      setCurrentUser(JSON.parse(sessionUser));
      setView('dashboard');
    }
  }, []);

  // Helper function to open Auth in a specific mode
  const openAuth = (mode) => {
    setAuthMode(mode);
    setView('auth');
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('stackup_session', JSON.stringify(user));
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('stackup_session');
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-[#F4F1DE] font-sans">
      <Navbar 
        view={view} 
        setView={setView} 
        openAuth={openAuth}
        user={currentUser} 
        onLogout={handleLogout} 
      />

      <main>
        {/* Landing Page: Get Started button here triggers 'signup' mode */}
        {view === 'landing' && (
          <LandingPage onGetStarted={() => openAuth('signup')} />
        )}

        {/* Auth Page: Receives the specific mode (login/signup) */}
        {view === 'auth' && (
          <Auth 
            mode={authMode} 
            onAuthSuccess={handleAuthSuccess} 
          />
        )}

        {view === 'dashboard' && (
          <Dashboard user={currentUser} />
        )}
      </main>
    </div>
  );
}

export default App;
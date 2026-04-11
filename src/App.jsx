import { useState, useEffect } from 'react'
import LandingPage from './components/landingpage'
import Dashboard from './components/Dashboard'
import Auth from './components/Auth'
import Navbar from './components/Navbar'

function App() {
  const [view, setView] = useState('landing');
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const sessionUser = localStorage.getItem('stackup_session');
    if (sessionUser) {
      setCurrentUser(JSON.parse(sessionUser));
      setView('dashboard');
    }
  }, []);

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
        user={currentUser} 
        onLogout={handleLogout} 
      />
      <main>
        {view === 'landing' && <LandingPage onGetStarted={() => setView('auth')} />}
        {view === 'auth' && <Auth onAuthSuccess={handleAuthSuccess} />}
        {view === 'dashboard' && <Dashboard user={currentUser} />}
      </main>
    </div>
  );
}

export default App;
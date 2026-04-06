import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProblemList from './pages/ProblemList';
import CodeEditorPage from './pages/CodeEditorPage';
import Leaderboard from './pages/Leaderboard';
import BattleMode from './pages/BattleMode';
import AdminDashboard from './pages/AdminDashboard';
import AdvisorDashboard from './pages/AdvisorDashboard';
import Profile from './pages/Profile';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for token in localStorage
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
          console.error("Failed to parse user data", e);
      }
    }
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
        <Navbar isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />
        
        <div className="pt-20 px-4 max-w-7xl mx-auto">
          <Routes>
            <Route 
              path="/" 
              element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
            />
            
            <Route 
              path="/login" 
              element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
            />
            
            <Route 
              path="/register" 
              element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register onRegister={handleLogin} />} 
            />
            
            <Route 
              path="/dashboard" 
              element={isAuthenticated ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            
            <Route 
              path="/problems" 
              element={isAuthenticated ? <ProblemList /> : <Navigate to="/login" />} 
            />
            
            <Route 
              path="/problem/:id" 
              element={isAuthenticated ? <CodeEditorPage user={user} /> : <Navigate to="/login" />} 
            />

            <Route 
              path="/leaderboard" 
              element={<Leaderboard />} 
            />

            <Route 
              path="/battle" 
              element={isAuthenticated ? <BattleMode user={user} /> : <Navigate to="/login" />} 
            />

            <Route 
              path="/admin" 
              element={isAuthenticated ? <AdminDashboard user={user} /> : <Navigate to="/login" />} 
            />

            <Route 
              path="/advisor" 
              element={isAuthenticated ? <AdvisorDashboard user={user} /> : <Navigate to="/login" />} 
            />

            <Route 
              path="/profile" 
              element={isAuthenticated ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

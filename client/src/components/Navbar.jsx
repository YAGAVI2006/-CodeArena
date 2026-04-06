import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ isAuthenticated, user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="fixed w-full z-50 bg-slate-900 border-b border-slate-800 shadow-xl backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-600">
                CodeArena<span className="text-white">+</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</Link>
                <Link to="/problems" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Problems</Link>
                <Link to="/battle" className="text-brand-400 hover:text-brand-300 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1 transition-colors">
                  <span className="animate-pulse">⚔️</span> Battle
                </Link>
                <Link to="/leaderboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Leaderboard</Link>
                
                {user?.role === 'admin' && (
                    <Link to="/admin" className="text-pink-400 hover:text-pink-300 px-3 py-2 rounded-md text-sm font-bold flex items-center gap-1">🔒 Admin</Link>
                )}
                {user?.role === 'advisor' && (
                    <Link to="/advisor" className="text-emerald-400 hover:text-emerald-300 px-3 py-2 rounded-md text-sm font-bold flex items-center gap-1">📊 Class Reports</Link>
                )}

                <div className="ml-4 flex items-center gap-4 border-l border-slate-700 pl-4">
                  <Link to="/profile" className="flex items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-700 border border-slate-600 group-hover:border-brand-400 transition-colors">
                          {user?.profilePhoto ? (
                              <img src={user.profilePhoto} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                              <div className="w-full h-full flex items-center justify-center font-bold text-slate-300">
                                  {user?.username?.charAt(0).toUpperCase()}
                              </div>
                          )}
                      </div>
                      <span className="text-sm font-semibold text-white group-hover:text-brand-300 transition-colors">
                          {user?.username}
                      </span>
                  </Link>

                  <button 
                    onClick={handleLogout}
                    className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/leaderboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Leaderboard</Link>
                <Link to="/login" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-brand-500/30">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

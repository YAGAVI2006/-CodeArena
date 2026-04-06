import { Link } from 'react-router-dom';

const Dashboard = ({ user }) => {
  return (
    <div className="py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome back, {user?.username} 👋</h1>
        <p className="text-slate-400 text-lg">Ready to conquer some coding challenges today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Practice Card */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 transition-all group backdrop-blur-xl">
          <div className="h-12 w-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <span className="text-2xl">💻</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Practice Problems</h3>
          <p className="text-slate-400 mb-6">Solve algorithmic challenges to improve your skills. From easy to hard.</p>
          <Link to="/problems" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2 rounded-lg transition-colors">
            Start Coding
          </Link>
        </div>

        {/* Battle Mode Card */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 transition-all group backdrop-blur-xl border-t-red-500/30">
          <div className="h-12 w-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <span className="text-2xl animate-pulse">⚔️</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Battle Mode</h3>
          <p className="text-slate-400 mb-6">Challenge a friend to a real-time coding race. May the best coder win.</p>
          <Link to="/battle" className="inline-block bg-red-600 hover:bg-red-500 text-white font-medium px-6 py-2 rounded-lg transition-colors shadow-lg shadow-red-500/20">
            Enter Arena
          </Link>
        </div>

        {/* Leaderboard Card */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 transition-all group backdrop-blur-xl">
          <div className="h-12 w-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <span className="text-2xl">🏆</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Leaderboard</h3>
          <p className="text-slate-400 mb-6">See how you rank globally against other top developers on the platform.</p>
          <Link to="/leaderboard" className="inline-block bg-yellow-600 hover:bg-yellow-500 text-white font-medium px-6 py-2 rounded-lg transition-colors">
            View Rankings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

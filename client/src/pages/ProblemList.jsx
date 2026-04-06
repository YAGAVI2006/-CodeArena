import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [solvedProblemIds, setSolvedProblemIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const problemsRes = await axios.get('/api/problems');
        setProblems(problemsRes.data);

        // Fetch user submissions to see which ones are solved
        const token = localStorage.getItem('token');
        if (token) {
          const config = { headers: { 'Authorization': `Bearer ${token}` } };
          const subsRes = await axios.get('/api/submissions', config);
          const solvedSet = new Set();
          subsRes.data.forEach(sub => {
              if (sub.status === 'Accepted' && sub.problem) {
                  // sub.problem might be populated or just an id, depending on backend route
                  const problemId = typeof sub.problem === 'object' ? sub.problem._id : sub.problem;
                  solvedSet.add(problemId);
              }
          });
          setSolvedProblemIds(solvedSet);
        }

      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-20 text-xl animate-pulse">Loading amazing problems...</div>;

  return (
    <div className="py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Problem Set</h1>
          <p className="text-slate-400">Select a problem to challenge yourself.</p>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/80 border-b border-slate-700">
              <th className="p-4 text-slate-300 font-medium">Title</th>
              <th className="p-4 text-slate-300 font-medium">Difficulty</th>
              <th className="p-4 text-slate-300 font-medium w-32">Action</th>
            </tr>
          </thead>
          <tbody>
            {problems.map(problem => (
              <tr key={problem._id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                <td className="p-4 font-medium text-white flex items-center gap-2">
                    {problem.title}
                    {problem.isDailyTask && <span className="bg-pink-500/20 text-pink-400 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border border-pink-500/30">Daily Required</span>}
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    problem.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                    problem.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {solvedProblemIds.has(problem._id) ? (
                      <Link 
                        to={`/problem/${problem._id}`}
                        className="inline-block bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-4 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-emerald-600/40"
                      >
                        ✓ Completed
                      </Link>
                  ) : (
                      <Link 
                        to={`/problem/${problem._id}`}
                        className="inline-block bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg text-sm transition-colors shadow-lg shadow-brand-500/20"
                      >
                        Solve
                      </Link>
                  )}
                </td>
              </tr>
            ))}
            {problems.length === 0 && (
                <tr>
                    <td colSpan="3" className="p-8 text-center text-slate-400">No problems found. Ask your Admin to add a new task!</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProblemList;

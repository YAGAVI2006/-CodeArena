import { useState, useEffect } from 'react';
import axios from 'axios';

const AdvisorDashboard = ({ user }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
      const res = await axios.get('/api/advisor/submissions', config);
      setSubmissions(res.data);
    } catch (err) {
      console.error('Error fetching submissions', err);
    } finally {
      setLoading(false);
    }
  };

  const verifySubmission = async (id) => {
    setVerifying(id);
    try {
      const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
      await axios.put(`/api/advisor/verify/${id}`, {}, config);
      // Refresh
      fetchSubmissions();
    } catch (err) {
      console.error(err);
      alert('Failed to verify');
    } finally {
      setVerifying(null);
    }
  };

  const downloadCSV = () => {
    const headers = ['Student Name', 'Email', 'Daily Task', 'Difficulty', 'Status', 'Score', 'Verified By Advisor', 'Submission Date'];
    const rows = submissions.map(sub => [
        sub.user.username,
        sub.user.email,
        sub.problem.title,
        sub.problem.difficulty,
        sub.status,
        sub.score,
        sub.verifiedByAdvisor ? 'Yes' : 'No',
        new Date(sub.createdAt).toLocaleDateString()
    ]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(',') + "\n" 
        + rows.map(r => r.join(',')).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "daily_tasks_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (user?.role !== 'advisor') {
      return <div className="text-center text-red-400 mt-20">Access Denied. Class Advisors only.</div>;
  }

  return (
    <div className="py-8">
      <div className="mb-8 flex justify-between items-center bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
             <span className="text-4xl">📊</span> Class Verification Report
          </h1>
          <p className="text-slate-400">Review student daily tasks, verify passing grades, and export reports.</p>
        </div>
        <button onClick={downloadCSV} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(5,150,105,0.4)] flex items-center gap-2">
            📥 Download CSV
        </button>
      </div>

      <div className="glass rounded-2xl border border-slate-700 overflow-hidden bg-slate-800/40">
        {loading ? (
            <div className="p-10 text-center text-slate-400 animate-pulse">Loading class data...</div>
        ) : (
            <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                    <tr className="bg-slate-800/80 border-b border-slate-700">
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Student</th>
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Daily Task</th>
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Status</th>
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Score</th>
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Verified</th>
                    <th className="p-4 text-slate-300 font-medium font-sm uppercase tracking-wider">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {submissions.map(sub => (
                    <tr key={sub._id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                        <td className="p-4">
                            <div className="font-semibold text-white">{sub.user.username}</div>
                            <div className="text-xs text-slate-500">{sub.user.email}</div>
                        </td>
                        <td className="p-4 font-medium text-blue-400">{sub.problem.title}</td>
                        <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${sub.status === 'Accepted' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {sub.status}
                            </span>
                        </td>
                        <td className="p-4 text-lg font-bold text-yellow-400">{sub.score}</td>
                        <td className="p-4">
                            {sub.verifiedByAdvisor ? (
                                <span className="text-emerald-400 font-bold flex items-center gap-1">✓ Yes</span>
                            ) : (
                                <span className="text-slate-500 font-semibold italic">Pending</span>
                            )}
                        </td>
                        <td className="p-4">
                            {!sub.verifiedByAdvisor && sub.status === 'Accepted' && (
                                <button 
                                    onClick={() => verifySubmission(sub._id)}
                                    disabled={verifying === sub._id}
                                    className="bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white px-3 py-1 rounded text-sm transition-colors"
                                >
                                    {verifying === sub._id ? 'Verifying...' : 'Verify'}
                                </button>
                            )}
                        </td>
                    </tr>
                    ))}
                    {submissions.length === 0 && (
                        <tr><td colSpan="6" className="p-8 text-center text-slate-500 font-medium italic">No daily task submissions found yet.</td></tr>
                    )}
                </tbody>
            </table>
        )}
      </div>
    </div>
  );
};

export default AdvisorDashboard;

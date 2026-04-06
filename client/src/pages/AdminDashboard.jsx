import { useState } from 'react';
import axios from 'axios';

const AdminDashboard = ({ user }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Easy',
    isDailyTask: false,
    testCases: [{ input: '', expectedOutput: '' }]
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleTestCaseChange = (index, field, value) => {
    const newTestCases = [...formData.testCases];
    newTestCases[index][field] = value;
    setFormData({ ...formData, testCases: newTestCases });
  };

  const addTestCase = () => {
    setFormData({ ...formData, testCases: [...formData.testCases, { input: '', expectedOutput: '' }] });
  };

  const removeTestCase = (index) => {
    const newTestCases = formData.testCases.filter((_, i) => i !== index);
    setFormData({ ...formData, testCases: newTestCases });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
      await axios.post('/api/admin/problems', formData, config);
      setMessage('Task successfully created!');
      setFormData({
        title: '',
        description: '',
        difficulty: 'Easy',
        isDailyTask: false,
        testCases: [{ input: '', expectedOutput: '' }]
      });
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Error creating task');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'admin') {
      return <div className="text-center text-red-400 mt-20">Access Denied. Admins only.</div>;
  }

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-brand-400">Admin Control Panel</h1>
        <p className="text-slate-400">Create new coding challenges and assign daily class tasks.</p>
      </div>

      <div className="glass p-8 rounded-xl border border-slate-700 bg-slate-800/50">
        {message && <div className={`p-4 rounded-lg mb-6 ${message.includes('Error') ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>{message}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">Task Title</label>
                <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-brand-500" placeholder="e.g. Reverse a String" />
              </div>
              <div className="w-1/3">
                <label className="block text-sm font-medium text-slate-300 mb-2">Difficulty</label>
                <select name="difficulty" value={formData.difficulty} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
              </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description / Instructions</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows="5" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-brand-500" placeholder="Describe the problem details..." />
          </div>

          <div className="flex items-center gap-3 bg-brand-900/20 p-4 rounded-lg border border-brand-500/30">
              <input type="checkbox" id="isDailyTask" name="isDailyTask" checked={formData.isDailyTask} onChange={handleChange} className="w-5 h-5 text-brand-600 rounded bg-slate-900 border-slate-700" />
              <label htmlFor="isDailyTask" className="text-brand-300 font-medium cursor-pointer">Mark as a Required Daily Class Task</label>
          </div>

          <div>
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-medium text-slate-300">Test Cases (Minimum 1)</label>
                <button type="button" onClick={addTestCase} className="text-sm bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-white">Add Test Case</button>
              </div>
              
              <div className="space-y-4">
                  {formData.testCases.map((tc, index) => (
                      <div key={index} className="flex gap-4 p-4 bg-slate-900/50 border border-slate-700 rounded-lg relative">
                          <div className="flex-1">
                              <label className="text-xs text-slate-400">STDIN Input (Optional)</label>
                              <textarea value={tc.input} onChange={(e) => handleTestCaseChange(index, 'input', e.target.value)} className="w-full bg-slate-900 border border-slate-700 mt-1 rounded px-3 py-2 text-white text-sm" rows="3" />
                          </div>
                          <div className="flex-1">
                              <label className="text-xs text-slate-400">Expected STDOUT</label>
                              <textarea required value={tc.expectedOutput} onChange={(e) => handleTestCaseChange(index, 'expectedOutput', e.target.value)} className="w-full bg-slate-900 border border-slate-700 mt-1 rounded px-3 py-2 text-white text-sm" rows="3" />
                          </div>
                          {formData.testCases.length > 1 && (
                              <button type="button" onClick={() => removeTestCase(index)} className="absolute -top-3 -right-3 bg-red-500 hover:bg-red-400 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs shadow-lg shadow-red-500/50">×</button>
                          )}
                      </div>
                  ))}
              </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg shadow-brand-500/30">
              {loading ? 'Creating...' : 'Publish Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;

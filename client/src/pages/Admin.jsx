import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Database, Users, Code, Activity, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:5000/api';

function Admin() {
  const [dbState, setDbState] = useState(null);
  const [newProblem, setNewProblem] = useState({ title: '', description: '', difficulty: 'Easy', testCases: [{ input: '', expectedOutput: '' }] });

  useEffect(() => {
    fetchDbState();
  }, []);

  const fetchDbState = async () => {
    try {
      const res = await axios.get(`${API_URL}/admin/db-state`);
      setDbState(res.data);
    } catch (error) {
      toast.error('Failed to load database state');
    }
  };

  const handleAddProblem = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/problems`, newProblem);
      toast.success('Problem added successfully!');
      fetchDbState();
      setNewProblem({ title: '', description: '', difficulty: 'Easy', testCases: [{ input: '', expectedOutput: '' }] });
    } catch (error) {
      toast.error('Failed to add problem');
    }
  };

  const handleTestCaseChange = (index, field, value) => {
    const updatedTestCases = [...newProblem.testCases];
    updatedTestCases[index][field] = value;
    setNewProblem({ ...newProblem, testCases: updatedTestCases });
  };

  if (!dbState) return <div className="container mt-4"><p>Loading Database...</p></div>;

  const students = dbState.users.filter(u => u.role === 'user');

  return (
    <div className="container mt-4 pb-4">
      <div className="flex items-center gap-2 mb-4">
        <Database size={28} color="var(--accent-color)" />
        <h2>Staff Dashboard & Database Overview</h2>
      </div>

      <div className="flex gap-4">
        <div className="glass-panel text-center flex-col items-center justify-center w-full">
          <Users size={32} color="var(--success-color)" className="mb-2" style={{ margin: '0 auto' }} />
          <h3>{students.length} Students</h3>
          <p>Registered in system</p>
        </div>
        <div className="glass-panel text-center flex-col items-center justify-center w-full">
          <Code size={32} color="var(--accent-color)" className="mb-2" style={{ margin: '0 auto' }} />
          <h3>{dbState.problems.length} Problems</h3>
          <p>Available to solve</p>
        </div>
        <div className="glass-panel text-center flex-col items-center justify-center w-full">
          <Activity size={32} color="var(--danger-color)" className="mb-2" style={{ margin: '0 auto' }} />
          <h3>{dbState.submissions.length} Submissions</h3>
          <p>Total code executions</p>
        </div>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="glass-panel flex-col w-full" style={{ flex: 1 }}>
          <h3>Student Performance 🎓</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Score</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 && <tr><td colSpan="3">No students found.</td></tr>}
              {students.sort((a,b) => b.score - a.score).map(u => (
                <tr key={u._id}>
                  <td>{u.username} <span style={{fontSize:'12px', color:'var(--text-secondary)'}}>({u.email})</span></td>
                  <td><strong>{u.score} pts</strong></td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-panel flex-col w-full" style={{ flex: 1 }}>
          <h3>Add New Code Problem ➕</h3>
          <form onSubmit={handleAddProblem} className="mt-4">
            <div className="form-group mb-2">
              <label className="form-label">Problem Title</label>
              <input className="form-input" type="text" value={newProblem.title} onChange={e => setNewProblem({...newProblem, title: e.target.value})} required />
            </div>
            <div className="form-group mb-2">
              <label className="form-label">Description</label>
              <textarea className="form-input" rows="3" value={newProblem.description} onChange={e => setNewProblem({...newProblem, description: e.target.value})} required />
            </div>
            <div className="form-group mb-2">
              <label className="form-label">Difficulty</label>
              <select className="form-input" value={newProblem.difficulty} onChange={e => setNewProblem({...newProblem, difficulty: e.target.value})}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            
            <div className="mt-4 mb-2 p-3" style={{ border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
              <div className="flex justify-between items-center mb-2">
                <strong>Test Case 1</strong>
              </div>
              <div className="flex gap-2">
                <input className="form-input" placeholder="Input (e.g. 5)" value={newProblem.testCases[0].input} onChange={e => handleTestCaseChange(0, 'input', e.target.value)} required />
                <input className="form-input" placeholder="Expected Output" value={newProblem.testCases[0].expectedOutput} onChange={e => handleTestCaseChange(0, 'expectedOutput', e.target.value)} required />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2"><Plus size={16}/> Create Problem</button>
          </form>
        </div>
      </div>

    </div>
  );
}

export default Admin;

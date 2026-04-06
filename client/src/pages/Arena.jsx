import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import MonacoEditor from '@monaco-editor/react';
import axios from 'axios';
import io from 'socket.io-client';
import toast from 'react-hot-toast';
import { Play, Check, Cpu } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

function Arena({ user }) {
  const { problemId } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('def solve():\n  # Write your code here\n  pass');
  const [output, setOutput] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  
  const isBattle = problemId?.startsWith('battle-');
  const socketRef = useRef(null);

  useEffect(() => {
    // Load problem details if not a battle mode (or mock for battle)
    if (!isBattle) {
      axios.get(`${API_URL}/problems/${problemId}`)
        .then(res => setProblem(res.data))
        .catch(() => toast.error('Problem not found'));
    } else {
      setProblem({ 
        title: 'Battle Match!', 
        description: 'Implement a function to reverse an array in-place.',
        difficulty: 'Medium'
      });
    }

    // Connect to WebSockets
    socketRef.current = io(SOCKET_URL);
    if (isBattle) {
      socketRef.current.emit('join-room', problemId);
      socketRef.current.on('receive-code-change', (newCode) => {
        // In full battle mode we wouldn't show the other's code, but for collaboration:
        // setCode(newCode)
      });
    }

    return () => socketRef.current.disconnect();
  }, [problemId, isBattle]);

  const handleCodeChange = (value) => {
    setCode(value);
    if (isBattle) {
      socketRef.current.emit('code-change', { roomId: problemId, code: value });
    }
  };

  const handleRunCode = async () => {
    setIsExecuting(true);
    setOutput('Executing...');
    try {
      const res = await axios.post(`${API_URL}/executions/submit`, {
        userId: user.id,
        problemId: isBattle ? 'mock' : problem._id,
        code,
        language: 'python'
      });
      setOutput(res.data.output);
      toast.success('Execution completed in ' + res.data.executionTime + 'ms');
    } catch (err) {
      setOutput('Error executing code');
    }
    setIsExecuting(false);
  };

  const handleGetAiHelp = async () => {
    setAiAnalysis({ loading: true });
    try {
      const res = await axios.post(`${API_URL}/ai/analyze`, {
        code,
        problemDescription: problem.description
      });
      setAiAnalysis(res.data);
    } catch (err) {
      setAiAnalysis({ error: 'Failed to get AI analysis' });
    }
  };

  return (
    <div className="container mt-4" style={{ display: 'flex', gap: '20px', height: 'calc(100vh - 100px)' }}>
      {/* Problem Description Pane */}
      <div className="glass-panel" style={{ flex: 1, overflowY: 'auto' }}>
        {problem ? (
          <>
            <h2>{problem.title}</h2>
            <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.1)', fontSize: '12px' }}>
              {problem.difficulty}
            </span>
            <div className="mt-4">
              <p>{problem.description}</p>
            </div>
          </>
        ) : (
          <p>Loading problem...</p>
        )}

        <div className="mt-4" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
          <h3>AI Assistant</h3>
          <button className="btn btn-success w-full mt-2" onClick={handleGetAiHelp}>
            <Cpu size={16} /> Analyze Code
          </button>
          
          {aiAnalysis && !aiAnalysis.loading && (
            <div className="mt-4 p-4" style={{ background: 'rgba(46, 160, 67, 0.1)', borderRadius: '8px', border: '1px solid var(--success-color)' }}>
              <h4>Explanation:</h4>
              <p style={{ fontSize: '14px' }}>{aiAnalysis.explanation}</p>
              <h4 className="mt-2">Hints:</h4>
              <p style={{ fontSize: '14px' }}>{aiAnalysis.hints}</p>
            </div>
          )}
          {aiAnalysis?.loading && <p className="mt-4 text-center">AI is thinking...</p>}
        </div>
      </div>

      {/* Editor & Output Pane */}
      <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-panel" style={{ flex: 2, padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '10px 16px', background: 'rgba(0,0,0,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>main.py</span>
            <button className="btn btn-primary" onClick={handleRunCode} disabled={isExecuting}>
              <Play size={16} /> Run Code
            </button>
          </div>
          <div style={{ flex: 1 }}>
            <MonacoEditor
              height="100%"
              language="python"
              theme="vs-dark"
              value={code}
              onChange={handleCodeChange}
              options={{ minimap: { enabled: false }, fontSize: 14 }}
            />
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            Terminal Output
          </h3>
          <pre style={{ 
            background: '#010409', 
            padding: '16px', 
            borderRadius: '8px', 
            color: '#0aff00', 
            fontFamily: 'monospace',
            height: 'calc(100% - 40px)',
            overflowY: 'auto'
          }}>
            {output || 'Output will appear here...'}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default Arena;

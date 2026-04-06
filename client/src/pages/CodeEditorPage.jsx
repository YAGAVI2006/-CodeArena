import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Editor from '@monaco-editor/react';

const CodeEditorPage = ({ user }) => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiFeedback, setAiFeedback] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const editorRef = useRef(null);

  const defaultCodes = {
      python: "def solve():\n    # Write your code here\n    pass",
      c: "#include <stdio.h>\n\nint main() {\n    // Write your code here\n    return 0;\n}",
      java: "public class Main {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}"
  };

  useEffect(() => {
      const fetchProblem = async () => {
          try {
              const res = await axios.get(`/api/problems/${id}`);
              setProblem(res.data);
              setCode(defaultCodes[language]);
          } catch (err) {
              console.error(err);
              setProblem({ title: 'Sample Problem', description: 'This is a sample problem.', difficulty: 'Easy' }); // Fallback
          }
      };
      if (id) fetchProblem();
  }, [id]);

  const handleLanguageChange = (e) => {
      setLanguage(e.target.value);
      setCode(defaultCodes[e.target.value]);
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  };

  const handleSubmit = async () => {
      setIsSubmitting(true);
      setOutput('Evaluating submission...');
      setStatus('Pending');

      try {
          const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
          const res = await axios.post('/api/submissions', { problemId: id, code, language }, config);
          
          setStatus(res.data.status);
          setOutput(`Status: ${res.data.status}\nScore Awarded: ${res.data.score}`);
      } catch (err) {
          console.error(err);
          setOutput('Error submitting code.');
          setStatus('Error');
      } finally {
          setIsSubmitting(false);
      }
  };

  const handleAiCoach = async () => {
      setIsAiLoading(true);
      setAiFeedback('AI Coach is thinking...');
      try {
          const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
          const res = await axios.post('/api/ai/coach', { code, language, error: status !== 'Accepted' ? status : '' }, config);
          setAiFeedback(res.data.feedback);
      } catch (err) {
          console.error(err);
          setAiFeedback('Failed to get AI feedback. Ensure backend is configured.');
      } finally {
          setIsAiLoading(false);
      }
  };

  if (!problem) return <div className="text-center mt-20 text-xl animate-pulse">Loading Environment...</div>;

  return (
    <div className="flex flex-col lg:flex-row gap-6 pb-10 h-full">
      {/* Left Panel: Description & Output */}
      <div className="lg:w-1/3 flex flex-col gap-6 h-[calc(100vh-100px)]">
        {/* Problem Description */}
        <div className="glass flex-1 bg-slate-800/80 rounded-xl p-6 overflow-y-auto border-slate-700 custom-scrollbar">
            <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{problem.title}</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    problem.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                    problem.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {problem.difficulty}
                </span>
            </div>
            <div className="prose prose-invert max-w-none text-slate-300">
                <p className="whitespace-pre-wrap">{problem.description}</p>
            </div>
        </div>

        {/* AI Coach Area */}
        <div className="glass flex-1 bg-slate-900 border border-brand-500/30 rounded-xl p-4 overflow-y-auto custom-scrollbar relative">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-brand-400 flex items-center gap-2">
                    <span>🤖</span> AI Code Coach
                </h3>
                <button 
                    onClick={handleAiCoach}
                    disabled={isAiLoading || !code}
                    className="bg-brand-600/20 hover:bg-brand-600/40 text-brand-300 px-3 py-1 rounded text-xs transition-colors border border-brand-500/50 disabled:opacity-50"
                >
                    {isAiLoading ? 'Analyzing...' : 'Ask Coach'}
                </button>
            </div>
            <div className="text-sm text-slate-400 whitespace-pre-wrap">
                {aiFeedback || "Stuck? Ask the AI Coach to review your code and give you hints without giving away the answer!"}
            </div>
        </div>
      </div>

      {/* Right Panel: Editor & Controls */}
      <div className="lg:w-2/3 flex flex-col gap-4 h-[calc(100vh-100px)]">
          <div className="glass flex justify-between items-center p-4 bg-slate-800/80 rounded-xl border border-slate-700">
              <select 
                  value={language}
                  onChange={handleLanguageChange}
                  className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none"
              >
                  <option value="python">Python 3</option>
                  <option value="c">C</option>
                  <option value="java">Java</option>
              </select>

              <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-lg font-medium shadow-lg shadow-brand-500/20 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                  {isSubmitting ? 'Evaluating...' : (
                      <>
                        <span>🚀</span> Submit Code
                      </>
                  )}
              </button>
          </div>

          <div className="flex-1 rounded-xl overflow-hidden border border-slate-700 shadow-xl">
              <Editor
                  height="100%"
                  language={language}
                  theme="vs-dark"
                  value={code}
                  onChange={(val) => setCode(val)}
                  onMount={handleEditorDidMount}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: 'on',
                    padding: { top: 16 }
                  }}
              />
          </div>

          {/* Console Output */}
          <div className="glass bg-black text-green-400 p-4 rounded-xl border border-slate-700 h-40 overflow-y-auto font-mono text-sm shadow-inner custom-scrollbar relative">
              <div className="absolute top-2 right-4 text-xs text-slate-500 uppercase">Terminal</div>
              <pre className="whitespace-pre-wrap pt-4">
                  {status ? `Status: ${status}\n` : ''}
                  {output || '> Waiting for submission...'}
              </pre>
          </div>
      </div>
    </div>
  );
};

export default CodeEditorPage;

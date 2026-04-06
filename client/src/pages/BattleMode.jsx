import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Editor from '@monaco-editor/react';

const BattleMode = ({ user }) => {
    const [socket, setSocket] = useState(null);
    const [roomId, setRoomId] = useState('');
    const [inRoom, setInRoom] = useState(false);
    const [opponent, setOpponent] = useState(null);
    const [battleStarted, setBattleStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(600); // 10 mins
    const [code, setCode] = useState('def solve():\n    pass');
    const [winner, setWinner] = useState(null);

    useEffect(() => {
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.on('player_joined', ({ username }) => {
            setOpponent(username);
        });

        newSocket.on('start_battle', ({ duration }) => {
            setBattleStarted(true);
            setTimeLeft(duration);
        });

        newSocket.on('battle_over', ({ winner: winningUser }) => {
            setWinner(winningUser);
            setBattleStarted(false);
        });

        return () => newSocket.close();
    }, []);

    useEffect(() => {
        let timer;
        if (battleStarted && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && battleStarted) {
            setBattleStarted(false);
            setWinner('Time Up! Draw.');
        }

        return () => clearInterval(timer);
    }, [battleStarted, timeLeft]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleJoin = () => {
        if (roomId && socket) {
            socket.emit('join_battle', { roomId, username: user.username });
            setInRoom(true);
        }
    };

    const handleMockSubmit = () => {
        // In a real battle, we would evaluate code here against Judge0.
        // For demonstration, simulating a submission.
        const success = Math.random() > 0.5; // 50% chance to win on mock submit
        if (success) {
            socket.emit('submit_code', { roomId, username: user.username, success: true });
        } else {
            alert('Wrong Answer! Keep trying.');
        }
    };

    return (
        <div className="py-8">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-red-500 mb-2 flex justify-center items-center gap-2">
                    <span className="animate-pulse">⚔️</span> Battle Arena
                </h1>
                <p className="text-slate-400">1v1 Real-time Coding Race</p>
            </div>

            {!inRoom ? (
                <div className="max-w-md mx-auto glass p-8 rounded-2xl border border-slate-700 bg-slate-800/50">
                    <h3 className="text-xl font-bold mb-4">Enter Arena</h3>
                    <input 
                        type="text" 
                        placeholder="Enter Room Code" 
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
                    />
                    <button 
                        onClick={handleJoin}
                        disabled={!roomId}
                        className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-red-500/30"
                    >
                        Join Battle
                    </button>
                    <p className="text-xs text-center text-slate-500 mt-4">Share your room code with a friend to duel.</p>
                </div>
            ) : (
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700 mb-6 glass">
                        <div className="text-lg font-bold text-blue-400">{user.username}</div>
                        
                        <div className="flex flex-col items-center">
                            <div className="text-sm text-slate-400 mb-1">Room: {roomId}</div>
                            {battleStarted ? (
                                <div className={`text-3xl font-mono font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                    {formatTime(timeLeft)}
                                </div>
                            ) : (
                                <div className="text-yellow-500 font-bold animate-pulse">
                                    {winner ? `Verdict: ${winner === user.username ? 'You Win! 🎉' : winner}` : opponent ? 'Opponent joined. Starting soon...' : 'Waiting for opponent...'}
                                </div>
                            )}
                        </div>

                        <div className="text-lg font-bold text-red-500">
                            {opponent ? opponent : '???'}
                        </div>
                    </div>

                    <div className="flex gap-6 h-[60vh]">
                        <div className="flex-1 rounded-xl overflow-hidden border border-slate-700 shadow-2xl relative">
                            {(!battleStarted && !winner) && (
                                <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                                    <div className="text-2xl font-bold text-white">Fight starts shortly...</div>
                                </div>
                            )}
                            {(winner) && (
                                <div className="absolute inset-0 z-10 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center">
                                    <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 to-yellow-600 mb-4 uppercase tracking-widest drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
                                        {winner === user.username ? 'Victory!' : 'Defeat'}
                                    </div>
                                    <div className="text-xl text-slate-300">Winner: {winner}</div>
                                </div>
                            )}
                            <Editor
                                height="100%"
                                language="python"
                                theme="vs-dark"
                                value={code}
                                onChange={(val) => setCode(val)}
                                options={{ fontSize: 16 }}
                            />
                        </div>
                        
                        <div className="w-64 flex flex-col gap-4">
                            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex-1 overflow-y-auto">
                                <h3 className="font-bold border-b border-slate-700 pb-2 mb-2">Target Problem</h3>
                                <p className="text-sm text-slate-300 whitespace-pre-wrap">Write a function that reverses a string, handles edge cases, and optimizes memory usage.</p>
                            </div>
                            
                            <button 
                                onClick={handleMockSubmit}
                                disabled={!battleStarted}
                                className="bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                Submit Code!
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BattleMode;

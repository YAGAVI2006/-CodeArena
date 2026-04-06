import { useState, useEffect } from 'react';
import axios from 'axios';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const Leaderboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const res = await axios.get('/api/leaderboard');
                setUsers(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();

        const stompClient = new Client({
            webSocketFactory: () => new SockJS('http://localhost:8080/ws-leaderboard'),
            onConnect: () => {
                console.log('Connected to Spring Boot WebSocket Leaderboard');
                stompClient.subscribe('/topic/leaderboard', (message) => {
                    if (message.body) {
                        setUsers(JSON.parse(message.body));
                    }
                });
            }
        });
        stompClient.activate();

        return () => stompClient.deactivate();
    }, []);

    if (loading) return <div className="text-center mt-20 text-xl animate-pulse">Loading Top Coders...</div>;

    return (
        <div className="py-8 max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2">
                    Global Leaderboard
                </h1>
                <p className="text-slate-400">The platform's top tier developers</p>
            </div>

            <div className="glass rounded-2xl overflow-hidden bg-slate-800/50 border-slate-700">
                {users.map((user, index) => (
                    <div 
                        key={user._id} 
                        className="flex items-center justify-between p-6 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors last:border-0"
                    >
                        <div className="flex items-center gap-6">
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                                ${index === 0 ? 'bg-yellow-500 text-yellow-900 shadow-[0_0_15px_rgba(234,179,8,0.5)]' : 
                                  index === 1 ? 'bg-slate-300 text-slate-800 shadow-[0_0_15px_rgba(203,213,225,0.4)]' : 
                                  index === 2 ? 'bg-amber-700 text-amber-100 shadow-[0_0_15px_rgba(180,83,9,0.4)]' : 
                                  'bg-slate-800 text-slate-400'}
                            `}>
                                {index + 1}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-white">{user.username}</h3>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-2xl font-bold text-brand-400">{user.score}</span>
                            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Points</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;

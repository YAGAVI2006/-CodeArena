require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const problemRoutes = require('./routes/problems');
const submissionRoutes = require('./routes/submissions');
const aiRoutes = require('./routes/ai');
const leaderboardRoutes = require('./routes/leaderboard');
const adminRoutes = require('./routes/admin');
const advisorRoutes = require('./routes/advisor');
const userRoutes = require('./routes/users');

const app = express();
app.use(express.json());
app.use(cors());

// HTTP Server & Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/codearena', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/advisor', advisorRoutes);
app.use('/api/users', userRoutes);

// Socket.IO for Battle Mode
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join a battle room
  socket.on('join_battle', ({ roomId, username }) => {
    socket.join(roomId);
    socket.to(roomId).emit('player_joined', { username });
    console.log(`${username} joined room ${roomId}`);
    
    // Check room size, start if 2 players
    const room = io.sockets.adapter.rooms.get(roomId);
    if (room && room.size === 2) {
      io.to(roomId).emit('start_battle', { message: 'Battle started!', duration: 600 }); // 10 mins
    }
  });

  socket.on('submit_code', ({ roomId, username, success }) => {
    if (success) {
      io.to(roomId).emit('battle_over', { winner: username });
    }
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

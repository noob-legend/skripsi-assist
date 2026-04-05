// server/server.js
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './config/database.js';
dotenv.config();
// Import routes
import  generateRoutes from './routes/generateRoutes.js';

// Koneksi ke MongoDB

connectDB();


const app = express();

// CORS configuration (biar frontend bisa akses)
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', generateRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'SkripsiAssist API is running!',
    version: '1.0.0',
    endpoints: {
      generate: 'POST /api/generate',
      history: 'GET /api/history',
      draft: 'GET /api/draft/:id'
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ 
    success: false, 
    error: 'Terjadi kesalahan pada server' 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}`);
  console.log(`✅ MongoDB: Connected`);
  console.log(`\n📝 Ready to generate skripsi!\n`);
});
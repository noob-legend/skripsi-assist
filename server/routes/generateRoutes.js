// server/routes/generateRoutes.js
import  express from 'express';
const router = express.Router();
// server/routes/generateRoutes.js
import { 
  generateFullDraft, 
  getDraftHistory, 
  getDraftById,
  downloadPDF 
} from '../controllers/generateController.js';


// POST /api/generate - Generate draft skripsi
router.post('/generate', generateFullDraft);

// GET /api/history - Ambil history generate (opsional)
router.get('/history', getDraftHistory);

// GET /api/draft/:id - Ambil draft spesifik
router.get('/draft/:id', getDraftById);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});


router.get('/download/:id', downloadPDF);  // ← Endpoint download PDF

export default router;


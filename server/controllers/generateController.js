// server/controllers/generateController.js
import searchArticles from '../services/openalexService.js';
import { generateBab1, generateBab2, generateBab3 } from '../services/aiService.js';
import Draft from '../models/Draft.js';
import { v4 as uuidv4 } from 'uuid';
import { generatePDFBuffer } from '../services/pdfService.js';

const getSessionId = (req) => {
  if (req.headers['x-session-id']) {
    return req.headers['x-session-id'];
  }
  return uuidv4();
};

const generateFullDraft = async (req, res) => {
  try {
    const { keyword, topic, additionalInfo } = req.body;
    const sessionId = getSessionId(req);

    // Validasi input
    if (!keyword || keyword.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        error: 'Keyword wajib diisi' 
      });
    }

    console.log(`\n📝 Starting generation for: "${keyword}"`);
    console.log(`🆔 Session ID: ${sessionId}`);

    // 1. Cari artikel dari OpenAlex (20 artikel)
    console.log('📚 Searching articles from OpenAlex...');
    const articles = await searchArticles(keyword, 20);
    console.log(`✅ Found ${articles.length} articles`);

    // 2. Generate BAB 1, 2, 3 dengan AI (parallel untuk lebih cepat)
    console.log('🤖 Generating BAB 1...');
    const [bab1, bab2, bab3] = await Promise.all([
      generateBab1(keyword, topic, additionalInfo),
      generateBab2(keyword, topic, additionalInfo),
      generateBab3(keyword, topic, additionalInfo),
    ]);
    console.log('✅ All chapters generated');

    // 3. Simpan ke database
    const draft = new Draft({
      sessionId,
      keyword,
      topic: topic || '',
      additionalInfo: additionalInfo || '',
      content: { bab1, bab2, bab3 },
      articles: articles.slice(0, 20), // Simpan max 20 artikel
    });

    await draft.save();
    console.log('💾 Draft saved to database');

    // 4. Kirim response
    res.json({
      success: true,
      draftId: draft._id,
      sessionId,
      content: { bab1, bab2, bab3 },
      articles: articles,
      message: 'Draft skripsi berhasil digenerate!',
    });

  } catch (error) {
    console.error('❌ Generate Error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Terjadi kesalahan saat generate draft. Silakan coba lagi.' 
    });
  }
};

const getDraftHistory = async (req, res) => {
  try {
    const sessionId = getSessionId(req);
    const drafts = await Draft.find({ sessionId })
      .sort({ createdAt: -1 })
      .limit(10)
      .select('keyword createdAt content');

    res.json({
      success: true,
      drafts: drafts.map(d => ({
        id: d._id,
        keyword: d.keyword,
        createdAt: d.createdAt,
        preview: d.content.bab1?.substring(0, 100) || ''
      }))
    });
  } catch (error) {
    console.error('History Error:', error);
    res.status(500).json({ success: false, error: 'Gagal mengambil history' });
  }
};

const getDraftById = async (req, res) => {
  try {
    const { id } = req.params;
    const draft = await Draft.findById(id);
    
    if (!draft) {
      return res.status(404).json({ success: false, error: 'Draft tidak ditemukan' });
    }
    
    res.json({ success: true, draft });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Gagal mengambil draft' });
  }
};

// server/controllers/generateController.js (tambahkan di bagian bawah)



const downloadPDF = async (req, res) => {
  try {
    const { id } = req.params;
    const draft = await Draft.findById(id);
    
    if (!draft) {
      return res.status(404).json({ success: false, error: 'Draft tidak ditemukan' });
    }
    
    // Generate PDF
    const pdfBuffer = await generatePDFBuffer(
      draft.content,
      draft.keyword,
      draft.articles
    );
    
    // Set header untuk download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=skripsi_${draft.keyword.replace(/\s/g, '_')}.pdf`);
    res.setHeader('Content-Length', pdfBuffer.length);
    
    res.send(pdfBuffer);
    
  } catch (error) {
    console.error('PDF Download Error:', error);
    res.status(500).json({ success: false, error: 'Gagal generate PDF' });
  }
};

// Export fungsi baru
export { generateFullDraft, getDraftHistory, getDraftById, downloadPDF };

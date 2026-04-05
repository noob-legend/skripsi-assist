// server/services/aiService.js
import axios from 'axios';
import env from 'dotenv';

env.config();

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const API_KEY = process.env.DEEPSEEK_API_KEY;

async function callDeepSeek(prompt, maxTokens = 2000) {
  try {
    console.log('📤 Sending to DeepSeek API...');
    
    const response = await axios.post(
      DEEPSEEK_API_URL,
      {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'Anda adalah asisten akademik yang membantu mahasiswa menulis skripsi. Gunakan bahasa Indonesia formal dan akademik.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: maxTokens,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 120000, // 120 detik timeout (sama seperti project donat)
      }
    );

    console.log('✅ DeepSeek API success');
    return response.data.choices[0].message.content.trim();
    
  } catch (error) {
    console.error('❌ DeepSeek API Error:');
    
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 401) {
        console.error('\n🔐 401 Unauthorized - Cek API Key di .env');
        console.error('API Key yang digunakan:', API_KEY?.substring(0, 15) + '...');
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error('Timeout - Coba lagi nanti');
    } else {
      console.error('Error:', error.message);
    }
    
    // Fallback response (sama seperti project donat)
    return 'Maaf kak, sedang ada gangguan pada server 🙏 Silakan coba lagi sebentar ya.';
  }
}

// Fungsi generateBab1, generateBab2, generateBab3
async function generateBab1(keyword, topic, additionalInfo) {
  const prompt = `
Buatkan draft BAB 1 (Pendahuluan) untuk skripsi dengan spesifikasi:

TOPIK SKRIPSI:
- Keyword utama: ${keyword}
- Sub topik / variabel: ${topic || 'Tidak ada'}
- Informasi tambahan: ${additionalInfo || 'Tidak ada'}

STRUKTUR YANG HARUS DIHASILKAN:

1. LATAR BELAKANG (minimal 300 kata)
   - Jelaskan fenomena atau masalah yang relevan
   - Sertakan data atau fakta pendukung
   - Identifikasi gap penelitian

2. RUMUSAN MASALAH (3-5 poin dalam bentuk kalimat tanya)

3. TUJUAN PENELITIAN (sesuai rumusan masalah)

4. MANFAAT PENELITIAN
   - Manfaat Teoritis
   - Manfaat Praktis

Gunakan bahasa Indonesia formal dan akademik.
`;

  return await callDeepSeek(prompt, 2500);
}

async function generateBab2(keyword, topic, additionalInfo) {
  const prompt = `
Buatkan draft BAB 2 (Tinjauan Pustaka) untuk skripsi dengan spesifikasi:

TOPIK SKRIPSI:
- Keyword utama: ${keyword}
- Sub topik / variabel: ${topic || 'Tidak ada'}

STRUKTUR YANG HARUS DIHASILKAN:

1. KAJIAN TEORI (minimal 3 teori utama)
2. PENELITIAN TERDAHULU (minimal 5 penelitian)
3. KERANGKA BERPIKIR
4. HIPOTESIS (jika penelitian kuantitatif)

Gunakan bahasa Indonesia formal.
`;

  return await callDeepSeek(prompt, 3000);
}

async function generateBab3(keyword, topic, additionalInfo) {
  const prompt = `
Buatkan draft BAB 3 (Metode Penelitian) untuk skripsi dengan spesifikasi:

TOPIK SKRIPSI:
- Keyword utama: ${keyword}

STRUKTUR YANG HARUS DIHASILKAN:

1. JENIS PENELITIAN
2. POPULASI DAN SAMPEL
3. TEKNIK PENGUMPULAN DATA
4. INSTRUMEN PENELITIAN
5. TEKNIK ANALISIS DATA

Gunakan bahasa Indonesia formal.
`;

  return await callDeepSeek(prompt, 2500);
}

export { generateBab1, generateBab2, generateBab3 };
# 🎓 SkripsiAssist - AI-Powered Research Assistant

**SkripsiAssist** adalah aplikasi web yang membantu mahasiswa tingkat akhir dalam menyusun skripsi. Aplikasi ini menggunakan AI untuk **mengenerate draft BAB 1-3** dan **mencari referensi akademik** dari jurnal terpercaya.

> ⚠️ **Disclaimer**: Aplikasi ini adalah **alat bantu riset**, BUKAN jasa pembuatan skripsi instan. Hasil generate adalah draft awal yang WAJIB dikembangkan, diparafrase, dan disesuaikan dengan penelitian masing-masing.

---

## ✨ Fitur Utama

| Fitur                            | Keterangan                                                                    |
| -------------------------------- | ----------------------------------------------------------------------------- |
| 🤖 **AI Generate BAB 1-3**       | Generate draft Pendahuluan, Tinjauan Pustaka, dan Metode Penelitian           |
| 📚 **20+ Referensi Relevan**     | Pencarian artikel otomatis dari **OpenAlex** (database jurnal global)         |
| 📄 **Download PDF**              | Hasil generate bisa didownload dalam format PDF dengan margin standar skripsi |
| 🎨 **Rata Kanan-Kiri (Justify)** | Format teks seperti skripsi sungguhan                                         |
| 📱 **Responsive Design**         | Bisa diakses dari HP, tablet, atau laptop                                     |
| 💬 **Konsultasi WhatsApp**       | Bantuan langsung via WhatsApp                                                 |

---

## 🛠️ Tech Stack

### Frontend

- **React 18** + Vite
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP Client

### Backend

- **Node.js** + Express
- **MongoDB** + Mongoose
- **JWT** - Authentication (opsional)
- **Joi** - Validasi
- **Jest** - Testing

### APIs

- **OpenAlex** - Pencarian artikel/jurnal
- **DeepSeek** - AI generate konten

### PDF Generation

- **PDFKit** - Generate PDF dengan format rapi

---

## 📁 Struktur Folder

skripsi-assist/
├── client/ # Frontend React + Vite
│ ├── src/
│ │ ├── components/ # Komponen reusable
│ │ ├── pages/ # Halaman (Home, Generator, Tutorial, About)
│ │ ├── contexts/ # Context API
│ │ └── utils/ # Helper functions
│ └── package.json
│
├── server/ # Backend Express
│ ├── config/ # Konfigurasi (database, cloudinary)
│ ├── models/ # Mongoose models
│ ├── controllers/ # Logic handler
│ ├── routes/ # API endpoints
│ ├── services/ # Business logic (OpenAlex, AI, PDF)
│ ├── middleware/ # Auth, error handler
│ └── package.json
│
├── .env # Environment variables
├── .gitignore # Git ignore
└── README.md # Dokumentasi

text

---

## 🚀 Cara Menjalankan

### Prasyarat

- Node.js (v18 atau lebih baru)
- MongoDB (Atlas atau lokal)
- API Key DeepSeek (https://platform.deepseek.com)
- API Key OpenAlex (gratis: https://openalex.org)

### 1. Clone Repository

````bash
git clone https://github.com/username/skripsi-assist.git
cd skripsi-assist
2. Setup Backend
bash
cd server
npm install
cp .env.example .env  # Isi dengan API key dan database URI
npm run dev
3. Setup Frontend
bash
cd client
npm install
npm run dev
4. Buka Aplikasi
Buka browser di http://localhost:5173

📝 Environment Variables (.env)
Backend (server/.env)
env
# Server
PORT=5000

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/skripsi-assist

# APIs
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENALEX_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# JWT (opsional)
JWT_SECRET=your_jwt_secret_key
📸 Screenshot
Halaman	Tampilan
Beranda	Form input keyword
Generator	Hasil generate BAB 1-3
PDF	Download draft skripsi
🎯 Contoh Penggunaan
Masukkan keyword skripsi, misal: "Pengaruh media sosial terhadap kesehatan mental remaja"

Klik tombol Generate

Tunggu 30-60 detik (AI sedang bekerja)

Hasil generate muncul:

BAB 1 - Pendahuluan (latar belakang, rumusan masalah, tujuan, manfaat)

BAB 2 - Tinjauan Pustaka (teori, penelitian terdahulu, kerangka berpikir)

BAB 3 - Metode Penelitian (jenis penelitian, populasi, sampel, analisis data)

20+ Artikel Referensi dari jurnal terpercaya

Klik Download PDF untuk menyimpan draft

📄 Contoh Hasil PDF
Margin: 3.5cm kiri, 2.5cm kanan

Font: Times New Roman / Helvetica

Spasi: 1.5

Rata kanan-kiri (justify)

Nomor halaman otomatis

🤝 Kontribusi
Pull request dipersilakan. Untuk perubahan besar, buka issue dulu untuk diskusi.

📞 Kontak
WhatsApp: Klik di sini

Email: support@skripsiassist.com

⚠️ Disclaimer Penting
SkripsiAssist adalah alat bantu riset, BUKAN jasa pembuatan skripsi instan. Hasil generate adalah draft awal yang WAJIB:

Dikembangkan lebih lanjut

Diparafrase dengan kata-kata sendiri

Disesuaikan dengan penelitian masing-masing

Dikonsultasikan dengan dosen pembimbing

Plagiarisme adalah pelanggaran akademik. Gunakan alat ini secara bijak dan bertanggung jawab.

📜 License
MIT © 2024 SkripsiAssist

🙏 Acknowledgements
OpenAlex - Free scholarly metadata API

DeepSeek - AI language model

PDFKit - PDF generation library

Tailwind CSS - Utility-first CSS framework

text

---

## 📁 Struktur File Setelah Ditambahkan
skripsi-assist/
├── client/
├── server/
├── .gitignore ✅ Baru dibuat
├── README.md ✅ Baru dibuat
└── .env.example (opsional, buat template .env)

text

---

## 💡 Tips Tambahan

Buat juga file `.env.example` sebagai template:

```env
# .env.example
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/skripsi-assist
DEEPSEEK_API_KEY=your_deepseek_api_key_here
OPENALEX_API_KEY=your_openalex_api_key_here
JWT_SECRET=your_jwt_secret_key_here
````

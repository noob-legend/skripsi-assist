// src/pages/TutorialPage.jsx
import { 
  BookOpen, 
  Video, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  Download,
  ExternalLink,
  Search,
  Edit3,
  Users,
  Clock,
  MessageCircle
} from 'lucide-react';

export function TutorialPage() {
  const tutorials = [
    {
      id: 1,
      title: 'Panduan Menggunakan Generator',
      duration: '5 menit',
      type: 'text',
      icon: FileText,
      content: [
        'Masukkan topik skripsi di form generator',
        'Klik tombol "Generate" dan tunggu 2-3 menit',
        'Draft BAB 1-3 akan muncul beserta 20 artikel referensi',
        'Download PDF draft dan baca artikel referensi',
        'Kembangkan draft sesuai panduan di bawah'
      ]
    },
    {
      id: 2,
      title: 'Cara Mengembangkan Draft',
      duration: '15 menit',
      type: 'text',
      icon: Edit3,
      content: [
        'Baca draft dari awal sampai akhir',
        'Tambah data spesifik (tahun, lokasi, angka)',
        'Sesuaikan dengan konteks penelitianmu',
        'Cari jurnal tambahan dari referensi yang diberikan',
        'Parafrase agar tidak plagiat'
      ]
    },
    {
      id: 3,
      title: 'Tips Menghindari Plagiarisme',
      duration: '10 menit',
      type: 'text',
      icon: Search,
      content: [
        'Gunakan tools pengecek plagiarisme (Turnitin, Grammarly)',
        'Target similarity score di bawah 25%',
        'Jangan copy-paste langsung dari jurnal',
        'Tulis ulang dengan kata-kata sendiri',
        'Selalu sitasi sumber yang kamu gunakan'
      ]
    },
    {
      id: 4,
      title: 'Persiapan Konsultasi dengan Dosen',
      duration: '10 menit',
      type: 'text',
      icon: Users,
      content: [
        'Siapkan draft yang sudah dikembangkan',
        'Buat daftar pertanyaan spesifik',
        'Tunjukkan daftar pustaka yang sudah kamu kumpulkan',
        'Siapkan instrumen penelitian (kuesioner/panduan wawancara)',
        'Catat semua masukan dari dosen'
      ]
    }
  ];

  return (
    <div className="container-custom py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Tutorial & Panduan
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Pelajari cara menggunakan SkripsiAssist dan tips menyusun skripsi yang baik
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {tutorials.map((tutorial) => {
            const Icon = tutorial.icon;
            return (
              <div key={tutorial.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon size={24} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {tutorial.title}
                      </h3>
                      <span className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock size={14} />
                        {tutorial.duration}
                      </span>
                    </div>
                    <ul className="space-y-2 mt-4">
                      {tutorial.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Download Card */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
            <FileText size={32} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Download Panduan PDF</h3>
            <p className="text-blue-100 text-sm mb-4">
              Dapatkan panduan lengkap dalam format PDF untuk dibaca offline
            </p>
            <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2">
              <Download size={18} />
              Download PDF
            </button>
          </div>

          {/* FAQ Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Pertanyaan Umum</h3>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-gray-700">Apakah ini joki skripsi?</p>
                <p className="text-sm text-gray-500 mt-1">
                  Tidak. Kami hanya membantu riset dan generate draft awal. 
                  Skripsi final tetap harus dikerjakan sendiri.
                </p>
              </div>
              <div>
                <p className="font-medium text-gray-700">Berapa biayanya?</p>
                <p className="text-sm text-gray-500 mt-1">
                  Generate draft GRATIS. Konsultasi via WA berbayar sesuai paket.
                </p>
              </div>
              <div>
                <p className="font-medium text-gray-700">Apakah hasilnya plagiat?</p>
                <p className="text-sm text-gray-500 mt-1">
                  Draft bersifat generik dan harus dikembangkan. 
                  Kami sarankan cek plagiarisme setelah mengembangkan draft.
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <MessageCircle size={28} className="text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-1">Butuh Bantuan?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Konsultasi langsung via WhatsApp
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%2C%20saya%20butuh%20bantuan%20skripsi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <MessageCircle size={18} />
              Chat via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
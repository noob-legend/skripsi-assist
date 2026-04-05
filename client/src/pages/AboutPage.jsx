// src/pages/AboutPage.jsx
import { Sparkles, Shield, Users, Heart, BookOpen, Target, AlertCircle } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="container-custom py-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Tentang SkripsiAssist
        </h1>
        <p className="text-gray-600 text-lg">
          Platform yang membantu mahasiswa tingkat akhir menyusun skripsi 
          dengan lebih mudah dan terarah.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-blue-50 rounded-xl p-8">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
            <Target size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Visi</h3>
          <p className="text-gray-600">
            Menjadi platform riset akademik terpercaya yang membantu mahasiswa 
            Indonesia menyelesaikan skripsi tepat waktu.
          </p>
        </div>
        <div className="bg-indigo-50 rounded-xl p-8">
          <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
            <Heart size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Misi</h3>
          <p className="text-gray-600">
            Memberikan akses mudah ke referensi akademik dan alat bantu riset 
            yang etis dan terjangkau untuk semua mahasiswa.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
          Nilai Kami
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={28} className="text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Etis & Legal</h3>
            <p className="text-sm text-gray-500">
              Kami mendukung integritas akademik, bukan plagiarisme atau joki skripsi.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} className="text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Referensi Berkualitas</h3>
            <p className="text-sm text-gray-500">
              Artikel dari jurnal terindeks dan sumber terpercaya.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={28} className="text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Dukungan Langsung</h3>
            <p className="text-sm text-gray-500">
              Konsultasi via WhatsApp untuk bimbingan personal.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-800 mb-1">Disclaimer Penting</h4>
            <p className="text-sm text-yellow-700">
              SkripsiAssist adalah alat bantu riset, BUKAN jasa pembuatan skripsi instan. 
              Hasil generate adalah draft awal yang WAJIB dikembangkan, diparafrase, 
              dan disesuaikan dengan penelitian masing-masing. 
              Penggunaan akhir sepenuhnya tanggung jawab pengguna.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
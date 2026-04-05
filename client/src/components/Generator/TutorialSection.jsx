// src/components/Generator/TutorialSection.jsx
import { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageCircle,
  Download,
  Search,
  Edit3,
  Bookmark,
  Users
} from 'lucide-react';

export function TutorialSection() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
    }
  };

  const tutorialSteps = [
    {
      id: 'step1',
      title: '📝 Langkah 1: Pahami Draft Hasil Generate',
      icon: FileText,
      content: {
        description: 'Draft yang dihasilkan adalah KERANGKA AWAL, BUKAN skripsi final. Kamu perlu mengembangkannya.',
        tips: [
          'Baca seluruh draft dari BAB 1 sampai BAB 3',
          'Tandai bagian yang sesuai dengan penelitianmu',
          'Catat bagian yang perlu ditambah atau dikurangi',
          'Jangan langsung copy-paste! Ini hanya inspirasi'
        ],
        warning: 'Draft ini bersifat GENERIK. Kamu harus menyesuaikan dengan konteks penelitianmu yang spesifik.'
      }
    },
    {
      id: 'step2',
      title: '📚 Langkah 2: Baca 20 Artikel Referensi',
      icon: BookOpen,
      content: {
        description: '20 artikel yang kami sediakan adalah sumber utama draft. Baca minimal 5-10 artikel yang paling relevan.',
        tips: [
          'Fokus pada artikel dengan jumlah sitasi tinggi',
          'Baca abstrak dulu, baru full-text jika perlu',
          'Catat poin-poin penting dari setiap artikel',
          'Cari gap penelitian (apa yang belum diteliti)'
        ],
        action: {
          text: 'Lihat 20 Artikel Referensi',
          link: '#articles-list'
        }
      }
    },
    {
      id: 'step3',
      title: '✍️ Langkah 3: Kembangkan Setiap BAB',
      icon: Edit3,
      content: {
        description: 'Gunakan template berikut untuk mengembangkan setiap BAB:',
        babTemplate: {
          bab1: {
            title: 'BAB 1 - Pendahuluan',
            sections: [
              'Latar Belakang: Tambah data spesifik (tahun, lokasi, angka)',
              'Rumusan Masalah: Sesuaikan dengan konteks penelitianmu',
              'Tujuan Penelitian: Harus menjawab rumusan masalah',
              'Manfaat Penelitian: Teoritis dan praktis'
            ]
          },
          bab2: {
            title: 'BAB 2 - Tinjauan Pustaka',
            sections: [
              'Kajian Teori: Pilih 3-5 teori yang paling relevan',
              'Penelitian Terdahulu: Buat tabel mapping penelitian',
              'Kerangka Berpikir: Buat diagram alur penelitian',
              'Hipotesis: Untuk penelitian kuantitatif'
            ]
          },
          bab3: {
            title: 'BAB 3 - Metode Penelitian',
            sections: [
              'Jenis Penelitian: Kuantitatif/Kualitatif/Mixed Method',
              'Populasi dan Sampel: Berapa responden?',
              'Teknik Pengumpulan Data: Kuesioner/wawancara/dokumentasi',
              'Instrumen Penelitian: Kisi-kisi kuesioner',
              'Teknik Analisis Data: Regresi/korelasi/deskriptif'
            ]
          }
        }
      }
    },
    {
      id: 'step4',
      title: '🔍 Langkah 4: Cek Plagiarisme & Parafrase',
      icon: Search,
      content: {
        description: 'Pastikan skripsimu bebas dari plagiarisme. Gunakan tools berikut:',
        tools: [
          { name: 'Turnitin', url: 'https://www.turnitin.com', note: 'Berbayar, via kampus biasanya gratis' },
          { name: 'Grammarly', url: 'https://www.grammarly.com/plagiarism-checker', note: 'Free & Paid' },
          { name: 'Quillbot', url: 'https://quillbot.com', note: 'Untuk bantu parafrase' },
          { name: 'SmallSEOTools', url: 'https://smallseotools.com/plagiarism-checker/', note: 'Free limited' }
        ],
        tips: [
          'Target similarity < 25% untuk skripsi S1',
          'Jangan hanya ganti sinonim, ubah struktur kalimat',
          'Tetap sitasi sumber yang kamu pakai'
        ]
      }
    },
    {
      id: 'step5',
      title: '💬 Langkah 5: Konsultasi dengan Dosen Pembimbing',
      icon: Users,
      content: {
        description: 'Setelah draft siap, konsultasikan ke dosen pembimbing.',
        tips: [
          'Siapkan pertanyaan spesifik (jangan hanya "bagaimana Bu?")',
          'Tunjukkan draft yang sudah kamu kembangkan',
          'Catat semua masukan dari dosen',
          'Revisi sesuai arahan'
        ],
        checklist: [
          '✅ Draft BAB 1-3 sudah dikembangkan',
          '✅ Daftar pustaka lengkap (minimal 20 referensi)',
          '✅ Instrumen penelitian siap (kuesioner/panduan wawancara)',
          '✅ Jadwal penelitian sudah disusun'
        ]
      }
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <BookOpen size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">
              Tutorial Penyusunan Skripsi (BAB 1-3)
            </h3>
            <p className="text-blue-100 text-sm mt-1">
              Panduan lengkap mengembangkan draft menjadi skripsi yang siap bimbingan
            </p>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-blue-50 px-6 py-3 border-b border-blue-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-700 font-medium">📋 5 Langkah Mudah</span>
          <span className="text-blue-600">✨ Ikuti urutan di bawah ini</span>
        </div>
      </div>

      {/* Tutorial Steps */}
      <div className="divide-y divide-gray-100">
        {tutorialSteps.map((step, idx) => {
          const Icon = step.icon;
          const isExpanded = expandedSection === step.id;
          
          return (
            <div key={step.id} className="hover:bg-gray-50 transition">
              {/* Step Header (Clickable) */}
              <button
                onClick={() => toggleSection(step.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {step.content.description.substring(0, 80)}...
                    </p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp size={20} className="text-gray-400" />
                ) : (
                  <ChevronDown size={20} className="text-gray-400" />
                )}
              </button>

              {/* Step Content (Expandable) */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50/50">
                  {/* Tips List */}
                  {step.content.tips && (
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-600" />
                        Tips Penting:
                      </h5>
                      <ul className="space-y-1 ml-6">
                        {step.content.tips.map((tip, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="text-blue-500">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Warning (khusus step 1) */}
                  {step.content.warning && (
                    <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
                      <AlertCircle size={18} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-yellow-800">{step.content.warning}</p>
                    </div>
                  )}

                  {/* BAB Template (khusus step 3) */}
                  {step.content.babTemplate && (
                    <div className="mb-4 space-y-4">
                      {Object.values(step.content.babTemplate).map((bab, i) => (
                        <div key={i} className="bg-white rounded-lg p-4 border border-gray-200">
                          <h5 className="font-medium text-blue-700 mb-2">{bab.title}</h5>
                          <ul className="space-y-1 ml-4">
                            {bab.sections.map((section, j) => (
                              <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                                <span className="text-green-500">✓</span>
                                {section}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tools List (khusus step 4) */}
                  {step.content.tools && (
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <Search size={16} className="text-purple-600" />
                        Tools yang Bisa Digunakan:
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {step.content.tools.map((tool, i) => (
                          <a
                            key={i}
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition group"
                          >
                            <div>
                              <span className="font-medium text-gray-700 text-sm">{tool.name}</span>
                              <p className="text-xs text-gray-400">{tool.note}</p>
                            </div>
                            <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-500" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Checklist (khusus step 5) */}
                  {step.content.checklist && (
                    <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4">
                      <h5 className="font-medium text-green-800 mb-2 flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-600" />
                        Checklist Sebelum Konsultasi:
                      </h5>
                      <ul className="space-y-1 ml-4">
                        {step.content.checklist.map((item, i) => (
                          <li key={i} className="text-green-700 text-sm">{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Button (khusus step 2) */}
                  {step.content.action && (
                    <a
                      href={step.content.action.link}
                      className="inline-flex items-center gap-2 mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      {step.content.action.text}
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer with Download PDF Tutorial */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FileText size={16} />
          <span>Butuh panduan offline? Download versi PDF</span>
        </div>
        <button 
          onClick={() => alert('Download PDF tutorial akan segera tersedia!')}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition text-sm"
        >
          <Download size={16} />
          Download Tutorial PDF
        </button>
      </div>
    </div>
  );
}
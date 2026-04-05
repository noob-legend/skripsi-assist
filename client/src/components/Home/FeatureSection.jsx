// src/components/Home/FeatureSection.jsx
import { Zap, BookOpen, FileText, MessageCircle, Download, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Generate Cepat',
    description: 'Dapatkan draft BAB 1-3 dalam waktu kurang dari 5 menit.',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: BookOpen,
    title: '20+ Referensi',
    description: 'Artikel dari jurnal terpercaya yang relevan dengan topikmu.',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: FileText,
    title: 'Format Rapi',
    description: 'Margin, font, dan spasi sesuai standar skripsi.',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Download,
    title: 'Download PDF',
    description: 'Simpan draft dalam format PDF yang siap diedit.',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: MessageCircle,
    title: 'Konsultasi WA',
    description: 'Bantuan langsung via WhatsApp untuk penyusunan skripsi.',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Shield,
    title: '100% Etis',
    description: 'Bukan joki skripsi. Kami bantu riset, bukan menggantikan.',
    color: 'bg-red-100 text-red-600'
  }
];

export function FeatureSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Fitur Unggulan
          </h2>
          <p className="text-gray-600">
            Semua yang kamu butuhkan untuk memulai skripsimu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
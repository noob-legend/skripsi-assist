// src/components/Home/HowItWorks.jsx
import { Search, Sparkles, Download, BookOpen, MessageCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: '1. Masukkan Topik',
    description: 'Tulis judul atau topik skripsimu di form generator.'
  },
  {
    icon: Sparkles,
    title: '2. AI Generate',
    description: 'Kami generate draft BAB 1-3 + 20 artikel referensi.'
  },
  {
    icon: Download,
    title: '3. Download Draft',
    description: 'Dapatkan file PDF dengan format rapi siap edit.'
  },
  {
    icon: BookOpen,
    title: '4. Baca Referensi',
    description: 'Pelajari 20 artikel jurnal yang relevan.'
  },
  {
    icon: MessageCircle,
    title: '5. Konsultasi',
    description: 'Hubungi kami via WA untuk bantuan penyusunan.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Cara Kerja
          </h2>
          <p className="text-gray-600">
            Hanya 5 langkah mudah untuk memulai skripsimu
          </p>
        </div>

        <div className="relative">
          {/* Garis penghubung (untuk desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-blue-200 -translate-y-1/2 z-0"></div>
          
          <div className="relative z-10 grid lg:grid-cols-5 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-2 border-blue-100">
                    <Icon size={28} className="text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
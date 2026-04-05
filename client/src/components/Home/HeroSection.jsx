// src/components/Home/HeroSection.jsx
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Users, FileText, BookOpen } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
            <Zap size={16} className="mr-2" />
            AI-Powered Research Assistant
          </div>
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Generate Draft Skripsi{' '}
            <span className="text-blue-600">BAB 1-3</span>
            <br />
            dalam 5 Menit
          </h1>
          
          {/* Description */}
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Dapatkan draft awal, 20+ referensi relevan, dan panduan penyusunan skripsi.
            Bukan joki skripsi — tapi asisten riset yang membantumu memulai.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/generator"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Mulai Gratis
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/tutorial"
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Lihat Tutorial
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-3">
              <FileText className="text-blue-600" size={28} />
              <div className="text-left">
                <div className="font-bold text-2xl">BAB 1-3</div>
                <div className="text-gray-500 text-sm">Lengkap</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <BookOpen className="text-blue-600" size={28} />
              <div className="text-left">
                <div className="font-bold text-2xl">20+</div>
                <div className="text-gray-500 text-sm">Referensi</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Users className="text-blue-600" size={28} />
              <div className="text-left">
                <div className="font-bold text-2xl">Konsultasi</div>
                <div className="text-gray-500 text-sm">Via WhatsApp</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
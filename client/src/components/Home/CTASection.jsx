// src/components/Home/CTASection.jsx
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Siap Memulai Skripsimu?
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Dapatkan draft BAB 1-3 + 20 referensi dalam 5 menit. Gratis!
        </p>
        <Link
          to="/generator"
          className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          <Sparkles size={20} />
          Generate Sekarang
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
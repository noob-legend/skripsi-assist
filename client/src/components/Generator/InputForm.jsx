// src/components/Generator/InputForm.jsx
import { useState } from 'react';
import { Send, Loader2, Settings } from 'lucide-react';

export function InputForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    keyword: '',
    topic: '',
    additionalInfo: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.keyword.trim()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Settings size={20} className="text-blue-600" />
        Pengaturan Generator
      </h2>
      
      <div className="space-y-4">
        {/* Keyword Utama */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Keyword Utama <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.keyword}
            onChange={(e) => setFormData({...formData, keyword: e.target.value})}
            placeholder="Contoh: pengaruh media sosial terhadap kesehatan mental remaja"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Masukkan topik skripsi yang ingin kamu generate
          </p>
        </div>
        
        {/* Sub Topik (Opsional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sub Topik / Variabel (Opsional)
          </label>
          <input
            type="text"
            value={formData.topic}
            onChange={(e) => setFormData({...formData, topic: e.target.value})}
            placeholder="Contoh: Instagram, kecemasan, remaja usia 15-18 tahun"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
        
        {/* Informasi Tambahan */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Informasi Tambahan (Opsional)
          </label>
          <textarea
            value={formData.additionalInfo}
            onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
            placeholder="Contoh: penelitian kuantitatif, target mahasiswa, lokasi penelitian Jakarta"
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !formData.keyword.trim()}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Sedang Generate...
            </>
          ) : (
            <>
              <Send size={20} />
              Generate Draft Skripsi
            </>
          )}
        </button>
      </div>
    </form>
  );
}
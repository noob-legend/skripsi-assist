// client/src/pages/GeneratorPage.jsx
import { useState } from 'react';
import axios from 'axios';
import { FileText } from 'lucide-react';
import { InputForm } from '../components/Generator/InputForm';
import { ResultView } from '../components/Generator/ResultView';
import { ArticlesList } from '../components/Generator/ArticlesList';
import { TutorialSection } from '../components/Generator/TutorialSection';
import { WhatsAppButton } from '../components/Common/WhatsAppButton';
import { LoadingSpinner } from '../components/Common/LoadingSpinner';

const API_URL = 'http://localhost:5000/api';

export function GeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [articles, setArticles] = useState([]);
  const [draftId, setDraftId] = useState(null);

  const handleGenerate = async (formData) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_URL}/generate`, {
        keyword: formData.keyword,
        topic: formData.topic,
        additionalInfo: formData.additionalInfo
      });
      
      if (response.data.success) {
        setResult(response.data.content);
        setArticles(response.data.articles);
        // 🔥 PERUBAHAN: Gunakan draftId, BUKAN sessionId
        setDraftId(response.data.draftId);
      } else {
        alert(response.data.error);
      }
    } catch (error) {
      alert('Gagal generate: ' + (error.response?.data?.error || error.message));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!draftId) {
      alert('Tidak ada draft untuk didownload');
      return;
    }
    
    try {
      // 🔥 PERUBAHAN: Gunakan draftId untuk download
      const response = await axios.get(`${API_URL}/download/${draftId}`, {
        responseType: 'blob'
      });
      
      // Buat link download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'skripsi_draft.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Gagal download PDF: ' + error.message);
    }
  };

  return (
    <div className="container-custom py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Generate Draft Skripsi
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Masukkan topik skripsimu, kami akan generate draft BAB 1-3 
          lengkap dengan referensi dari jurnal terpercaya.
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-1">
          <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
          
          {/* WhatsApp Button */}
          <div className="mt-6">
            <WhatsAppButton />
          </div>
        </div>
        
        {/* Right Column - Results */}
        <div className="lg:col-span-2 space-y-8">
          {isLoading && (
            <div className="bg-white rounded-xl shadow-lg p-12">
              <LoadingSpinner message="Sedang generate draft skripsi..." />
            </div>
          )}
          
          {result && !isLoading && (
            <>
              <ResultView content={result} onDownload={handleDownload} />
              <ArticlesList articles={articles} />
              <TutorialSection />
            </>
          )}
          
          {!result && !isLoading && (
            <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
              <FileText size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Belum Ada Hasil Generate
              </h3>
              <p className="text-gray-500">
                Isi form di samping untuk mulai generate draft skripsi BAB 1-3
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
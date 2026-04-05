// src/components/Generator/ResultView.jsx
import { useState } from 'react';
import { Download, Copy, Check, Eye, FileText } from 'lucide-react';

export function ResultView({ content, onDownload }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('bab1');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'bab1', label: 'BAB I - Pendahuluan' },
    { id: 'bab2', label: 'BAB II - Tinjauan Pustaka' },
    { id: 'bab3', label: 'BAB III - Metode Penelitian' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText size={20} className="text-blue-600" />
            Hasil Generate Draft
          </h3>
          
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 transition"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Tersalin!' : 'Salin Teks'}
            </button>
            
            <button
              onClick={onDownload}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <Download size={18} />
              Download PDF
            </button>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200 px-6">
        <div className="flex gap-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 max-h-[600px] overflow-y-auto">
        <div className="prose prose-sm max-w-none">
          <div className="whitespace-pre-wrap font-times text-justify leading-relaxed">
            {content[activeTab]}
          </div>
        </div>
      </div>
    </div>
  );
}

// src/components/Generator/ArticlesList.jsx
import { useState } from 'react';
import { ExternalLink, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

export function ArticlesList({ articles }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayArticles = isExpanded ? articles : articles.slice(0, 5);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <BookOpen size={20} className="text-blue-600" />
          20 Artikel Referensi
        </h3>
        <span className="text-sm text-gray-500">
          Sumber dari OpenAlex
        </span>
      </div>
      
      <div className="space-y-3">
        {displayArticles.map((article, idx) => (
          <div key={idx} className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{article.title}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {article.authors} • {article.year} • {article.journal}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Disitasi {article.citedBy} kali • {article.isOpenAccess ? '✅ Open Access' : '🔒 Berbayar'}
                </p>
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 ml-4"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        ))}
      </div>
      
      {articles.length > 5 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
        >
          {isExpanded ? (
            <>Tampilkan Lebih Sedikit <ChevronUp size={16} /></>
          ) : (
            <>Tampilkan Semua ({articles.length} artikel) <ChevronDown size={16} /></>
          )}
        </button>
      )}
    </div>
  );
}
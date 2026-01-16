import React from 'react';
import { useData } from '../context/DataContext';
import { FileText, Download } from 'lucide-react';

const Documents: React.FC = () => {
  const { documents } = useData();

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b py-12 mb-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Área de Documentación</h1>
          <p className="text-gray-500 mt-2">Normativas, circulares y calendarios oficiales para descargar.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {documents.length > 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
            {documents.map((doc) => (
              <div key={doc.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 text-red-600 p-3 rounded-lg">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 group-hover:text-sanjuan-600 transition-colors">{doc.title}</h3>
                    <div className="flex gap-2 text-xs text-gray-500 mt-1">
                      <span className="bg-gray-100 px-2 py-0.5 rounded">{doc.category}</span>
                      <span>{doc.date}</span>
                    </div>
                  </div>
                </div>
                <a 
                  href={doc.url} 
                  className="p-2 text-gray-400 hover:text-sanjuan-600 hover:bg-sanjuan-50 rounded-full transition-all"
                  title="Descargar"
                  onClick={(e) => e.preventDefault()} // Prevent actual navigation for demo
                >
                  <Download size={20} />
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-500">No hay documentos disponibles en este momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;

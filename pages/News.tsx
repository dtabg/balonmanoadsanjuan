import React from 'react';
import { useData } from '../context/DataContext';
import { Calendar, Tag, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const News: React.FC = () => {
  const { news } = useData();
  const { id } = useParams();

  // Detail View
  if (id) {
    const item = news.find(n => n.id === id);
    if (!item) {
      return (
        <div className="min-h-screen bg-gray-50 pt-20 text-center">
            <h2 className="text-xl font-bold text-gray-700">Noticia no encontrada</h2>
            <Link to="/news" className="text-sanjuan-600 hover:underline mt-4 block">Volver a Noticias</Link>
        </div>
      );
    }

    return (
      <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
        <div className="bg-white shadow-sm border-b border-gray-200">
             <div className="max-w-4xl mx-auto px-4 py-8">
                <Link to="/news" className="inline-flex items-center text-sanjuan-600 font-bold mb-4 hover:underline">
                    <ArrowLeft size={20} className="mr-2"/> Volver a Noticias
                </Link>
             </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 py-8">
            <article className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-64 md:h-[450px] object-cover" />
                <div className="p-8 md:p-12">
                    <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
                        <span className="flex items-center gap-1 text-gray-500"><Calendar size={16} /> {item.date}</span>
                        <span className="bg-sanjuan-100 text-sanjuan-700 px-3 py-1 rounded-full font-bold uppercase text-xs flex items-center gap-1">
                            <Tag size={14} /> {item.category}
                        </span>
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">{item.title}</h1>
                    
                    <div className="prose prose-lg text-gray-600 max-w-none">
                        <p className="lead font-medium text-gray-800 mb-6 text-xl">{item.excerpt}</p>
                        <div className="whitespace-pre-line">
                            {item.content}
                        </div>
                    </div>
                </div>
            </article>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      <div className="bg-sanjuan-700 py-12 text-center text-white mb-10">
        <h1 className="text-4xl font-bold mb-2">Noticias y Actualidad</h1>
        <p className="text-sanjuan-100">Mantente al día de todo lo que ocurre en la sección.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {news.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg shadow">
                <p className="text-gray-500">No hay noticias publicadas.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
                <article key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100">
                    <div className="h-56 overflow-hidden relative group">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute top-4 left-4">
                            <span className="bg-white/90 backdrop-blur text-sanjuan-700 px-3 py-1 rounded-md text-xs font-bold uppercase shadow-sm">
                                {item.category}
                            </span>
                        </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                            <Calendar size={14} /> {item.date}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-sanjuan-600 transition-colors">
                            <Link to={`/news/${item.id}`}>{item.title}</Link>
                        </h2>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{item.excerpt}</p>
                        <Link 
                            to={`/news/${item.id}`} 
                            className="inline-flex items-center text-sanjuan-600 font-bold hover:text-sanjuan-800 mt-auto group"
                        >
                            Leer más <ArrowRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </article>
            ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default News;
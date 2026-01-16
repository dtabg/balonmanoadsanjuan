import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Trash2, Plus, Image } from 'lucide-react';
import { NewsItem } from '../../types';

const AdminNews: React.FC = () => {
  const { news, addNews, deleteNews } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<NewsItem, 'id'>>({
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    image: 'https://picsum.photos/seed/handball/800/400',
    category: 'Club'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNews(formData);
    setIsFormOpen(false);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      image: 'https://picsum.photos/seed/new/800/400',
      category: 'Club'
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Noticias</h1>
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-sanjuan-600 hover:bg-sanjuan-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold"
        >
          <Plus size={18} /> {isFormOpen ? 'Cancelar' : 'Nueva Noticia'}
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-8 animate-fade-in">
          <h2 className="text-lg font-bold mb-4">Publicar Noticia</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full border rounded p-2">
                  <option value="Club">Club</option>
                  <option value="Partido">Partido</option>
                  <option value="Cantera">Cantera</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Resumen (Intro)</label>
              <textarea required rows={2} value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} className="w-full border rounded p-2"></textarea>
            </div>

             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contenido Completo</label>
              <textarea required rows={5} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full border rounded p-2"></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                 <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border rounded p-2" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">URL Imagen</label>
                 <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full border rounded p-2" />
              </div>
            </div>

            <div className="pt-4">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-bold">Publicar</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="p-4">Imagen</th>
              <th className="p-4">Título</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Categoría</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {news.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-4 w-20">
                  <img src={item.image} alt="" className="w-12 h-12 object-cover rounded" />
                </td>
                <td className="p-4 font-medium text-gray-900">{item.title}</td>
                <td className="p-4 text-gray-500">{item.date}</td>
                <td className="p-4">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{item.category}</span>
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => { if(window.confirm('¿Borrar noticia?')) deleteNews(item.id) }} 
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminNews;

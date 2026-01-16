import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Trash2, Plus, Edit2, Save } from 'lucide-react';
import { Match } from '../../types';

const AdminMatches: React.FC = () => {
  const { matches, addMatch, deleteMatch, updateMatch } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // State for new match
  const [formData, setFormData] = useState<Omit<Match, 'id'>>({
    homeTeam: '',
    awayTeam: '',
    date: new Date().toISOString().split('T')[0],
    time: '18:00',
    location: 'Polideportivo AD San Juan',
    competition: '1ª Nacional'
  });

  // Helper for quick score updates
  const [scores, setScores] = useState<{ [key: string]: { home: string, away: string } }>({});

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addMatch(formData);
    setIsFormOpen(false);
    setFormData({ ...formData, homeTeam: '', awayTeam: '' });
  };

  const handleScoreUpdate = (match: Match) => {
    const scoreData = scores[match.id];
    if (scoreData) {
        updateMatch({
            ...match,
            scoreHome: scoreData.home ? parseInt(scoreData.home) : undefined,
            scoreAway: scoreData.away ? parseInt(scoreData.away) : undefined
        });
        setEditingId(null);
    }
  };

  const handleScoreChange = (id: string, type: 'home' | 'away', value: string) => {
      setScores(prev => ({
          ...prev,
          [id]: { ...prev[id], [type]: value }
      }));
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Partidos</h1>
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-sanjuan-600 hover:bg-sanjuan-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold"
        >
          <Plus size={18} /> {isFormOpen ? 'Cancelar' : 'Nuevo Partido'}
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-8 animate-fade-in">
          <h2 className="text-lg font-bold mb-4">Añadir Partido al Calendario</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Local</label>
                <input required type="text" value={formData.homeTeam} onChange={e => setFormData({...formData, homeTeam: e.target.value})} className="w-full border rounded p-2" placeholder="Ej: AD San Juan" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Visitante</label>
                <input required type="text" value={formData.awayTeam} onChange={e => setFormData({...formData, awayTeam: e.target.value})} className="w-full border rounded p-2" placeholder="Ej: Anaitasuna" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                 <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border rounded p-2" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                 <input required type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full border rounded p-2" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Competición</label>
                 <input required type="text" value={formData.competition} onChange={e => setFormData({...formData, competition: e.target.value})} className="w-full border rounded p-2" />
               </div>
            </div>

            <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Lugar</label>
                 <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border rounded p-2" />
            </div>

            <div className="pt-4">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-bold">Guardar Partido</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="p-4">Fecha</th>
              <th className="p-4">Partido</th>
              <th className="p-4 text-center">Resultado</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {matches.map((match) => (
              <tr key={match.id} className="hover:bg-gray-50">
                <td className="p-4">
                    <div className="font-bold text-gray-900">{match.date}</div>
                    <div className="text-gray-500 text-xs">{match.time}</div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                      <span className="font-medium">{match.homeTeam}</span>
                      <span className="text-xs text-gray-400">vs</span>
                      <span className="font-medium">{match.awayTeam}</span>
                  </div>
                </td>
                <td className="p-4 text-center">
                    {editingId === match.id ? (
                        <div className="flex items-center justify-center gap-2">
                            <input 
                                type="number" 
                                className="w-12 border rounded text-center p-1" 
                                placeholder="Loc"
                                defaultValue={match.scoreHome}
                                onChange={(e) => handleScoreChange(match.id, 'home', e.target.value)}
                            />
                            <span>-</span>
                            <input 
                                type="number" 
                                className="w-12 border rounded text-center p-1" 
                                placeholder="Vis"
                                defaultValue={match.scoreAway}
                                onChange={(e) => handleScoreChange(match.id, 'away', e.target.value)}
                            />
                        </div>
                    ) : (
                        <div className="font-mono font-bold text-lg bg-gray-100 py-1 px-3 rounded inline-block">
                             {match.scoreHome !== undefined ? `${match.scoreHome} - ${match.scoreAway}` : 'vs'}
                        </div>
                    )}
                </td>
                <td className="p-4 text-right">
                  {editingId === match.id ? (
                      <button 
                        onClick={() => handleScoreUpdate(match)}
                        className="text-green-600 hover:text-green-800 p-2 mr-2"
                        title="Guardar Resultado"
                      >
                        <Save size={18} />
                      </button>
                  ) : (
                      <button 
                        onClick={() => setEditingId(match.id)}
                        className="text-blue-500 hover:text-blue-700 p-2 mr-2"
                        title="Editar Resultado"
                      >
                        <Edit2 size={18} />
                      </button>
                  )}
                  
                  <button 
                    onClick={() => { if(window.confirm('¿Borrar partido?')) deleteMatch(match.id) }} 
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

export default AdminMatches;

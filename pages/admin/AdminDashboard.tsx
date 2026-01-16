import React from 'react';
import { useData } from '../../context/DataContext';
import { Newspaper, Users, Trophy } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { news, teams, matches } = useData();

  const stats = [
    { label: 'Noticias Publicadas', value: news.length, icon: <Newspaper size={24} />, color: 'bg-blue-500' },
    { label: 'Equipos Activos', value: teams.length, icon: <Users size={24} />, color: 'bg-green-500' },
    { label: 'Partidos Registrados', value: matches.length, icon: <Trophy size={24} />, color: 'bg-yellow-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm p-6 flex items-center border border-gray-100">
            <div className={`p-4 rounded-lg text-white ${stat.color} mr-4`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Instrucciones del Panel</h2>
        <div className="prose text-sm text-gray-600">
          <p>Bienvenido al gestor de contenidos de la sección de balonmano. Desde aquí puedes:</p>
          <ul className="list-disc pl-5 space-y-2">
             <li><strong>Noticias:</strong> Añadir crónicas de partidos o comunicados oficiales.</li>
             <li><strong>Equipos:</strong> Gestionar las categorías y fichas de entrenadores.</li>
             <li><strong>Partidos:</strong> Actualizar el marcador de los partidos disputados y añadir nuevos encuentros al calendario.</li>
          </ul>
          <p className="mt-4 text-xs text-gray-400">
            Nota: Este es un entorno de demostración. Los datos se guardan en el almacenamiento local de tu navegador.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

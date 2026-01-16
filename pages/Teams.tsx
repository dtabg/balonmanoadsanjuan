import React from 'react';
import { useData } from '../context/DataContext';
import { User, Users, Shirt, Euro, Clock } from 'lucide-react';

const Teams: React.FC = () => {
  const { teams } = useData();

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      <div className="bg-sanjuan-700 py-12 text-center text-white mb-10">
        <h1 className="text-4xl font-bold mb-2">Nuestros Equipos</h1>
        <p className="text-sanjuan-100">Temporada 2024 / 2025</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 space-y-16">
        
        {/* Teams Grid */}
        <div>
          {teams.length === 0 ? (
             <div className="text-center py-20 bg-white rounded-lg shadow">
               <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
               <h3 className="text-lg font-medium text-gray-900">No hay equipos registrados</h3>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.map((team) => (
                <div key={team.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
                  <div className="relative h-48">
                    <img 
                      src={team.image} 
                      alt={team.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sanjuan-700 shadow-sm">
                      {team.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">{team.name}</h2>
                        <div className="flex items-center gap-2 text-gray-600 mb-4">
                            <User size={18} className="text-sanjuan-500" />
                            <span className="text-sm font-medium">Entrenador: {team.coach}</span>
                        </div>
                    </div>
                    
                    <button className="w-full py-2 bg-gray-50 text-sanjuan-600 font-bold text-sm hover:bg-sanjuan-600 hover:text-white transition-colors rounded">
                      Ver Ficha
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Grid: Schedules & Fees */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Schedules */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Clock className="text-sanjuan-600" /> Horarios de Entrenamiento
                </h2>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead>
                            <tr className="bg-gray-800 text-white">
                                <th className="p-2">Equipo</th>
                                <th className="p-2">Martes</th>
                                <th className="p-2">Miércoles</th>
                                <th className="p-2">Jueves</th>
                                <th className="p-2">Viernes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr>
                                <td className="p-3 font-bold bg-gray-50 text-left">Juvenil Fem.</td>
                                <td className="p-2 bg-orange-100">19:00 - 20:30</td>
                                <td className="p-2 bg-orange-100">19:00 - 20:30</td>
                                <td className="p-2"></td>
                                <td className="p-2 bg-orange-100">18:15 - 19:45</td>
                            </tr>
                            <tr>
                                <td className="p-3 font-bold bg-gray-50 text-left">Infantil Fem.</td>
                                <td className="p-2 bg-green-100">17:00 - 18:30 <br/><span className="text-xs text-gray-500">(17:15 Frontón)</span></td>
                                <td className="p-2"></td>
                                <td className="p-2 bg-orange-100">17:00 - 18:30 <br/><span className="text-xs text-gray-500">(17:15 Frontón)</span></td>
                                <td className="p-2"></td>
                            </tr>
                            <tr>
                                <td className="p-3 font-bold bg-gray-50 text-left">Alevín Mixto</td>
                                <td className="p-2 bg-blue-100">17:00 - 18:00</td>
                                <td className="p-2"></td>
                                <td className="p-2 bg-blue-100">17:00 - 18:00</td>
                                <td className="p-2"></td>
                            </tr>
                             <tr>
                                <td className="p-3 font-bold bg-gray-50 text-left">Benjamín Mixto</td>
                                <td className="p-2 bg-blue-100">17:00 - 18:00</td>
                                <td className="p-2"></td>
                                <td className="p-2 bg-blue-100">17:00 - 18:00</td>
                                <td className="p-2"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="mt-4 flex gap-4 text-xs text-gray-500 justify-center">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-orange-100 border border-orange-200 block"></span> Frontón</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-100 border border-green-200 block"></span> Polideportivo</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-100 border border-blue-200 block"></span> Patinódromo</span>
                </div>
            </div>

            {/* Fees */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                 <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Euro className="text-sanjuan-600" /> Cuotas Temporada 24/25
                </h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border-l-4 border-sanjuan-500">
                        <span className="font-bold text-gray-700">Benjamín</span>
                        <span className="text-xl font-bold text-sanjuan-700">17€ <span className="text-xs font-normal text-gray-500">/ mes</span></span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border-l-4 border-sanjuan-500">
                        <span className="font-bold text-gray-700">Alevín</span>
                        <span className="text-xl font-bold text-sanjuan-700">20€ <span className="text-xs font-normal text-gray-500">/ mes</span></span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border-l-4 border-sanjuan-500">
                        <span className="font-bold text-gray-700">Infantil</span>
                        <span className="text-xl font-bold text-sanjuan-700">22€ <span className="text-xs font-normal text-gray-500">/ mes</span></span>
                    </div>
                     <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border-l-4 border-sanjuan-500">
                        <span className="font-bold text-gray-700">Juvenil</span>
                        <span className="text-xl font-bold text-sanjuan-700">24€ <span className="text-xs font-normal text-gray-500">/ mes</span></span>
                    </div>
                </div>
            </div>
        </div>

        {/* Equipment */}
        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                 <div className="flex-1">
                     <div className="inline-flex items-center gap-2 bg-sanjuan-600 px-3 py-1 rounded-full text-sm font-bold mb-4">
                         <Shirt size={16} /> Nueva Equipación
                     </div>
                     <h2 className="text-3xl font-bold mb-4">Uniformidad 2024/2025</h2>
                     <p className="text-gray-300 mb-6">
                         Para dar una imagen profesional, hemos renovado la equipación para todas las categorías (excepto Benjamín).
                     </p>
                     <ul className="space-y-2 mb-8 text-sm text-gray-300">
                         <li>• 1 Camiseta Competición (1ª)</li>
                         <li>• 1 Camiseta Competición (2ª)</li>
                         <li>• 1 Pantaloneta</li>
                         <li>• 1 Sudadera</li>
                     </ul>
                     <div className="text-2xl font-bold text-sanjuan-400">
                         Coste total: 54€ <span className="text-sm text-gray-500 font-normal">(pago único)</span>
                     </div>
                     <p className="text-xs text-gray-500 mt-2">* Benjamines: solo pantaloneta (7€)</p>
                 </div>
                 <div className="w-full md:w-1/3">
                     <div className="bg-white p-4 rounded-lg transform rotate-3 hover:rotate-0 transition-transform">
                         {/* Placeholder for shirt image */}
                         <div className="aspect-[3/4] bg-gray-200 rounded flex items-center justify-center text-gray-400">
                            <Shirt size={64} />
                         </div>
                         <p className="text-center text-gray-900 font-bold mt-2">Pack Oficial</p>
                     </div>
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
};

export default Teams;
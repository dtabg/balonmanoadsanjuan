import React from 'react';
import { useData } from '../context/DataContext';
import { MapPin, Clock, ExternalLink } from 'lucide-react';

const Results: React.FC = () => {
  const { matches } = useData();

  // Sort matches: Played first, then Upcoming
  const playedMatches = matches.filter(m => m.scoreHome !== undefined);
  const upcomingMatches = matches.filter(m => m.scoreHome === undefined);

  // Safe date formatter that avoids Timezone shifts in Safari/Chrome
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      const [year, month, day] = dateString.split('-');
      // Constructing manually avoids UTC conversion issues
      return `${day}/${month}/${year}`;
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      <div className="bg-sanjuan-800 text-white py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Resultados y Calendario</h1>
          <p className="text-sanjuan-200 mt-2">Sigue el rendimiento de nuestros equipos en la Liga Navarra.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        
        {/* Federation Link Banner */}
        <div className="bg-white border-l-4 border-blue-600 p-6 rounded-r-lg shadow-sm mb-12 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h3 className="font-bold text-gray-900 text-lg">Resultados Oficiales</h3>
                <p className="text-gray-600 text-sm">Consulta las actas, clasificaciones y horarios oficiales en la web de la Federación Navarra de Balonmano.</p>
            </div>
            <a 
                href="https://fnavarrabm.com/balonmano-pista/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap"
            >
                Ver en fnavarrabm.com <ExternalLink size={18} />
            </a>
        </div>

        {/* Upcoming */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-sanjuan-500 pl-3">Próximos Partidos</h2>
          <div className="space-y-4">
            {upcomingMatches.length > 0 ? (
              upcomingMatches.map(match => (
                <div key={match.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 flex flex-col md:flex-row items-center justify-between hover:shadow-md transition-shadow">
                  <div className="flex-1 text-center md:text-left mb-4 md:mb-0">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">{match.competition}</span>
                    <div className="text-lg font-bold text-gray-800 mt-1">
                      <span className={match.homeTeam.includes('San Juan') ? 'text-sanjuan-600' : ''}>{match.homeTeam}</span>
                      <span className="mx-2 text-gray-400">vs</span>
                      <span className={match.awayTeam.includes('San Juan') ? 'text-sanjuan-600' : ''}>{match.awayTeam}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-sanjuan-500" />
                      <div className="leading-tight">
                        <div className="font-bold">{match.time}</div>
                        <div className="text-xs">{formatDate(match.date)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                      <MapPin size={14} /> {match.location}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">No hay partidos pendientes.</p>
            )}
          </div>
        </div>

        {/* Results */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-gray-500 pl-3">Últimos Resultados</h2>
          <div className="space-y-4">
            {playedMatches.length > 0 ? (
              playedMatches.map(match => (
                <div key={match.id} className="bg-gray-50 rounded-lg border border-gray-200 p-4 opacity-90 hover:opacity-100 transition-opacity">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase">{match.competition}</span>
                    <span className="text-xs text-gray-500">{formatDate(match.date)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`font-bold text-lg flex-1 text-right truncate ${match.homeTeam.includes('San Juan') ? 'text-sanjuan-700' : 'text-gray-700'}`}>
                      {match.homeTeam}
                    </div>
                    <div className="mx-4 bg-white px-4 py-2 rounded shadow-sm border border-gray-200 font-mono font-bold text-xl min-w-[80px] text-center">
                      {match.scoreHome} - {match.scoreAway}
                    </div>
                    <div className={`font-bold text-lg flex-1 text-left truncate ${match.awayTeam.includes('San Juan') ? 'text-sanjuan-700' : 'text-gray-700'}`}>
                      {match.awayTeam}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">No hay resultados recientes.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
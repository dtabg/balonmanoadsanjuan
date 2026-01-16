import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowRight, Calendar, Users, Trophy, MapPin } from 'lucide-react';

const Home: React.FC = () => {
  const { news, matches } = useData();
  const latestNews = news.slice(0, 3);
  const nextMatches = matches.filter(m => !m.scoreHome).slice(0, 2);

  // Helper safe format
  const formatDate = (dateString: string) => {
    try {
        const [year, month, day] = dateString.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        return date.toLocaleDateString('es-ES', {weekday: 'short', day: 'numeric'});
    } catch {
        return dateString;
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[600px]">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1058/1600/900')] bg-cover bg-center opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Pasión por el <span className="text-sanjuan-500">Balonmano</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 font-light">
              Bienvenido a la web oficial de la sección de balonmano de la Agrupación Deportiva San Juan. 
              Formando deportistas y personas en Pamplona.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/teams" className="px-8 py-3 bg-sanjuan-600 hover:bg-sanjuan-500 text-white font-bold rounded-lg transition-all transform hover:scale-105">
                Nuestros Equipos
              </Link>
              <Link to="/contact" className="px-8 py-3 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-lg transition-colors">
                Hazte Socio
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats/Info */}
      <div className="bg-sanjuan-700 py-12 -mt-10 relative z-10 mx-4 md:mx-auto max-w-7xl rounded-xl shadow-2xl text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-sanjuan-600 px-8">
          <div className="flex flex-col items-center p-4">
            <Users size={40} className="mb-4 text-sanjuan-300" />
            <h3 className="text-2xl font-bold">15+ Equipos</h3>
            <p className="text-sanjuan-200">Desde benjamines hasta senior</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Trophy size={40} className="mb-4 text-sanjuan-300" />
            <h3 className="text-2xl font-bold">Historia</h3>
            <p className="text-sanjuan-200">Décadas de tradición navarra</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Calendar size={40} className="mb-4 text-sanjuan-300" />
            <h3 className="text-2xl font-bold">Agenda</h3>
            <p className="text-sanjuan-200">Partidos todos los fines de semana</p>
          </div>
        </div>
      </div>

      {/* Latest News Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Últimas Noticias</h2>
            <div className="h-1 w-20 bg-sanjuan-500 mt-2 rounded-full"></div>
          </div>
          <Link to="/news" className="text-sanjuan-600 hover:text-sanjuan-800 font-semibold flex items-center gap-1">
            Ver todas <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((item) => (
            <article key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
              <div className="h-48 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-sanjuan-100 text-sanjuan-800 text-xs font-semibold rounded uppercase">{item.category}</span>
                  <span className="text-gray-400 text-xs flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{item.excerpt}</p>
                <Link to={`/news/${item.id}`} className="inline-flex items-center text-sanjuan-600 font-medium hover:underline mt-auto">
                  Leer más
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Match Center & CTA */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Next Matches */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="text-sanjuan-600" /> Próximos Partidos
              </h2>
              <div className="space-y-4">
                {nextMatches.length > 0 ? (
                  nextMatches.map(match => (
                    <div key={match.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 uppercase font-bold mb-2 tracking-wide">{match.competition}</div>
                        <div className="flex flex-col sm:flex-row items-center gap-4 text-lg font-bold text-gray-800">
                          <span className={match.homeTeam.includes('San Juan') ? 'text-sanjuan-600' : ''}>{match.homeTeam}</span>
                          <span className="text-gray-400 text-sm bg-gray-100 px-2 py-1 rounded">VS</span>
                          <span className={match.awayTeam.includes('San Juan') ? 'text-sanjuan-600' : ''}>{match.awayTeam}</span>
                        </div>
                      </div>
                      <div className="mt-4 sm:mt-0 sm:pl-6 sm:border-l border-gray-200 flex flex-col items-center min-w-[120px]">
                         <div className="text-2xl font-bold text-gray-900">{match.time}</div>
                         <div className="text-sm text-gray-500">{formatDate(match.date)}</div>
                         <div className="text-xs text-gray-400 mt-1 flex items-center gap-1 justify-center"><MapPin size={10} /> {match.location.split(' ')[0]}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic">No hay partidos programados próximamente.</p>
                )}
                 <Link to="/results" className="block text-center text-sanjuan-600 font-medium mt-4 hover:underline">Ver calendario completo</Link>
              </div>
            </div>

            {/* Banner */}
            <div className="bg-sanjuan-800 rounded-2xl p-8 md:p-12 text-white flex flex-col justify-center items-start relative overflow-hidden">
               <div className="absolute right-0 top-0 w-64 h-64 bg-sanjuan-600 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
               <h2 className="text-3xl font-bold mb-4 relative z-10">¿Quieres formar parte del club?</h2>
               <p className="text-sanjuan-100 mb-8 max-w-md relative z-10">
                 Únete a la familia verde. Tenemos equipos para todas las edades. Descubre nuestros valores y metodología.
               </p>
               <Link to="/contact" className="px-6 py-3 bg-white text-sanjuan-800 font-bold rounded-lg hover:bg-sanjuan-50 transition-colors relative z-10">
                 Contactar ahora
               </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
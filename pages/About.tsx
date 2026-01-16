import React from 'react';
import { Shield, Target, Heart, Users, Briefcase } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in pb-20">
      <div className="bg-sanjuan-700 py-16 text-center text-white mb-12">
        <h1 className="text-4xl font-bold mb-4">Sobre Nosotros</h1>
        <p className="text-xl text-sanjuan-100 max-w-2xl mx-auto">Historia, organización y pasión por el balonmano en San Juan.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        
        {/* Intro / History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Shield className="text-sanjuan-600" /> Historia de la Sección
          </h2>
          <div className="prose prose-lg text-gray-600">
            <p>
              Desde que en el año <strong>2017</strong> comenzase la actividad de balonmano, esta ha tenido siempre en la Agrupación una gran acogida. 
              Comenzando por el equipo que surgió aquel año, cuya hornada es ahora el nuevo equipo juvenil, pasamos en años posteriores a dos equipos, 
              luego a tres y hemos llegado a este año en disposición de tener ya <strong>4 equipos</strong>.
            </p>
            <p>
              Debido al volumen de gente alcanzado, decidimos pasar de ser una actividad a constituirnos como <strong>Sección Oficial</strong>. 
              Esto nos permite equipararnos en derechos al resto de secciones deportivas de la Agrupación y formar una estructura deportiva y organizativa sólida.
            </p>
            <p className="font-medium text-sanjuan-700">
              Nuestro objetivo: Formar una estructura piramidal desde la base (Benjamín) hasta la punta del iceberg (Senior), permitiendo desarrollar 
              la actividad en San Juan de principio a fin.
            </p>
          </div>
        </div>

        {/* Organigram */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Organigrama de la Sección</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center mb-10">
             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <Briefcase className="mx-auto text-sanjuan-500 mb-3" size={32} />
                <h3 className="font-bold text-gray-900">Secretario</h3>
                <p className="text-gray-600 mt-1">Álvaro Pascal</p>
             </div>
             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <Briefcase className="mx-auto text-sanjuan-500 mb-3" size={32} />
                <h3 className="font-bold text-gray-900">Tesorero / Material</h3>
                <p className="text-gray-600 mt-1">Iban Carmona</p>
             </div>
             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <Briefcase className="mx-auto text-sanjuan-500 mb-3" size={32} />
                <h3 className="font-bold text-gray-900">Delegado / Relaciones</h3>
                <p className="text-gray-600 mt-1">David Tabernero</p>
             </div>
             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <Briefcase className="mx-auto text-sanjuan-500 mb-3" size={32} />
                <h3 className="font-bold text-gray-900">Vocales</h3>
                <p className="text-gray-600 mt-1">Josune Fuente</p>
                <p className="text-gray-600">Ricardo Azanza</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
             <div className="bg-sanjuan-50 p-6 rounded-xl border border-sanjuan-100 flex items-center gap-4">
                <div className="bg-sanjuan-600 p-3 rounded-full text-white">
                  <Target size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-sanjuan-800">Director Técnico</h3>
                   <p className="text-sanjuan-600">Álvaro Pascal</p>
                </div>
             </div>
             <div className="bg-sanjuan-50 p-6 rounded-xl border border-sanjuan-100 flex items-center gap-4">
                <div className="bg-sanjuan-600 p-3 rounded-full text-white">
                  <Users size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-sanjuan-800">RRSS y Prensa</h3>
                   <p className="text-sanjuan-600">Boki</p>
                </div>
             </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="bg-sanjuan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-sanjuan-600">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Compromiso</h3>
            <p className="text-gray-500 text-sm">Dedicación y responsabilidad con el equipo y el club.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="bg-sanjuan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-sanjuan-600">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Pasión</h3>
            <p className="text-gray-500 text-sm">Vivimos el balonmano disfrutando de cada momento.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="bg-sanjuan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-sanjuan-600">
              <Target size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Superación</h3>
            <p className="text-gray-500 text-sm">Mejora continua en lo deportivo y personal.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
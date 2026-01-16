import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send data to backend here
  };

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      <div className="bg-sanjuan-700 py-16 text-center text-white mb-10">
        <h1 className="text-4xl font-bold mb-4">Contacto</h1>
        <p className="text-xl text-sanjuan-100">Estamos aquí para resolver tus dudas.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Info & Form */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Envíanos un mensaje</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg text-center">
                  <p className="font-bold text-lg mb-2">¡Mensaje enviado!</p>
                  <p>Gracias por contactar con la AD San Juan. Te responderemos lo antes posible.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold underline">Enviar otro mensaje</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                    <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sanjuan-500 focus:border-transparent outline-none transition-all" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input required type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sanjuan-500 focus:border-transparent outline-none transition-all" placeholder="tucorreo@ejemplo.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sanjuan-500 focus:border-transparent outline-none transition-all">
                      <option>Información General</option>
                      <option>Inscripciones Escuela</option>
                      <option>Prensa / Medios</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                    <textarea required rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sanjuan-500 focus:border-transparent outline-none transition-all" placeholder="¿En qué podemos ayudarte?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-sanjuan-600 hover:bg-sanjuan-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md">
                    <Send size={18} /> Enviar Mensaje
                  </button>
                </form>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                 <div className="bg-sanjuan-100 p-2 rounded-full text-sanjuan-600"><Phone size={20} /></div>
                 <div>
                   <div className="text-xs text-gray-500">Teléfono</div>
                   <div className="font-bold text-gray-900">948 17 22 55</div>
                 </div>
               </div>
               <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                 <div className="bg-sanjuan-100 p-2 rounded-full text-sanjuan-600"><Mail size={20} /></div>
                 <div>
                   <div className="text-xs text-gray-500">Email</div>
                   <div className="font-bold text-gray-900 break-all">balonmano@adsj-dke.com</div>
                 </div>
               </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-full min-h-[400px] bg-gray-200 rounded-xl overflow-hidden shadow-lg relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2929.4182470719875!2d-1.666991023466187!3d42.8083899711545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd509312066c0d3b%3A0x6b1f2e4e1a0b0b0!2sAgrupaci%C3%B3n%20Deportiva%20San%20Juan!5e0!3m2!1ses!2ses!4v1698765432100!5m2!1ses!2ses" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Ubicación AD San Juan"
               className="absolute inset-0"
             ></iframe>
             <div className="absolute bottom-4 left-4 bg-white p-3 rounded shadow-md max-w-xs">
                <div className="flex items-start gap-2">
                   <MapPin className="text-sanjuan-600 mt-1 flex-shrink-0" size={16} />
                   <p className="text-sm text-gray-800">
                     <strong>Agrupación Deportiva San Juan</strong><br/>
                     Av. de Aróstegui, s/n<br/>
                     31008 Pamplona, Navarra
                   </p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
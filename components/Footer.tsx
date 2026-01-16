import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-4 text-white">
              <img 
                src="https://www.adsj-dke.com/wp-content/uploads/2021/11/cropped-escudo-192x192.png" 
                alt="Logo AD San Juan" 
                className="h-10 w-10 object-contain bg-white rounded-full p-0.5"
              />
              <span className="font-bold text-lg">AD SAN JUAN</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Fomentando el deporte y los valores del balonmano en Pamplona desde nuestra fundación. Pasión verde.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sanjuan-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Secciones</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/#/news" className="hover:text-sanjuan-400">Noticias</a></li>
              <li><a href="/#/teams" className="hover:text-sanjuan-400">Equipos</a></li>
              <li><a href="/#/results" className="hover:text-sanjuan-400">Resultados</a></li>
              <li><a href="/#/documents" className="hover:text-sanjuan-400">Documentos</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-sanjuan-400">Aviso Legal</a></li>
              <li><a href="#" className="hover:text-sanjuan-400">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-sanjuan-400">Política de Cookies</a></li>
              <li><a href="#" className="hover:text-sanjuan-400">Estatutos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
             <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Contacto</h3>
             <ul className="space-y-3 text-sm">
               <li className="flex items-start gap-3">
                 <MapPin size={18} className="text-sanjuan-500 mt-0.5" />
                 <span>Av. de Aróstegui, s/n<br/>31008 Pamplona, Navarra</span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone size={18} className="text-sanjuan-500" />
                 <span>948 17 22 55</span>
               </li>
               <li className="flex items-center gap-3">
                 <Mail size={18} className="text-sanjuan-500" />
                 <span>balonmano@adsj-dke.com</span>
               </li>
             </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Agrupación Deportiva San Juan. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
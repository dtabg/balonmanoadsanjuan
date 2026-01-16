import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Inicio', path: '/' },
    { name: 'Acerca de', path: '/about' },
    { name: 'Equipos', path: '/teams' },
    { name: 'Noticias', path: '/news' },
    { name: 'Resultados', path: '/results' },
    { name: 'Documentos', path: '/documents' },
    { name: 'Contacto', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-sanjuan-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3">
              <img 
                src="https://www.adsj-dke.com/wp-content/uploads/2021/11/cropped-escudo-192x192.png" 
                alt="Logo AD San Juan" 
                className="h-12 w-12 object-contain bg-white rounded-full p-0.5"
              />
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none">AD SAN JUAN</span>
                <span className="text-xs font-light text-sanjuan-100 uppercase tracking-widest">Balonmano</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path) 
                    ? 'bg-sanjuan-700 text-white' 
                    : 'text-sanjuan-100 hover:bg-sanjuan-500 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/admin"
                className={`ml-4 p-2 rounded-full transition-colors ${location.pathname.startsWith('/admin') ? 'bg-sanjuan-800' : 'bg-sanjuan-700 hover:bg-sanjuan-800'}`}
                title="Admin Panel"
              >
                <User size={18} />
              </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-sanjuan-100 hover:text-white hover:bg-sanjuan-500 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-sanjuan-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-sanjuan-900 text-white'
                    : 'text-sanjuan-100 hover:bg-sanjuan-600 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-sanjuan-100 hover:bg-sanjuan-600 hover:text-white"
              >
                Panel de Administración
              </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
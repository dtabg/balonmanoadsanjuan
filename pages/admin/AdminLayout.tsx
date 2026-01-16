import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Newspaper, Users, Trophy, FileText, LogOut, Shield } from 'lucide-react';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const menu = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Noticias', path: '/admin/news', icon: <Newspaper size={20} /> },
    { name: 'Equipos', path: '/admin/teams', icon: <Users size={20} /> },
    { name: 'Partidos', path: '/admin/matches', icon: <Trophy size={20} /> },
    { name: 'Documentos', path: '/admin/documents', icon: <FileText size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
          <Shield className="text-sanjuan-500 mr-2" />
          <span className="font-bold text-lg">Panel Admin</span>
        </div>
        
        <nav className="flex-1 py-6 px-3 space-y-1">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive 
                  ? 'bg-sanjuan-600 text-white' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link to="/" className="flex items-center px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
            <LogOut size={20} className="mr-3" />
            Volver a la Web
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-gray-900 text-white p-4 flex justify-between items-center">
           <span className="font-bold">Panel Admin</span>
           <Link to="/" className="text-sm">Salir</Link>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
           {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

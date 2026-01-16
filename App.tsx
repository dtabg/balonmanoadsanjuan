import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import ScrollToTop from './components/ScrollToTop';

// Public Layout & Pages
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Teams from './pages/Teams';
import News from './pages/News';
import Results from './pages/Results';
import Documents from './pages/Documents';
import Contact from './pages/Contact';

// Admin Layout & Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminNews from './pages/admin/AdminNews';
import AdminMatches from './pages/admin/AdminMatches';

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <AdminLayout>
              <Routes>
                <Route index element={<AdminDashboard />} />
                <Route path="news" element={<AdminNews />} />
                <Route path="matches" element={<AdminMatches />} />
                <Route path="teams" element={<div className="p-4">Gestión de Equipos (En construcción)</div>} />
                <Route path="documents" element={<div className="p-4">Gestión de Documentos (En construcción)</div>} />
              </Routes>
            </AdminLayout>
          } />

          {/* Public Routes */}
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="teams" element={<Teams />} />
                <Route path="news" element={<News />} />
                <Route path="news/:id" element={<News />} />
                <Route path="results" element={<Results />} />
                <Route path="documents" element={<Documents />} />
                <Route path="contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </Router>
    </DataProvider>
  );
};

export default App;
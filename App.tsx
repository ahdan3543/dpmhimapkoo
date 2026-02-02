
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Mail, MapPin, ChevronRight, Send, User, Search, Settings, Home as HomeIcon, Newspaper, Users, MessageSquare } from 'lucide-react';
import { News, AKD, Aspiration, AspirationStatus, Category } from './types.ts';
import { INITIAL_NEWS, INITIAL_AKD } from './constants.ts';

// Pages - Menggunakan ekstensi .tsx eksplisit karena kita di lingkungan browser tanpa bundler
import HomePage from './pages/HomePage.tsx';
import ProfilePage from './pages/ProfilePage.tsx';
import NewsPage from './pages/NewsPage.tsx';
import NewsDetailPage from './pages/NewsDetailPage.tsx';
import AspirationPage from './pages/AspirationPage.tsx';
import AdminDashboard from './pages/AdminDashboard.tsx';

const App: React.FC = () => {
  const [news, setNews] = useState<News[]>(() => {
    try {
      const saved = localStorage.getItem('dpm_news');
      return saved ? JSON.parse(saved) : INITIAL_NEWS;
    } catch (e) {
      return INITIAL_NEWS;
    }
  });

  const [aspirations, setAspirations] = useState<Aspiration[]>(() => {
    try {
      const saved = localStorage.getItem('dpm_aspirations');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('dpm_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('dpm_aspirations', JSON.stringify(aspirations));
  }, [aspirations]);

  const addAspiration = (aspiration: Aspiration) => {
    setAspirations(prev => [aspiration, ...prev]);
  };

  const updateAspirationStatus = (id: string, status: AspirationStatus) => {
    setAspirations(prev => prev.map(asp => asp.id === id ? { ...asp, status } : asp));
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<HomePage news={news} />} />
            <Route path="/profil" element={<ProfilePage akds={INITIAL_AKD} />} />
            <Route path="/berita" element={<NewsPage news={news} />} />
            <Route path="/berita/:id" element={<NewsDetailPage news={news} />} />
            <Route path="/aspirasi" element={<AspirationPage onSubmit={addAspiration} />} />
            <Route 
              path="/admin" 
              element={
                <AdminDashboard 
                  news={news} 
                  aspirations={aspirations} 
                  onUpdateAspiration={updateAspirationStatus}
                  onDeleteNews={deleteNews}
                />
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/', icon: <HomeIcon size={18} /> },
    { name: 'Profil', path: '/profil', icon: <Users size={18} /> },
    { name: 'Berita', path: '/berita', icon: <Newspaper size={18} /> },
    { name: 'Aspirasi', path: '/aspirasi', icon: <MessageSquare size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-800 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              PKO
            </div>
            <span className="font-bold text-xl tracking-tight text-black hidden sm:block">DPM HIMA PKO</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 transition-colors font-semibold ${
                  isActive(link.path) ? 'text-red-800' : 'text-slate-600 hover:text-red-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              className="bg-slate-100 p-2 rounded-full text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <Settings size={20} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-red-800"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'bg-red-50 text-red-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-md text-slate-600 hover:bg-slate-50"
            >
              <Settings size={18} />
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-red-800 rounded flex items-center justify-center text-white font-bold">
                PKO
              </div>
              <span className="font-bold text-xl text-white">DPM HIMA PKO</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Dewan Perwakilan Mahasiswa Himpunan Mahasiswa Pendidikan Kepelatihan Olahraga (DPM HIMA PKO) adalah lembaga legislatif mahasiswa di tingkat departemen.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Navigasi</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-red-500 transition-colors">Beranda</Link></li>
              <li><Link to="/profil" className="hover:text-red-500 transition-colors">Profil Organisasi</Link></li>
              <li><Link to="/berita" className="hover:text-red-500 transition-colors">Berita Kegiatan</Link></li>
              <li><Link to="/aspirasi" className="hover:text-red-500 transition-colors">Layanan Aspirasi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Kontak Kami</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-red-500 shrink-0" />
                <span>dpm.himapko@university.ac.id</span>
              </li>
              <li className="flex items-start gap-3">
                <Instagram size={18} className="text-red-500 shrink-0" />
                <span>@dpmhimapko_official</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-red-500 shrink-0" />
                <span>Sekretariat ORMAWA, Gedung PKM Lantai 2, Kampus Pusat.</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Slogan Kami</h4>
            <div className="p-4 bg-zinc-900 rounded-lg border-l-4 border-red-800">
              <p className="italic text-sm text-slate-300 font-medium">
                "Bekerja untuk Keadilan, Bersuara untuk Aspirasi Mahasiswa PKO yang Lebih Baik."
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 DPM HIMA PKO. All Rights Reserved.</p>
          <p>Dibuat dengan Dedikasi untuk Mahasiswa PKO.</p>
        </div>
      </div>
    </footer>
  );
};

export default App;

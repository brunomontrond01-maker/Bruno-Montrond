import React from 'react';
import { motion } from 'framer-motion';
import HeartRain from './HeartRain';
import { Link, useLocation } from 'react-router-dom';
import { Home, Image, Calendar, Heart, ArrowLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/home';

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-white text-gray-800 relative">
      <HeartRain />
      
      {/* Top Navigation / Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {!isHome && (
            <Link to="/home" className="p-2 hover:bg-pink-100 rounded-full transition-colors text-love-purple">
              <ArrowLeft size={24} />
            </Link>
          )}
          <span className="font-script text-2xl text-love-purple font-bold">
            Para Hailine
          </span>
        </div>
        <nav className="flex gap-4">
          <Link to="/home" className={`p-2 rounded-full ${location.pathname === '/home' ? 'text-love-hotpink bg-pink-100' : 'text-gray-500'}`}>
            <Home size={24} />
          </Link>
          <Link to="/gallery" className={`p-2 rounded-full ${location.pathname === '/gallery' ? 'text-love-hotpink bg-pink-100' : 'text-gray-500'}`}>
            <Image size={24} />
          </Link>
          <Link to="/timeline" className={`p-2 rounded-full ${location.pathname === '/timeline' ? 'text-love-hotpink bg-pink-100' : 'text-gray-500'}`}>
            <Calendar size={24} />
          </Link>
          <Link to="/messages" className={`p-2 rounded-full ${location.pathname === '/messages' ? 'text-love-hotpink bg-pink-100' : 'text-gray-500'}`}>
            <Heart size={24} />
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
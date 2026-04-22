import { Link } from 'react-router-dom';
import { Menu, X, BookOpen, User, ExternalLink, LogOut } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'About', path: '/about' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <a href="https://nexerp.taiqn.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group" title="Visit NexERP Global Website">
              <div className="w-10 h-10 bg-sap-blue rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-navy transition-colors">
                T
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-navy leading-none">Tatvihan</span>
                <span className="font-sans font-medium text-sap-blue text-sm tracking-widest uppercase flex items-center gap-1">
                  NexERP <ExternalLink size={10} />
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-600 hover:text-sap-blue font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 pl-4 border-l border-gray-200">
              {user ? (
                <>
                  <Link
                    to={isAdmin ? "/admin" : "/portal"}
                    className="flex items-center gap-2 text-navy hover:text-sap-blue font-medium transition-colors"
                  >
                    <User size={18} />
                    {isAdmin ? 'Admin Dashboard' : 'Student Portal'}
                  </Link>
                  <button
                    onClick={() => logout()}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium transition-colors border border-red-100 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-lg ml-2"
                  >
                    <LogOut size={18} />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 bg-sap-blue text-white px-5 py-2.5 rounded-xl font-bold hover:bg-navy transition-all shadow-lg shadow-blue-500/20"
                >
                  <User size={18} />
                  Student Login
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-navy focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-800 font-medium hover:text-sap-blue"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-100 flex flex-col space-y-4">
                {user ? (
                  <>
                    <Link
                      to={isAdmin ? "/admin" : "/portal"}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 text-navy font-medium"
                    >
                      <User size={20} />
                      {isAdmin ? 'Admin Dashboard' : 'Student Portal'}
                    </Link>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        logout();
                      }}
                      className="bg-red-50 text-red-500 w-full py-3 rounded-lg font-medium text-center flex items-center justify-center gap-2"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="bg-sap-blue text-white w-full py-3 rounded-lg font-bold text-center flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                  >
                    <User size={18} />
                    Student Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

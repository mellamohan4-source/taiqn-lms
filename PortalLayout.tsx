import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, GraduationCap, CreditCard, PlayCircle, Briefcase, Bell, LogOut, Menu, X, User, Globe, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    if (location.pathname === '/portal') {
      navigate('/');
    } else {
      navigate(-1);
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/portal', icon: LayoutDashboard },
    { name: 'My Course', href: '/portal/course/active', icon: PlayCircle },
    { name: 'Fee Portal', href: '/portal/fees', icon: CreditCard },
    { name: 'Internship Portal', href: '/portal/internship', icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#032B5B] font-sans flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#032B5B] text-white p-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button onClick={handleBack} className="p-1 hover:bg-white/10 rounded transition-colors" title="Go Back">
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <div className="font-bold text-lg leading-tight uppercase">
              Tatvihan <span className="text-[#0FAAFF]">NexERP</span>
            </div>
          </div>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div className={cn(
        "fixed inset-y-0 left-0 bg-[#032B5B] text-white w-60 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 flex flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-white/10 hidden md:block">
          <div className="text-white font-bold text-xl leading-tight uppercase">
            Tatvihan <span className="text-[#0FAAFF]">NexERP</span>
          </div>
          <div className="text-[10px] text-white/50 tracking-widest uppercase mt-1">SAP Excellence Academy</div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || 
                            (item.href !== '/portal' && location.pathname.startsWith(item.href));
            
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg font-medium transition-all duration-200",
                  isActive 
                    ? "bg-white/10 text-[#0FAAFF]" 
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && <div className="w-2 h-2 bg-[#0FAAFF] rounded-full hidden md:block"></div>}
                {!isActive && <item.icon size={20} className="md:hidden text-white/70" />}
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10">
            <Link
              to="/"
              className="flex items-center gap-3 p-3 rounded-lg text-white/50 hover:bg-white/5 hover:text-white transition-all text-sm font-medium"
            >
              <Globe size={18} />
              Visit Homepage
            </Link>
          </div>
        </nav>

        <div className="p-4 bg-black/20 hidden md:flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37] border-2 border-white/20 flex items-center justify-center text-white font-bold">
            SN
          </div>
          <div>
            <div className="text-xs text-white font-medium">Student Name</div>
            <div className="text-[10px] text-white/40">ID: TNX-2024-082</div>
          </div>
        </div>

        <div className="p-4 mt-auto md:hidden border-t border-white/10">
          <Link
            to="/login"
            className="flex items-center gap-3 p-3 rounded-lg text-sm font-medium text-red-400 hover:bg-white/5 transition-colors w-full"
          >
            <LogOut size={20} />
            Sign Out
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 max-h-screen">
        {/* Top Header - Desktop only */}
        <header className="hidden md:flex h-16 bg-white border-b border-gray-200 items-center justify-between px-8 flex-shrink-0 z-10">
          <div className="flex items-center gap-4">
             <button 
               onClick={handleBack}
               className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors flex items-center gap-1 group"
               title="Go Back"
             >
               <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
               <span className="text-xs font-bold uppercase tracking-wider">Back</span>
             </button>
             <div className="h-6 w-px bg-gray-200 mx-1"></div>
             <h2 className="text-lg font-semibold text-[#032B5B]">
               {navigation.find(item => item.href === location.pathname)?.name || 'Student Area'}
             </h2>
             <span className="px-2 py-1 bg-[#0FAAFF]/10 text-[#0FAAFF] text-[10px] rounded font-bold uppercase">Hybrid Architect Track</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden lg:block">
              <div className="text-[10px] text-gray-400 uppercase tracking-tighter">Founder Guidance</div>
              <div className="text-xs font-semibold text-[#032B5B]">Mella Mohan Kumar</div>
            </div>
            <Link to="/login" className="p-2 bg-gray-100 rounded-full hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors">
              <LogOut size={20} />
            </Link>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F5F7FA]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

import { Users, BookOpen, CreditCard, Send, Search, Settings, Download, TrendingUp, BarChart3, HelpCircle, Settings2, Megaphone, GraduationCap, Bell, Globe, LogOut, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminStudents from './AdminStudents';
import AdminSettings from './AdminSettings';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState('Overview');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleBack = () => {
    if (activeMenu === 'Overview') {
      navigate('/');
    } else {
      setActiveMenu('Overview');
    }
  };

  const menuItems = [
    { name: 'Overview', icon: BarChart3 },
    { name: 'Students', icon: Users },
    { name: 'Courses', icon: GraduationCap },
    { name: 'Fees & Finance', icon: CreditCard },
    { name: 'Marketing & Leads', icon: Megaphone },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#F5F7FA] -m-6"> {/* Negative margin to offset layout padding if any */}
      {/* Sidebar */}
      <div className="w-64 bg-[#032B5B] text-white flex flex-col h-full shrink-0">
        <div className="p-6 border-b border-white/10 shrink-0">
          <div className="text-xl font-bold tracking-tight">NexERP<span className="text-[#0FAAFF]">.admin</span></div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">Superuser Access</div>
        </div>
        <div className="flex-1 overflow-y-auto py-6">
          <div className="px-4 space-y-1 text-xs text-gray-500 uppercase font-bold tracking-wider mb-4 px-8 opacity-50">Menu</div>
          <div className="px-4 space-y-1">
            {menuItems.map((item) => (
              <button 
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm font-medium ${activeMenu === item.name ? 'bg-[#0FAAFF] text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon size={18} />
                {item.name}
              </button>
            ))}
          </div>

          <div className="mt-8 px-4 space-y-1">
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2 px-4 opacity-50">System</div>
            <a 
              href="/"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-gray-300 hover:bg-white/5 hover:text-white transition-colors text-sm font-medium"
            >
              <Globe size={18} />
              Back to Home
            </a>
            <button 
              onClick={() => logout()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-red-400 hover:bg-red-900/20 transition-colors text-sm font-medium"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
        <div className="p-6 border-t border-white/10 text-xs text-gray-400 shrink-0">
          v2.4.0 • System Online
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 shrink-0">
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
            <h1 className="text-xl font-bold text-[#032B5B]">{activeMenu}</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative border-b border-gray-300 flex items-center w-64 pb-1">
              <Search size={16} className="text-gray-400" />
              <input type="text" placeholder="Search ID, email, transaction..." className="bg-transparent border-none focus:outline-none text-sm w-full outline-none px-2 focus:ring-0 text-[#032B5B]" />
            </div>
            <button className="text-gray-400 hover:text-[#032B5B] relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button onClick={() => logout()} className="flex items-center gap-2 hover:bg-red-50 p-1.5 rounded-lg transition-colors group" title="Sign Out">
              <div className="w-8 h-8 rounded-full bg-[#0FAAFF] text-white flex items-center justify-center font-bold text-sm">M</div>
              <LogOut size={16} className="text-gray-400 group-hover:text-red-500 transition-colors" />
            </button>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeMenu === 'Overview' && (
            <div className="space-y-8">
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group hover:border-[#0FAAFF] transition-colors">
                  <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Total Students</div>
                  <div className="text-3xl font-bold text-[#032B5B]">1,248</div>
                  <div className="text-xs text-emerald-500 font-bold mt-2 flex items-center gap-1">
                     <TrendingUp size={12} /> +12% this month
                  </div>
                  <Users className="absolute -right-4 -bottom-4 text-gray-50 scale-150 group-hover:text-blue-50 transition-colors" size={64} />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group hover:border-[#D4AF37] transition-colors">
                  <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Active Courses</div>
                  <div className="text-3xl font-bold text-[#032B5B]">24</div>
                  <div className="text-xs text-gray-400 font-bold mt-2">Across 3 categories</div>
                  <GraduationCap className="absolute -right-4 -bottom-4 text-gray-50 scale-150 group-hover:text-yellow-50 transition-colors" size={64} />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group hover:border-emerald-500 transition-colors">
                  <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Total Revenue</div>
                  <div className="text-3xl font-bold text-[#032B5B]">₹1.2Cr</div>
                  <div className="text-xs text-emerald-500 font-bold mt-2 flex items-center gap-1">
                     <TrendingUp size={12} /> +8% this month
                  </div>
                  <CreditCard className="absolute -right-4 -bottom-4 text-gray-50 scale-150 group-hover:text-green-50 transition-colors" size={64} />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group hover:border-red-500 transition-colors">
                  <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Pending Inquiries</div>
                  <div className="text-3xl font-bold text-red-500">42</div>
                  <div className="text-xs text-red-400 font-bold mt-2 uppercase tracking-wider cursor-pointer">View Leads</div>
                  <Megaphone className="absolute -right-4 -bottom-4 text-gray-50 scale-150 group-hover:text-red-50 transition-colors" size={64} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 {/* Recent Registrations Table */}
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                   <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                     <h2 className="font-bold text-[#032B5B]">Recent Registrations</h2>
                     <button className="text-[10px] uppercase font-bold text-gray-400 hover:text-[#0FAAFF] flex items-center gap-1">
                       Export <Download size={12} />
                     </button>
                   </div>
                   <div className="overflow-x-auto">
                     <table className="w-full text-left text-sm">
                       <thead>
                         <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                           <th className="py-3 px-6 font-medium">Name</th>
                           <th className="py-3 px-6 font-medium">Course</th>
                           <th className="py-3 px-6 font-medium">Status</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-100">
                         {['Rahul Sharma', 'Priya Singh', 'Amit Kumar'].map((name, i) => (
                           <tr key={i} className="hover:bg-gray-50 transition-colors">
                             <td className="py-4 px-6 font-medium text-[#032B5B]">{name}</td>
                             <td className="py-4 px-6 text-gray-500">SAP FICO Core</td>
                             <td className="py-4 px-6">
                               <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">Active</span>
                             </td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                   </div>
                 </div>

                 {/* Quick Actions */}
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                   <h2 className="font-bold text-[#032B5B] mb-6">Quick Actions</h2>
                   <div className="grid grid-cols-2 gap-4 flex-1">
                     <button className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-[#0FAAFF] hover:bg-[#0FAAFF]/5 transition-colors group">
                       <Megaphone size={24} className="text-gray-400 mb-2 group-hover:text-[#0FAAFF]" />
                       <span className="font-bold text-[#032B5B] text-sm mb-1">WhatsApp Blast</span>
                       <span className="text-[10px] text-gray-500">Send an update to all active students</span>
                     </button>
                     <button className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-[#0FAAFF] hover:bg-[#0FAAFF]/5 transition-colors group">
                       <GraduationCap size={24} className="text-gray-400 mb-2 group-hover:text-[#0FAAFF]" />
                       <span className="font-bold text-[#032B5B] text-sm mb-1">Upload Result</span>
                       <span className="text-[10px] text-gray-500">Publish recent test scores</span>
                     </button>
                     <button className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-[#0FAAFF] hover:bg-[#0FAAFF]/5 transition-colors group">
                       <Settings2 size={24} className="text-gray-400 mb-2 group-hover:text-[#0FAAFF]" />
                       <span className="font-bold text-[#032B5B] text-sm mb-1">Configure Batch</span>
                       <span className="text-[10px] text-gray-500">Set timings for new upcoming batch</span>
                     </button>
                     <button className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-[#0FAAFF] hover:bg-[#0FAAFF]/5 transition-colors group">
                       <HelpCircle size={24} className="text-gray-400 mb-2 group-hover:text-[#0FAAFF]" />
                       <span className="font-bold text-[#032B5B] text-sm mb-1">Review Doubts</span>
                       <span className="text-[10px] text-gray-500">3 pending student queries</span>
                     </button>
                   </div>
                 </div>
              </div>
            </div>
          )}

          {activeMenu === 'Students' && <AdminStudents />}
          
          {activeMenu === 'Settings' && <AdminSettings />}

          {activeMenu !== 'Overview' && activeMenu !== 'Students' && activeMenu !== 'Settings' && (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
               <div className="text-gray-400 mb-2 font-bold uppercase tracking-wider">{activeMenu} Module</div>
               <div className="text-sm text-gray-500">This module is currently under development.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

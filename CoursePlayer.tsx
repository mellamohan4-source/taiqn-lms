import { Play, CheckCircle, FileText, Download, Lock } from 'lucide-react';
import { useState } from 'react';

export default function CoursePlayer() {
  const [activeTab, setActiveTab] = useState('video');
  const [activeModule, setActiveModule] = useState(1);

  const modules = [
    {
      id: 1,
      title: "SAP FICO Foundations",
      lessons: [
        { id: 1, title: "Introduction to Enterprise Structure", completed: true, type: 'video', duration: '45 mins' },
        { id: 2, title: "Financial Accounting Global Settings", completed: true, type: 'video', duration: '55 mins' },
        { id: 3, title: "General Ledger Accounting", completed: false, type: 'video', duration: '1 hr 10 mins', current: true },
        { id: 4, title: "Module Quiz", completed: false, type: 'quiz', duration: '30 mins' },
      ]
    },
    {
      id: 2,
      title: "Accounts Payable & Receivable",
      lessons: [
        { id: 5, title: "Vendor Master Data", completed: false, type: 'video', duration: '40 mins', locked: true },
        { id: 6, title: "Invoice Processing", completed: false, type: 'video', duration: '50 mins', locked: true },
      ]
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
      {/* Player Section */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header inside player */}
        <div className="bg-[#032B5B] px-6 py-4 flex justify-between items-center shrink-0">
          <div className="text-white font-medium text-sm">Now Playing: General Ledger Accounting</div>
        </div>

        {/* Video Area */}
        <div className="aspect-video bg-black relative flex items-center justify-center group cursor-pointer border-b border-gray-100">
          <img src="https://picsum.photos/seed/sapdashboard/1280/720" alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
          <div className="w-16 h-16 bg-[#0FAAFF]/90 rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
            <Play size={32} className="text-white ml-2" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-white z-10 flex justify-between items-end">
             <span className="bg-black/50 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">Module 1</span>
             <span className="bg-black/50 px-2 py-1 rounded text-[10px] font-bold tracking-wider backdrop-blur-sm">00:00 / 01:10:00</span>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="flex border-b border-gray-100 bg-gray-50 shrink-0 px-2">
          <button 
            className={`py-3 px-4 font-bold text-xs uppercase tracking-wider ${activeTab === 'video' ? 'text-[#0FAAFF] border-b-2 border-[#0FAAFF]' : 'text-gray-400 hover:text-[#032B5B]'}`}
            onClick={() => setActiveTab('video')}
          >
            Overview
          </button>
          <button 
            className={`py-3 px-4 font-bold text-xs uppercase tracking-wider ${activeTab === 'materials' ? 'text-[#0FAAFF] border-b-2 border-[#0FAAFF]' : 'text-gray-400 hover:text-[#032B5B]'}`}
            onClick={() => setActiveTab('materials')}
          >
            Resources
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {activeTab === 'video' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#032B5B]">About this lesson</h3>
              <p className="text-sm text-gray-500 leading-relaxed">In this lesson, we cover the core concepts of General Ledger Accounting in SAP S/4HANA. You will learn how to configure G/L accounts, manage document types, and perform posting validations.</p>
              
              <div className="mt-6 border border-gray-100 rounded-lg p-4 bg-gray-50">
                <h4 className="font-bold text-xs text-[#032B5B] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="text-[#0FAAFF]">■</span> Key Takeaways
                </h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full"></span> Chart of Accounts definition</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full"></span> Account Groups configuring</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full"></span> Retained Earnings account setup</li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 'materials' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileText className="text-red-500" size={18} />
                  <span className="font-medium text-sm text-[#032B5B]">G/L Configuration Guide (PDF)</span>
                </div>
                <button className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider flex items-center gap-1 hover:underline">Download <Download size={14} /></button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Playlist Section */}
      <div className="w-full lg:w-80 flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-shrink-0">
        <div className="p-5 border-b border-gray-100 bg-gray-50">
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Course Content</div>
          <div className="flex justify-between items-end mb-2">
            <h3 className="font-bold text-[#032B5B]">SAP FICO</h3>
            <span className="text-[10px] font-bold text-[#0FAAFF]">2/22 DONE</span>
          </div>
          <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
            <div className="bg-[#0FAAFF] h-full" style={{ width: '10%' }}></div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {modules.map((module) => (
            <div key={module.id} className="border-b border-gray-100">
              <button 
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 text-left transition-colors"
                onClick={() => setActiveModule(activeModule === module.id ? 0 : module.id)}
              >
                <span className="font-medium text-sm text-[#032B5B]">Module {module.id}: {module.title}</span>
                <span className="text-[10px] text-gray-400 font-bold">{module.lessons.filter(l => l.completed).length}/{module.lessons.length}</span>
              </button>
              
              {activeModule === module.id && (
                <div className="pb-2 bg-gray-50/50">
                  {module.lessons.map((lesson) => (
                    <div 
                      key={lesson.id}
                      className={`w-full flex items-start gap-3 px-4 py-3 text-left ${lesson.current ? 'bg-white border-l-2 border-[#0FAAFF]' : 'border-l-2 border-transparent hover:bg-gray-50'}`}
                    >
                      <div className="mt-0.5">
                        {lesson.completed ? (
                          <CheckCircle size={14} className="text-emerald-500" />
                        ) : lesson.locked ? (
                          <Lock size={14} className="text-gray-300" />
                        ) : (
                          <Play size={14} className={lesson.current ? "text-[#0FAAFF]" : "text-gray-300"} />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={`text-xs ${lesson.current ? 'font-bold text-[#032B5B]' : lesson.locked ? 'text-gray-400' : 'text-gray-600 font-medium'}`}>
                          {lesson.title}
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{lesson.type === 'video' ? 'Video' : 'Quiz'} • {lesson.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

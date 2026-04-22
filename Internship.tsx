import { Briefcase, ChevronRight, FileText, ExternalLink, Github, Code, Server, Database } from 'lucide-react';

export default function Internship() {
  const projects = [
    {
      id: 1,
      name: "NexERP Core Platform",
      role: "Backend Architect Intern",
      status: "Active",
      progress: 65,
      tasks: [
        { title: "Design microservices architecture for user management", status: "Completed" },
        { title: "Implement JWT authentication", status: "In Progress" },
        { title: "Optimize database queries for reporting", status: "Pending" }
      ],
      stack: [<Server size={14} />, <Database size={14} />]
    },
    {
      id: 2,
      name: "SADE - AI Financial Engine",
      role: "Machine Learning Intern",
      status: "Pending Start",
      progress: 0,
      tasks: [
        { title: "Data preprocessing for transaction history", status: "Pending" },
        { title: "Train anomaly detection model", status: "Pending" }
      ],
      stack: [<Code size={14} />, <Database size={14} />]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-[#032B5B] to-[#0A4A8F] p-8 rounded-xl shadow-lg text-white">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
          <Briefcase className="text-[#D4AF37]" /> Internal Product Exposure
        </h2>
        <p className="text-white/80 max-w-2xl text-sm leading-relaxed">
          Gain hands-on experience by contributing to Tatvihan's internal products. Work alongside senior architects and build enterprise-grade software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="p-6 border-b border-gray-100">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h3 className="text-xl font-bold text-[#032B5B]">{project.name}</h3>
                     <p className="text-[#0FAAFF] font-medium text-sm mt-1">{project.role}</p>
                   </div>
                   <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${project.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                     {project.status}
                   </span>
                 </div>
                 
                 <div className="flex items-center gap-4 text-gray-400">
                    <div className="flex gap-2">
                      {project.stack.map((icon, i) => (
                        <div key={i} className="bg-gray-50 p-2 rounded">{icon}</div>
                      ))}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-[#032B5B]">Overall Progress</span>
                        <span className="text-[#0FAAFF]">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#0FAAFF] h-full" style={{ width: `${project.progress}%` }}></div>
                      </div>
                    </div>
                 </div>
               </div>
               
               <div className="p-6 bg-gray-50">
                 <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-4">Current Sprint Tasks</h4>
                 <div className="space-y-3">
                   {project.tasks.map((task, i) => (
                     <div key={i} className="flex items-start gap-4 p-4 bg-white rounded border border-gray-100 hover:border-[#0FAAFF]/30 transition-colors">
                       <input 
                         type="checkbox" 
                         checked={task.status === 'Completed'} 
                         readOnly
                         className="mt-1 text-[#0FAAFF] rounded border-gray-300 focus:ring-[#0FAAFF]"
                       />
                       <div className="flex-1">
                         <div className={`text-sm font-medium ${task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-[#032B5B]'}`}>
                           {task.title}
                         </div>
                         <div className={`text-[10px] uppercase font-bold mt-1 ${
                           task.status === 'Completed' ? 'text-emerald-500' : 
                           task.status === 'In Progress' ? 'text-[#0FAAFF]' : 'text-gray-400'
                         }`}>
                           {task.status}
                         </div>
                       </div>
                       <button className="text-gray-400 hover:text-[#032B5B]">
                         <ChevronRight size={18} />
                       </button>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h3 className="font-bold text-[#032B5B] mb-4 flex items-center gap-2">
               <span className="text-[#D4AF37]">✦</span> Quick Links
             </h3>
             <div className="space-y-2">
               <button className="w-full flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 transition-colors group">
                 <div className="flex items-center gap-3 text-gray-600 group-hover:text-[#032B5B]">
                   <Github size={18} />
                   <span className="text-sm font-medium">GitLab Repository</span>
                 </div>
                 <ExternalLink size={14} className="text-gray-400 group-hover:text-[#0FAAFF]" />
               </button>
               <button className="w-full flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 transition-colors group">
                 <div className="flex items-center gap-3 text-gray-600 group-hover:text-[#032B5B]">
                   <FileText size={18} />
                   <span className="text-sm font-medium">Architecture Docs</span>
                 </div>
                 <ExternalLink size={14} className="text-gray-400 group-hover:text-[#0FAAFF]" />
               </button>
             </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
            <h4 className="font-bold text-[#032B5B] mb-2 text-sm">Need Help?</h4>
            <p className="text-xs text-gray-500 mb-4 px-4">Reach out to your technical lead for project-specific queries.</p>
            <button className="text-[10px] font-bold text-white bg-[#0FAAFF] px-4 py-2 rounded uppercase tracking-wider hover:bg-[#0077B6] transition-colors">
              Contact Tech Lead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

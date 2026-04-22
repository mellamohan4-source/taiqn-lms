import { CheckCircle2, ChevronRight, Download, BookOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Courses() {
  const courses = [
    {
      id: 'functional',
      title: 'Functional Track',
      price: '₹48,500',
      duration: '4 Months',
      description: 'Master core business processes and modules essential for SAP functional consultants.',
      modules: ['Finance & Controlling (FICO)', 'Materials Management (MM)', 'Sales & Distribution (SD)', 'Production Planning (PP)', 'SuccessFactors', 'Human Capital Management (HCM)'],
      color: 'sap-blue'
    },
    {
      id: 'technical',
      title: 'Technical Track',
      price: '₹55,000',
      duration: '5 Months',
      description: 'Deep dive into SAP architecture, cloud platforms, and enterprise integrations.',
      modules: ['SAP Business Technology Platform (BTP)', 'Cloud Platform Integration (CPI)', 'ABAP Cloud', 'API Management', 'System Integrations', 'OData Services'],
      color: 'navy'
    },
    {
      id: 'hybrid',
      title: 'Hybrid Architect',
      price: '₹85,000',
      duration: '8 Months',
      description: 'The elite program. A complete Full Stack SAP Career Program designed by the founder.',
      modules: ['All Functional Modules', 'All Technical Architectures', 'Cross-Module Integration', 'Real-time Project "NexERP"', 'SADE Initiative Exposure', 'Direct Mentorship'],
      color: 'gold',
      featured: true
    }
  ];

  return (
    <div className="bg-bg-light min-h-screen">
      {/* Header */}
      <div className="bg-navy pt-20 pb-24 border-b border-navy-light text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-300 font-bold text-sm hover:text-white transition-colors mb-8 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Expert SAP Learning Paths</h1>
          <p className="text-gray-300 text-lg">Choose a specialization that aligns with your IT career goals. Premium curriculum with hands-on system access.</p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              key={course.id} 
              className={`bg-white rounded-2xl shadow-xl flex flex-col relative overflow-hidden ${course.featured ? 'ring-2 ring-gold transform lg:-translate-y-4' : 'border border-gray-100'}`}
            >
              {course.featured && (
                <div className="bg-gold text-navy font-bold text-xs uppercase tracking-wider py-1.5 text-center">
                  Recommended For Leaders
                </div>
              )}
              <div className="p-8 flex-1">
                <h2 className="text-2xl font-bold font-heading text-navy mb-2">{course.title}</h2>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-sap-blue">{course.price}</span>
                </div>
                <p className="text-gray-600 mb-8 min-h-[48px]">{course.description}</p>
                
                <h3 className="font-semibold text-navy mb-4 flex items-center gap-2">
                  <BookOpen size={18} className="text-gray-400" />
                  What you will learn:
                </h3>
                <ul className="space-y-3 mb-8">
                  {course.modules.map((mod, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className={`flex-shrink-0 mt-0.5 ${course.featured ? 'text-gold' : 'text-sap-blue'}`} />
                      <span className="text-gray-700 font-medium text-sm">{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 pt-0 mt-auto">
                <Link 
                  to="/admissions" 
                  className={`w-full block text-center py-4 rounded-xl font-bold transition-all duration-300 ${
                    course.featured 
                      ? 'bg-navy text-white hover:bg-sap-blue shadow-lg hover:shadow-xl' 
                      : 'bg-blue-50 text-sap-blue hover:bg-sap-blue hover:text-white'
                  }`}
                >
                  Enroll Now
                </Link>
                <button className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-navy transition-colors font-medium">
                  <Download size={16} /> Download Syllabus
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

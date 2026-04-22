import { ArrowRight, CheckCircle2, ChevronRight, Award, Briefcase, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sap-blue/10 via-white to-white"></div>
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-sap-blue font-medium text-sm mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sap-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sap-blue"></span>
                </span>
                Now Enrolling for Hybrid Architect Batch
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold font-heading text-navy leading-tight tracking-tight mb-6">
                SAP Solution <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sap-blue to-blue-800">
                  Architect Mastery
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Learn SAP. Build Confidence. Create Your Career. 
                Founder-led practical training blending enterprise software, 
                modern EdTech, and corporate consulting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/admissions" className="bg-sap-blue text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-navy transition-all duration-300 shadow-lg shadow-sap-blue/30 flex items-center justify-center gap-2">
                  Apply Now <ArrowRight size={20} />
                </Link>
                <Link to="/courses" className="bg-white text-navy border-2 border-gray-200 px-8 py-4 rounded-xl font-semibold text-lg hover:border-sap-blue hover:text-sap-blue transition-all duration-300 flex items-center justify-center">
                  View Courses
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/sap${i}/100/100`} alt="Alumni" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium text-gray-600">
                  Join <span className="text-navy font-bold">500+</span> successful alumni
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-sap-blue to-blue-300 rounded-[2rem] transform rotate-3 scale-105 opacity-20 blur-xl"></div>
              <div className="bg-navy rounded-[2rem] p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 22h20L12 2z" />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-white mb-6">Upcoming Batch Status</h3>
                
                <div className="space-y-4">
                  {[
                    { module: 'FICO / MM / SD', status: 'Filling Fast', progress: 80, color: 'bg-gold' },
                    { module: 'SAP BTP / CPI', status: 'Enrolling', progress: 45, color: 'bg-sap-blue' },
                    { module: 'Hybrid Architect', status: 'Limited Seats', progress: 90, color: 'bg-red-500' }
                  ].map((item, i) => (
                    <div key={i} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/5">
                      <div className="flex justify-between text-white font-medium mb-3">
                        <span>{item.module}</span>
                        <span className="text-sm px-2 py-1 bg-white/20 rounded text-xs tracking-wider uppercase">{item.status}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.progress}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                  <p className="text-gray-400 text-sm mb-4">Founder-led practical training. Next cohort starts in 15 days.</p>
                  <Link to="/contact" className="text-white font-medium hover:text-sap-blue inline-flex items-center gap-1 transition-colors">
                    Talk to Founder <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sap-blue font-bold tracking-wider uppercase text-sm mb-2">The Tatvihan Advantage</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-heading text-navy">Why Choose Tatvihan NexERP?</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Founder-Led Training", desc: "Learn directly from industry experts with real-world enterprise experience." },
              { icon: Briefcase, title: "Internal Product Exposure", desc: "Work on live SADE initiatives, HR tools, and AI Financial Engines." },
              { icon: Award, title: "Career Transformation", desc: "Structured learning pathways leading to guaranteed corporate placement assistance." }
            ].map((f, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-sap-blue/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-sap-blue">
                  <f.icon size={28} />
                </div>
                <h4 className="text-xl font-bold font-heading text-navy mb-3">{f.title}</h4>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Courses Teaser */}
      <section className="py-24 bg-navy text-white relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sap-blue rounded-full filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full filter blur-[100px] opacity-10 transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-2">Programs</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-heading">Accelerate Your SAP Career</h3>
            </div>
            <Link to="/courses" className="text-white hover:text-gold flex items-center gap-2 font-medium transition-colors">
              Explore All Programs <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
              <h4 className="text-2xl font-bold text-white mb-2">Hybrid Architect</h4>
              <div className="text-gold text-xl font-bold mb-6">₹85,000</div>
              <p className="text-gray-300 mb-8 border-b border-white/10 pb-8">
                The ultimate full-stack SAP career program covering both functional depth and technical architecture.
              </p>
              <ul className="space-y-4 mb-8">
                {['End-to-End Enterprise Flow', 'Technical Integrations', 'Live Project Capstone'].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="text-sap-blue" size={20} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/admissions" className="block w-full text-center bg-white text-navy font-bold py-3 rounded-xl hover:bg-sap-blue hover:text-white transition-colors">
                Apply Now
              </Link>
            </div>
            
            <div className="bg-sap-blue p-8 rounded-2xl shadow-2xl flex items-center relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 translate-x-1/4 -translate-y-1/4 scale-150">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
              </div>
              <div className="relative z-10">
                <h4 className="text-3xl font-bold font-heading mb-4 leading-tight text-white">Ready for your transformation?</h4>
                <p className="text-blue-100 mb-8 max-w-md text-lg">
                  Get personalized guidance from our team and find the right SAP learning path for your career goals.
                </p>
                <Link to="/contact" className="bg-navy text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:bg-white hover:text-navy transition-colors inline-block">
                  Book Counselling
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

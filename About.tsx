import { ArrowRight, Target, Users, BookOpen, Presentation, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-bg-light min-h-screen">
      {/* Hero section */}
      <section className="bg-navy text-white pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-300 font-bold text-sm hover:text-white transition-colors mb-8 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              Transforming SAP Education Through Practical Excellence
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed font-light mb-8">
              Founder-led, action-oriented training focused on career transformation through structured learning and direct enterprise product exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-16 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-sap-blue font-bold tracking-wider uppercase text-sm mb-3">Our Core Philosophy</h2>
              <h3 className="text-3xl font-heading font-bold text-navy mb-6">Built by consultants, for future consultants.</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Tatvihan NexERP was founded by <strong>Mella Mohan Kumar</strong> to bridge the gap between theoretical SAP knowledge and practical corporate demands. 
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We don't just teach modules; we expose you to real-world architectures. Our unique approach involves integrating students directly into our internal product initiatives, ensuring you graduate not just with a certificate, but with tangible experience.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Hands-on Nexus Platform Ecosystem",
                  "Guaranteed Live Project Exposure",
                  "Direct Mentorship by Founder",
                  "Corporate Resume & Interview Prep"
                ].map((item, i) => (
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    key={i} 
                    className="flex items-center gap-3 text-navy font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-sap-blue">
                      <ArrowRight size={14} />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-100 relative min-h-[400px]">
              <img 
                src="https://picsum.photos/seed/corporate/800/1000" 
                alt="Corporate Training" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent flex flex-col justify-end p-12">
                <blockquote className="text-white text-xl font-medium italic mb-4">
                  "Our mission is to create true architects who can design solutions, not just users who follow steps."
                </blockquote>
                <div className="text-gold font-bold">— Mella Mohan Kumar</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Initiatives */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sap-blue font-bold tracking-wider uppercase text-sm mb-2">Beyond The Classroom</h2>
            <h3 className="text-3xl font-heading font-bold text-navy">Internal Product Exposure</h3>
            <p className="mt-4 text-gray-600">Students in our premium tracks get hands-on experience building real EdTech, HR, and FinTech tools.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "NexERP Platform", color: "bg-blue-50 text-blue-600" },
              { icon: Presentation, title: "AI Financial Engine", color: "bg-green-50 text-green-600" },
              { icon: BookOpen, title: "Mini Bank AI", color: "bg-purple-50 text-purple-600" },
              { icon: Users, title: "HR Automation & SADE", color: "bg-orange-50 text-orange-600" }
            ].map((prod, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow bg-gray-50/50">
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${prod.color}`}>
                  <prod.icon size={24} />
                </div>
                <h4 className="font-bold font-heading text-navy">{prod.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

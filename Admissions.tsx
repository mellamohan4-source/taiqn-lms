import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Admissions() {
  return (
    <div className="bg-bg-light min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sap-blue font-bold text-sm hover:text-navy transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
        <div className="text-center mb-12">
          <span className="text-sap-blue font-bold tracking-wider uppercase text-sm mb-2 block">Take the next step</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-navy mb-4">Application Form</h1>
          <p className="text-lg text-gray-600">Register for the upcoming cohort of Tatvihan NexERP. Seats are limited to ensure quality mentorship.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100"
        >
          <form action="https://formsubmit.co/contact@taiqn.com" method="POST" className="space-y-6">
            {/* FormSubmit Configuration */}
            <input type="hidden" name="_subject" value="New Application for Tatvihan NexERP!" />
            <input type="hidden" name="_template" value="box" />
            <input type="hidden" name="_next" value="https://nexerp.taiqn.com/success" />
            
            {/* 
              This hidden field automatically emails the student an 'Activation/Welcome Link' 
              to the email address they type into the form below. 
            */}
            <input 
              type="hidden" 
              name="_autoresponse" 
              value="Welcome to Tatvihan NexERP! We are thrilled to receive your application. Our admissions committee is currently reviewing your profile. Here is what to expect next: 1) Application Review. 2) Fee Confirmation. 3) Portal Activation. Once approved, you can login to your dashboard at https://nexerp.taiqn.com/login . If you have immediate questions, feel free to reply to this email at contact@taiqn.com. Warm regards, The Tatvihan Admissions Team." 
            />
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-navy">Full Name <span className="text-red-500">*</span></label>
                <input required type="text" name="name" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sap-blue transition-all" placeholder="Enter your full name" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-navy">Phone Number <span className="text-red-500">*</span></label>
                <input required type="tel" name="phone" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sap-blue transition-all" placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-navy">Email Address <span className="text-red-500">*</span></label>
              <input required type="email" name="email" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sap-blue transition-all" placeholder="you@domain.com" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-navy">Highest Qualification <span className="text-red-500">*</span></label>
              <select required name="qualification" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sap-blue transition-all text-gray-700">
                <option value="">Select qualification</option>
                <option value="B.Tech / B.E">B.Tech / B.E</option>
                <option value="MCA">MCA</option>
                <option value="M.Tech">M.Tech</option>
                <option value="BBA / MBA">BBA / MBA</option>
                <option value="Other">Other Degree</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-navy">Select Program <span className="text-red-500">*</span></label>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { id: 'Functional Track', name: 'Functional Track', price: '₹48,500' },
                  { id: 'Technical Track', name: 'Technical Track', price: '₹55,000' },
                  { id: 'Hybrid Architect', name: 'Hybrid Architect', price: '₹85,000' }
                ].map(course => (
                  <label key={course.id} className="relative cursor-pointer">
                    <input type="radio" name="program" value={course.id} className="peer sr-only" required />
                    <div className="px-4 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 hover:bg-gray-100 peer-checked:bg-blue-50 peer-checked:border-sap-blue transition-all flex flex-col h-full text-center">
                      <span className="font-bold text-navy text-sm mb-1">{course.name}</span>
                      <span className="text-xs text-sap-blue font-bold">{course.price}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-navy">Preferred Batch <span className="text-red-500">*</span></label>
              <div className="flex gap-4">
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="batch" value="Weekday" className="peer sr-only" required />
                  <div className="py-3 text-center rounded-lg border border-gray-200 bg-white peer-checked:bg-navy peer-checked:text-white font-medium transition-all">Weekday</div>
                </label>
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="batch" value="Weekend" className="peer sr-only" required />
                  <div className="py-3 text-center rounded-lg border border-gray-200 bg-white peer-checked:bg-navy peer-checked:text-white font-medium transition-all">Weekend</div>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-navy">Message (Optional)</label>
              <textarea name="message" rows={3} className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sap-blue transition-all" placeholder="Any specific requirements or questions?"></textarea>
            </div>

            <button type="submit" className="w-full bg-sap-blue text-white font-bold py-4 rounded-xl text-lg hover:bg-navy transition-colors shadow-lg shadow-sap-blue/20">
              Submit Application
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

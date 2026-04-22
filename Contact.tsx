import { MapPin, Phone, Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="bg-bg-light min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sap-blue font-bold text-sm hover:text-navy transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-heading font-bold text-navy mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600">Have questions about our SAP programs or admission process? Our team is here to help you.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-sap-blue mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold font-heading text-navy text-lg mb-2">Our Academy</h3>
              <p className="text-gray-600">Whitefield, Bangalore<br/>Karnataka, India</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-sap-blue mb-4">
                <Phone size={24} />
              </div>
              <h3 className="font-bold font-heading text-navy text-lg mb-2">Phone</h3>
              <p className="text-gray-600">+91 7013385159</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-sap-blue mb-4">
                <Mail size={24} />
              </div>
              <h3 className="font-bold font-heading text-navy text-lg mb-2">Email</h3>
              <a href="mailto:contact@taiqn.com" className="text-sap-blue hover:underline">contact@taiqn.com</a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold font-heading text-navy mb-6">Send us a message</h2>
            <form action="https://formsubmit.co/contact@taiqn.com" method="POST" className="space-y-6">
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_subject" value="New Contact Form Message - Tatvihan NexERP" />
              <input type="hidden" name="_template" value="box" />
              
              <input 
                type="hidden" 
                name="_autoresponse" 
                value="Thank you for reaching out to Tatvihan NexERP! We have received your inquiry and our team will get back to you shortly." 
              />
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sap-blue focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sap-blue focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input 
                  type="text" 
                  name="inquiry_subject"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sap-blue focus:border-transparent transition-all"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sap-blue focus:border-transparent transition-all"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-navy text-white font-bold py-4 rounded-xl hover:bg-sap-blue transition-colors shadow-lg shadow-navy/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

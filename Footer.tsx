import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="https://nexerp.taiqn.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group" title="Visit NexERP Global Website">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-navy font-bold text-xl group-hover:bg-sap-blue group-hover:text-white transition-colors">
                T
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white leading-none">Tatvihan</span>
                <span className="font-sans font-medium text-sap-blue text-sm tracking-widest uppercase flex items-center gap-1">
                  NexERP <ExternalLink size={10} />
                </span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium SAP Solution Architect Mastery Program. Learn SAP. Build Confidence. Create Your Career.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sap-blue transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sap-blue transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sap-blue transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg text-white">Programs</h3>
            <ul className="space-y-4">
              <li><Link to="/courses" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Functional Track</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Technical Track</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Hybrid Architect</Link></li>
              <li><Link to="/admissions" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Corporate Training</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg text-white">Connect</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Contact Us</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Student Portal</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white hover:pl-1 text-sm transition-all">Admin Gateway</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-sap-blue flex-shrink-0 mt-0.5" size={18} />
                <span className="text-gray-400 text-sm">Whitefield, Bangalore<br/>India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-sap-blue flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">+91 7013385159</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-sap-blue flex-shrink-0" size={18} />
                <a href="mailto:contact@taiqn.com" className="text-gray-400 hover:text-white text-sm transition-colors">contact@taiqn.com</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-sap-blue font-bold opacity-50 flex-shrink-0">WWW</span>
                <a href="https://nexerp.taiqn.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors hover:underline">
                  nexerp.taiqn.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Tatvihan NexERP. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

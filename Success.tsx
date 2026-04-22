import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <div className="bg-bg-light min-h-[calc(100vh-80px)] py-20 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#032B5B]">
        <Link to="/" className="inline-flex items-center gap-2 text-sap-blue font-bold text-sm hover:text-navy transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
        <div className="bg-white rounded-3xl p-10 md:p-16 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 mb-8">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-4">Application Submitted!</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            Thank you for applying to Tatvihan NexERP. We've received your details and 
            sent a confirmation email to your inbox with the next steps.
          </p>
          
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-left w-full mb-8">
            <h3 className="font-heading font-bold text-navy mb-3">What happens next?</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="font-bold text-sap-blue">1.</span>
                <span>Our team will review your application profile within 24-48 hours.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-sap-blue">2.</span>
                <span>You will receive fee structure details and enrollment confirmation.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-sap-blue">3.</span>
                <span>Your student portal access will be activated upon completion.</span>
              </li>
            </ul>
          </div>

          <Link to="/" className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-sap-blue transition-colors group">
            Return to Homepage <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import { CreditCard, Download, ExternalLink, Calendar, CheckCircle2, Clock } from 'lucide-react';

export default function FeePortal() {
  const transactions = [
    { id: 'TXN-293847', date: '2023-10-15', amount: 15000, status: 'Completed', method: 'Razorpay' },
    { id: 'TXN-847291', date: '2023-11-15', amount: 15000, status: 'Completed', method: 'Bank Transfer' },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-400 text-xs font-medium uppercase mb-2">Total Program Fee</div>
          <div className="text-3xl font-bold text-[#032B5B]">₹55,000</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-400 text-xs font-medium uppercase mb-2 flex items-center justify-between">
            Paid Amount <CheckCircle2 size={14} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-emerald-600">₹30,000</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500 flex flex-col justify-between">
          <div className="text-gray-400 text-xs font-medium uppercase mb-2 flex items-center justify-between">
            Balance Due <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-[10px] font-bold">OVERDUE</span>
          </div>
          <div className="text-3xl font-bold text-red-600">₹25,000</div>
          <div className="text-[10px] text-red-500 mt-2 flex items-center gap-1">
            <Clock size={12} /> Due on 15 Dec 2023
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Action Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="bg-[#032B5B] px-6 py-4">
               <h3 className="text-white font-medium">Make a Payment</h3>
             </div>
             <div className="p-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                  <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-6">Proceed to pay your pending balance through our secure payment gateway.</p>
                  <button className="bg-[#0FAAFF] hover:bg-[#0077B6] text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider transition-colors inline-block w-full sm:w-auto">
                    Pay ₹25,000 via Razorpay
                  </button>
                  <div className="mt-4 flex items-center justify-center gap-4 text-gray-400">
                    <span className="text-[10px] uppercase font-bold tracking-wider">Accepts</span>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <span className="text-xs">UPI</span>
                    <span className="text-xs">Credit/Debit</span>
                    <span className="text-xs">Netbanking</span>
                  </div>
                </div>
             </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h3 className="font-bold text-[#032B5B] mb-6 flex items-center gap-2">
               <span className="text-[#0FAAFF]">■</span> Transaction History
             </h3>
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 font-medium">Date</th>
                      <th className="py-3 px-4 font-medium">Transaction ID</th>
                      <th className="py-3 px-4 font-medium">Method</th>
                      <th className="py-3 px-4 font-medium">Amount</th>
                      <th className="py-3 px-4 font-medium text-right">Receipt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((txn, i) => (
                      <tr key={txn.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 text-gray-600 font-medium">{txn.date}</td>
                        <td className="py-4 px-4 text-[#032B5B] font-medium">{txn.id}</td>
                        <td className="py-4 px-4 text-gray-500 text-xs">{txn.method}</td>
                        <td className="py-4 px-4 font-bold text-gray-700">₹{txn.amount.toLocaleString()}</td>
                        <td className="py-4 px-4 text-right">
                          <button className="text-[#0FAAFF] hover:text-[#032B5B] transition-colors"><Download size={16} className="inline" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#032B5B] to-[#0A4A8F] p-6 rounded-xl shadow-lg text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-[#D4AF37]" />
               Payment Installments
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/70">15 Oct 2023</span>
                <span className="font-bold line-through text-white/50">₹15,000</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/70">15 Nov 2023</span>
                <span className="font-bold line-through text-white/50">₹15,000</span>
              </div>
              <div className="flex justify-between items-center text-sm bg-white/10 p-2 rounded border border-white/20">
                <span className="font-bold">15 Dec 2023</span>
                <span className="font-bold text-[#D4AF37]">₹25,000</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-sm text-gray-600">
            <h4 className="font-bold text-[#032B5B] mb-2">Alternative Payment Methods</h4>
            <p className="mb-4 text-xs">For offline payments, RTGS/NEFT, or corporate sponsorships, please find our bank details below.</p>
            <div className="space-y-2 text-xs font-mono bg-white p-3 rounded border border-gray-100">
              <div className="flex justify-between"><span className="text-gray-400 font-sans uppercase">Bank</span> <strong>HDFC Bank</strong></div>
              <div className="flex justify-between"><span className="text-gray-400 font-sans uppercase">A/C Name</span> <strong>Tatvihan NexERP</strong></div>
              <div className="flex justify-between"><span className="text-gray-400 font-sans uppercase">A/C No</span> <strong>12345678901234</strong></div>
              <div className="flex justify-between"><span className="text-gray-400 font-sans uppercase">IFSC</span> <strong>HDFC0001234</strong></div>
            </div>
            <p className="mt-4 text-[10px] text-gray-400 uppercase tracking-wide">
              Please share UTR number with admin after transfer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

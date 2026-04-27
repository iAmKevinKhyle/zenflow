import React from 'react';
import { 
  DollarSign, TrendingUp, ArrowUpRight, ArrowDownLeft, 
  BarChart3, Calendar, Download, PieChart, CreditCard 
} from 'lucide-react';

const RevenuePage = () => {
  const stats = [
    { label: "Total GMV", value: "₱842,500", detail: "Total booking value", icon: <BarChart3 size={20}/>, color: "bg-blue-50 text-blue-600" },
    { label: "Platform Commission", value: "₱126,375", detail: "Net revenue (15%)", icon: <TrendingUp size={20}/>, color: "bg-teal-50 text-teal-600" },
    { label: "Pending Payouts", value: "₱42,100", detail: "Owed to therapists", icon: <CreditCard size={20}/>, color: "bg-orange-50 text-orange-600" },
    { label: "Total Withdrawals", value: "₱78,000", detail: "Processed via GCash", icon: <ArrowUpRight size={20}/>, color: "bg-purple-50 text-purple-600" },
  ];

  const recentTransactions = [
    { id: "REV-9921", date: "Apr 27", type: "Commission", source: "Booking BK-9921", method: "Online", amount: 127.50, status: "Settled" },
    { id: "REV-9920", date: "Apr 27", type: "Payout", source: "Therapist: Maria S.", method: "GCash", amount: -4500.00, status: "Completed" },
    { id: "REV-9919", date: "Apr 26", type: "Commission", source: "Booking BK-9918", method: "COS", amount: 150.00, status: "Pending Deduct" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Financial Overview</h1>
            <p className="text-gray-500 font-medium">Track platform growth and therapist payouts.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition">
              <Calendar size={18} /> Last 30 Days
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition shadow-lg">
              <Download size={18} /> Financial Report
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mb-4`}>
                {stat.icon}
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">{stat.value}</h3>
              <p className="text-xs text-gray-400 mt-2 font-medium">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main: Transaction Ledger */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Revenue Ledger</h2>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-gray-50 text-gray-500 rounded-lg text-xs font-bold hover:bg-teal-50 hover:text-teal-600 transition">Inflow</button>
                <button className="px-4 py-1.5 bg-gray-50 text-gray-500 rounded-lg text-xs font-bold hover:bg-teal-50 hover:text-teal-600 transition">Outflow</button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Description</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Method</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Amount</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${tx.amount > 0 ? 'bg-teal-50 text-teal-600' : 'bg-orange-50 text-orange-600'}`}>
                            {tx.amount > 0 ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{tx.type}</p>
                            <p className="text-[10px] text-gray-400 font-mono uppercase">{tx.source}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[10px] font-black uppercase px-2 py-1 rounded bg-gray-100 text-gray-500">
                          {tx.method}
                        </span>
                      </td>
                      <td className={`px-8 py-6 text-right font-black ${tx.amount > 0 ? 'text-teal-600' : 'text-gray-900'}`}>
                        {tx.amount > 0 ? `+₱${tx.amount.toFixed(2)}` : `-₱${Math.abs(tx.amount).toFixed(2)}`}
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                          tx.status === 'Settled' || tx.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar: Method Breakdown */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <PieChart size={18} className="text-teal-600" />
                Payment Mix
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-gray-500 uppercase">Cash on Service (COS)</span>
                    <span className="text-gray-900">65%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-400 h-full w-[65%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-gray-500 uppercase">Online Payments</span>
                    <span className="text-gray-900">35%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-full w-[35%]"></div>
                  </div>
                </div>
              </div>
              <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] text-gray-400 leading-relaxed italic">
                  * COS commissions are automatically deducted from therapist wallet balances.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RevenuePage;
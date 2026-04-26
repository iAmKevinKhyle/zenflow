import React from 'react';
import { 
  TrendingUp, Wallet, 
  Download, Filter 
} from 'lucide-react';
import TransactionRow from '../../components/TransactionRow';

const Earnings = () => {
  // Mock Data
  const stats = [
    { label: "This Week", amount: "₱5,450", trend: "+12%" },
    { label: "Pending Payout", amount: "₱1,200", trend: "Processing" },
    { label: "Total Earned", amount: "₱42,800", trend: "Lifetime" },
  ];

  const transactions = [
    { id: "TX-102", type: "Booking", customer: "Juan Dela Cruz", date: "Apr 26", method: "COS", amount: 850, status: "Collected" },
    { id: "TX-101", type: "Booking", customer: "Sarah G.", date: "Apr 26", method: "Online", amount: 1200, status: "In Wallet" },
    { id: "TX-099", type: "Withdrawal", customer: "GCash Transfer", date: "Apr 24", method: "Payout", amount: -2500, status: "Completed" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Earnings & Payouts</h1>
            <p className="text-gray-500">Track your income and manage your wallet.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition">
              <Download size={18} /> Export CSV
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-2xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition">
              Withdraw Funds
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <h3 className="text-3xl font-black text-gray-900 mb-2">{stat.amount}</h3>
              <span className={`text-xs font-bold ${stat.trend.includes('+') ? 'text-green-500' : 'text-teal-600'}`}>
                {stat.trend}
              </span>
              <div className="absolute -right-4 -bottom-4 text-gray-50 opacity-50">
                <TrendingUp size={100} />
              </div>
            </div>
          ))}
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button className="text-gray-400 hover:text-teal-600 transition">
              <Filter size={20} />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <tr>
                  <th className="px-8 py-4">Transaction / ID</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4">Method</th>
                  <th className="px-8 py-4 text-right">Amount</th>
                  <th className="px-8 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((tx) => (
                  <TransactionRow key={tx.id} tx={tx} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Earnings;
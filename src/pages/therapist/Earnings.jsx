import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  Wallet,
  Download,
  Filter,
} from "lucide-react";
import TransactionRow from "./TransactionRow";
import {
  getDashboardStats,
  getTherapistTransactions,
} from "../../services/therapistServices";
import toast from "react-hot-toast";
import { normalizeTransactions } from "../../utils/formatters";
import Loading from "../../components/Loading";
import Empty from "../../components/Empty";

const Earnings = () => {
  const [stats, setStats] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all'); // 'all', 'payment', 'payout'
const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadEarningsData = async () => {
      try {
        // 1. Fetch the raw data from your service
        const [statsRes, transRes] = await Promise.all([
          getDashboardStats(),
          getTherapistTransactions(),
        ]);

        if (statsRes.success) {
          setStats(statsRes.data.stats);
        }

        if (transRes.success) {
          // 2. APPLY NORMALIZATION HERE
          const cleanData = normalizeTransactions(transRes.data);

          // 3. Save the clean, formatted data to state
          setTransactions(cleanData);
        }
      } catch (error) {
        console.error("Error loading earnings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEarningsData();
  }, []);

  const exportToCSV = () => {
    const headers = ["Date,Type,Label,Method,Amount,Status\n"];
    const rows = transactions.map(
      (tx) =>
        `${tx.date},${tx.rawType},${tx.displayLabel},${tx.method},${tx.displayAmount},${tx.status}`,
    );

    const blob = new Blob([headers + rows.join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Earnings_${new Date().toLocaleDateString()}.csv`;
    a.click();
  };

  const filteredTransactions = transactions.filter((tx) => {
    const matchesType = filterType === "all" || tx.rawType === filterType;
    const matchesSearch =
      tx.displayLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.subLabel.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  if (loading)
    return <Loading />

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Earnings & Payouts
            </h1>
            <p className="text-gray-500">
              Track your income and manage your wallet.
            </p>
          </div>
          <div className="flex gap-3">
            {/* CSV Button now functional */}
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition"
            >
              <Download size={18} /> Export CSV
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden"
            >
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                {stat.label}
              </p>
              <h3 className="text-3xl font-black text-gray-900 mb-2">
                {stat.amount}
              </h3>
              <span
                className={`text-xs font-bold ${stat.trend.includes("+") ? "text-green-500" : "text-teal-600"}`}
              >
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
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Search Input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="w-full bg-gray-50 border-none rounded-xl py-2 pl-4 pr-10 text-xs font-bold"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Type Filter */}
              <select
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-gray-50 border-none rounded-xl py-2 px-4 text-[10px] font-black uppercase tracking-widest text-gray-500"
              >
                <option value="all">All Types</option>
                <option value="payment">Earnings</option>
                <option value="payout">Withdrawals</option>
              </select>
            </div>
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
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx) => (
                    <TransactionRow key={tx.id} tx={tx} />
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-8 py-20 text-center text-gray-400 font-bold"
                    >
                      <Empty />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Earnings;

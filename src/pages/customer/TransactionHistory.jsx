import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, ArrowUpRight, ArrowDownLeft, 
  ChevronLeft, ChevronRight, Loader2, Search 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getMyTransactions } from "../../services/customerService";

const TransactionHistory = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const limit = 10;

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const response = await getMyTransactions(currentPage, limit);
        setTransactions(response.data);
        setPagination(response.pagination);
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, [currentPage]);

  const getIcon = (type) => {
    switch (type) {
      case 'topup': case 'refund': return <ArrowDownLeft className="text-green-600" size={20} />;
      case 'payment': case 'payout': return <ArrowUpRight className="text-red-600" size={20} />;
      default: return <Search size={20} />;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-50 text-green-700';
      case 'pending': return 'bg-orange-50 text-orange-700';
      case 'failed': return 'bg-red-50 text-red-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Sticky Header */}
      <div className="bg-white border-b border-slate-100 py-6 px-6 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 hover:bg-slate-50 rounded-2xl text-slate-600 transition"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Transaction History</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-teal-600 mb-4" size={32} />
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Loading Ledger...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div 
                key={tx._id} 
                className="bg-white p-5 rounded-[28px] border border-white shadow-sm flex items-center justify-between group hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ${tx.type === 'topup' || tx.type === 'refund' ? 'bg-green-50' : 'bg-red-50'}`}>
                    {getIcon(tx.type)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 capitalize leading-none mb-1">
                      {tx.type === 'payment' ? `Booking: ${tx.bookingId?.service?.name || 'Session'}` : tx.type}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {new Date(tx.createdAt).toLocaleDateString('en-US', { 
                        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-lg font-black ${tx.type === 'topup' || tx.type === 'refund' ? 'text-green-600' : 'text-slate-900'}`}>
                    {tx.type === 'topup' || tx.type === 'refund' ? '+' : '-'} ₱{tx.amount.toLocaleString()}
                  </p>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${getStatusStyle(tx.status)}`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}

            {/* Pagination Controls */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between pt-8">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition"
                >
                  <ChevronLeft size={18} /> Previous
                </button>
                
                <span className="text-sm font-black text-slate-400">
                  Page {currentPage} of {pagination.pages}
                </span>

                <button
                  disabled={currentPage === pagination.pages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            )}
            
            {transactions.length === 0 && (
              <div className="text-center py-20">
                <p className="text-slate-400 font-medium">No transactions found.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
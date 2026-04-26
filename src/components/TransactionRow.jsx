import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import React from "react";

const TransactionRow = ({ tx }) => {
  return (
    <tr className="hover:bg-gray-50/50 transition">
      <td className="px-8 py-6">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-lg ${tx.amount > 0 ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}
          >
            {tx.amount > 0 ? (
              <ArrowDownLeft size={16} />
            ) : (
              <ArrowUpRight size={16} />
            )}
          </div>
          <div>
            <p className="font-bold text-gray-900">{tx.customer}</p>
            <p className="text-[10px] text-gray-400 font-mono">{tx.id}</p>
          </div>
        </div>
      </td>
      <td className="px-8 py-6 text-sm text-gray-600 font-medium">{tx.date}</td>
      <td className="px-8 py-6">
        <span className="text-[10px] font-black uppercase px-2 py-1 rounded bg-gray-100 text-gray-500">
          {tx.method}
        </span>
      </td>
      <td
        className={`px-8 py-6 text-right font-black ${tx.amount > 0 ? "text-gray-900" : "text-red-500"}`}
      >
        {tx.amount > 0 ? `₱${tx.amount}` : `-₱${Math.abs(tx.amount)}`}
      </td>
      <td className="px-8 py-6 text-center">
        <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase">
          {tx.status}
        </span>
      </td>
    </tr>
  );
};

export default TransactionRow;

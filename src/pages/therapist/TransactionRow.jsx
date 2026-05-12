import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import React from "react";

const TransactionRow = ({ tx }) => {
  const isPayout = tx.rawType === "payout" || tx.rawType === "withdrawal";
  const isPending = tx.rawStatus === "pending";

  return (
    <tr className="hover:bg-gray-50/50 transition-colors">
      <td className="px-8 py-5">
        <div className="flex items-center gap-3">
          {/* Icon Container colored by Type */}
          <div
            className={`p-2 rounded-lg ${isPayout ? "bg-orange-50 text-orange-600" : "bg-teal-50 text-teal-600"}`}
          >
            {isPayout ? (
              <ArrowUpRight size={16} />
            ) : (
              <ArrowDownLeft size={16} />
            )}
          </div>
          <div>
            {/* Using normalized labels */}
            <p className="text-sm font-black text-gray-900">
              {tx.displayLabel}
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
              {tx.subLabel}
            </p>
          </div>
        </div>
      </td>

      <td className="px-8 py-5 text-xs font-bold text-gray-600">{tx.date}</td>

      <td className="px-8 py-5">
        <span className="text-[10px] font-black px-3 py-1 bg-gray-100 rounded-full text-gray-400 uppercase tracking-tight">
          {tx.method}
        </span>
      </td>

      <td
        className={`px-8 py-5 text-right font-black text-sm ${isPayout ? "text-gray-900" : "text-teal-600"}`}
      >
        {/* Formatting the amount with + or - and currency */}
        {isPayout ? "" : "+"}
        {tx.displayAmount.toLocaleString("en-PH", {
          style: "currency",
          currency: "PHP",
        })}{!isPayout && <span className="text-red-500"> (-10%)</span>}
      </td>

      <td className="px-8 py-5 text-center">
        {/* Dynamic status badge colors */}
        <span
          className={`text-[9px] font-black px-2 py-1 rounded-md uppercase tracking-widest ${
            isPending
              ? "bg-amber-50 text-amber-600"
              : tx?.status?.toLowerCase() === "rejected"
                ? "bg-red-50 text-red-600"
                : "bg-green-50 text-green-600"
          }`}
        >
          {tx.status}
        </span>
      </td>
    </tr>
  );
};

export default TransactionRow;

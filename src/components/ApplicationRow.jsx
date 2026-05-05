import dayjs from "dayjs";
import { ChevronRight, Clock, FileText, MessageCircle } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const ApplicationRow = ({ app }) => {  
  console.log(app);
  
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all group">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 font-black text-xl">
            {app?.firstName?.charAt(0) || "?"}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-lg">
                {app?.firstName
                  ? `${app?.firstName} ${app?.lastName}`
                  : app?.email}
              </h3>
            </div>
            <p className="text-sm text-gray-500 font-medium flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Clock size={14} />{" "}
                {dayjs(app?.createdAt)?.format("MMM D, YYYY")}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle size={14} />{" "}
                {app?.email}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-1 md:text-right px-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              Current Status
            </p>
            <span className="text-sm font-black text-gray-900 capitalize">
              {app.status.replace("_", " ")}
            </span>
          </div>
          <Link
            to={`/admin/verify/${app._id}`}
            className="p-4 bg-gray-50 text-gray-400 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ApplicationRow;

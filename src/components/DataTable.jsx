import { ChevronLeft, ChevronRight, CircleSlash2 } from "lucide-react";

const DataTable = ({
  columns = [],
  data = [],
  pagination,
  onPageChange,
  loading = false,
}) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Scroll Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left table-auto border-collapse">
          {/* Header */}
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{
                    maxWidth: col.maxWidth || "300px",
                    minWidth: col.minWidth || "120px",
                  }}
                  className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-10 text-gray-400"
                >
                  Loading...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-10 text-gray-400"
                >
                  <div className="text-center bg-white rounded-3xl">
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                      <CircleSlash2 size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      No data found.
                    </h3>
                    <p className="text-gray-500">it's a little lonely here!</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-8 py-6"
                      style={{
                        maxWidth: col.maxWidth || "300px",
                      }}
                    >
                      <div
                        className="text-sm text-gray-600 truncate whitespace-nowrap"
                        title={!col.render ? row[col.key] : ""}
                      >
                        {col.render ? col.render(row) : row[col.key]}
                      </div>
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-5 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
          Showing page {pagination?.page || 0} of {pagination?.pages || 0} pages
          — [{pagination?.total || 0} total items]
        </p>

        <div className="flex gap-2">
          <button
            disabled={!pagination?.hasPrevPage}
            onClick={() => onPageChange(pagination.page - 1)}
            className="p-2 border border-gray-200 rounded-xl text-gray-400 hover:bg-gray-50 disabled:opacity-40"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            disabled={!pagination?.hasNextPage}
            onClick={() => onPageChange(pagination.page + 1)}
            className="p-2 border border-gray-200 rounded-xl text-gray-400 hover:bg-gray-50 disabled:opacity-40"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;

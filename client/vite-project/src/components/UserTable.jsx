import { ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";

function UserTable({ users, currentPage, totalPages, setCurrentPage, onEdit, onDelete }) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Email
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Phone
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Created
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-800">
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white font-medium">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-white">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-white">
                    {user.phone}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === "Active" ? "bg-green-500 text-gray-900" : "bg-red-500 text-white"}`}>
                      {user.status === "InActive" ? "InActive" : user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => onEdit(user)} className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-500 text-gray-900 rounded-lg hover:bg-green-400 font-semibold">
                        <Edit size={16} /> Edit
                      </button>
                      <button onClick={() => onDelete(user._id)} className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-500 text-white rounded-lg hover:bg-red-400 font-semibold">
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-12 text-gray-400"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-800 flex justify-between items-center bg-gray-800">
        <div className="text-sm text-gray-400">Page {currentPage} of {totalPages}</div>

        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center gap-1 px-3 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 disabled:opacity-50">
            <ChevronLeft size={16} /> Prev
          </button>
          <button 
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 px-3 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 disabled:opacity-50">
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserTable;

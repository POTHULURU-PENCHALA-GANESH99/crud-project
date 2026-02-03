import React, { useEffect, useState } from "react";
import { Check, Users, X } from "lucide-react";
import StatsCard from "./components/statsCard";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import UserModel from "./components/UserModel";
import {
  getUsers,
  searchUsers,
  getStats,
  addUser,
  updateUser,
  deleteUser,
} from "./api/userApi";

function App() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModelOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "Active",
  });

  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerpage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(0);

  const status = ["Active", "Inactive"];

  const fetchStats = async () => {
    const data = await getStats();
    setStats(data);
  };

  const fetchusers = async () => {
    const data = await getUsers(currentPage, itemsPerpage);
    setUsers(data.users);
    setTotalPages(data.totalPages);
    setTotalUsers(data.totalUsers);
    fetchStats();
  };

  const handleSearch = async () => {
    const data = await searchUsers(searchTerm, currentPage, itemsPerpage);
    setUsers(data.users);
    setTotalPages(data.totalPages);
    setTotalUsers(data.totalUsers);
  };

  useEffect(() => {
    fetchusers();
  }, [currentPage, itemsPerpage]);

  useEffect(() => {
    if (searchTerm) handleSearch();
    else fetchusers();
  }, [searchTerm]);

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone)
      return alert("Fill all fields");
    setLoading(true);

    try {
      if (editingItem) await updateUser(editingItem._id, formData);
      else await addUser(formData);
      fetchusers();
      closeModel();
    } catch (error) {
      alert(error.message);
    }
    setLoading(false);
    closeModel();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure")) {
      await deleteUser(id);
      fetchusers();
    }
  };

  const openModel = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({ name: "", email: "", phone: "", status: "Active" });
    }
    setIsModelOpen(true);
  };

  const closeModel = () => {
    setIsModelOpen(false);
    setEditingItem(null);
    setFormData({ name: "", email: "", phone: "", status: "Active" });
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 shadow-xl border-b border-gary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500 rounded-lg">
              <Users size={28} className="text-gray-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                User Management
              </h1>
              <p className="text-1xl font-bold text-white">
                MERN Stack Application
              </p>
            </div>
          </div>
          <button
            onClick={() => openModel()}
            className="flex items-center gap-2 bg-green-500 text-gray-900 px-5 py-2.5 rounded-lg hover:bg-green-400 transition-colors shadow-lg font-semibold"
          >
            + Add User
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard 
          title="Total Users"
          value={{number :stats.total}}
          icon={<Users/>}
          bgIcon="bg-indigo-500"
          iconColor="text-white"
          gradient="from-indigo-900 to-indigo-700"
          stats={stats} />
          <StatsCard 
          title="Active Users"
          value={{number :stats.active}}
          icon={<Check />}
          bgIcon="bg-green-500"
          iconColor="text-white"
          gradient="from-green-900 to-green-700"
          stats={stats} />
          <StatsCard 
          title="Inactive Users"
          value={{number :stats.inactive}}
          icon={<X />}
          bgIcon="bg-red-500"
          iconColor="text-white"
          gradient="from-red-900 to-red-700"
          stats={stats} />
        </div>
        

        <SearchBar
          value={searchTerm}
          onchange={(e) => setSearchTerm(e)}
          onClear={()=> {
            setSearchTerm("");
            setCurrentPage(1);
          }}
          itemsPerpage={itemsPerpage}
          onItemsPerpageChange={(e) => {
            setItemsPerPage(parseInt(e.target.value));
            setCurrentPage(1);
          }}
          currentPage={currentPage}
          totalUsers={totalUsers}
        />

        <UserTable
          users={users}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          onEdit={openModel}
          onDelete={handleDelete}
        />
      </main>

      {isModalOpen && (
        <UserModel
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onClose={closeModel}
          loading={loading}
          status={status}
        />
      )}
    </div>
  );
}

export default App;


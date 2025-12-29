import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // Import the helper
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // AI Feature States
  const [aiText, setAiText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const getToken = () => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored).token : null;
  };

  const fetchUsers = async (pageNumber) => {
    try {
      setLoading(true);
      const token = getToken();
      if (!token) return;
      
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // FIX 1: Use 'api.get'
      const { data } = await api.get(`/api/auth/users?pageNumber=${pageNumber}`, config);
      
      setUsers(data.users);
      setTotalPages(data.pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchUsers(page);
  }, [user, page]);

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStatusToggle = async (userId, currentStatus) => {
    if(!window.confirm(`Are you sure you want to ${currentStatus === 'active' ? 'deactivate' : 'activate'} this user?`)) return;
    try {
      const token = getToken();
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // FIX 2: Use 'api.put'
      await api.put(`/api/auth/users/${userId}/status`, {}, config);
      
      toast.success("User status updated");
      fetchUsers(page); 
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleAISimulation = async () => {
    if (!aiText.trim()) {
        toast.error("Please enter some text to analyze");
        return;
    }

    setAiLoading(true);
    setAiResult(null);
    try {
        const token = getToken();
        const config = { headers: { Authorization: `Bearer ${token}` } };
        
        // FIX 3: Use 'api.post' for AI
        const { data } = await api.post('/api/ai/analyze', {
            text: aiText 
        }, config);
        
        setAiResult({
            summary: data.summary,
            tags: data.tags
        });
        toast.success("AI Analysis Complete");
    } catch (error) {
        toast.error("AI Simulation Failed");
    } finally {
        setAiLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-4">
            <span className="font-medium hidden md:block">Welcome, {user?.fullName}</span>
            <button onClick={() => navigate('/profile')} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">My Profile</button>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow mb-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">User Management</h2>
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="p-2 border rounded w-64"
            />
        </div>

        {loading ? (
            <div className="flex justify-center p-8">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        ) : (
        <>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
              <thead>
                  <tr className="bg-gray-100 border-b">
                      <th className="p-3">Full Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                  </tr>
              </thead>
              <tbody>
                  {filteredUsers.length > 0 ? filteredUsers.map(u => (
                      <tr key={u._id} className="border-b hover:bg-gray-50">
                          <td className="p-3 font-medium">{u.fullName}</td>
                          <td className="p-3 text-gray-600">{u.email}</td>
                          <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100'}`}>{u.role}</span></td>
                          <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{u.status || 'active'}</span></td>
                          <td className="p-3">
                            <button onClick={() => handleStatusToggle(u._id, u.status || 'active')} className={`${u.status === 'active' ? 'text-red-500' : 'text-green-500'} hover:underline font-bold`}>
                              {u.status === 'active' ? 'Deactivate' : 'Activate'}
                            </button>
                          </td>
                      </tr>
                  )) : <tr><td colSpan="5" className="p-4 text-center">No users found.</td></tr>}
              </tbody>
          </table>
        </div>
        
        <div className="mt-4 flex justify-center gap-4">
            <button disabled={page === 1} onClick={() => setPage(page - 1)} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Previous</button>
            <span className="py-2">Page {page} of {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Next</button>
        </div>
        </>
        )}
      </div>

      <div className="bg-white p-6 rounded shadow">
         <h2 className="text-xl font-bold mb-4">✨ AI Text Simulation</h2>
         <p className="text-gray-600 mb-4">Enter text below to generate a summary and tags.</p>
         
         <textarea 
            className="w-full p-3 border rounded mb-4"
            rows="3"
            placeholder="Type something here..."
            value={aiText}
            onChange={(e) => setAiText(e.target.value)}
         />

         <button 
            onClick={handleAISimulation} 
            disabled={aiLoading}
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
         >
            {aiLoading ? "Analyzing..." : "Generate AI Summary"}
         </button>

         {aiResult && (
            <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded">
                <h3 className="font-bold text-indigo-800 mb-2">Analysis Result:</h3>
                <p className="text-gray-700 mb-3">{aiResult.summary}</p>
                <div className="flex gap-2">
                    {aiResult.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-white text-indigo-600 text-xs font-bold rounded border border-indigo-200">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
         )}
      </div>
    </div>
  );
};

export default AdminDashboard;
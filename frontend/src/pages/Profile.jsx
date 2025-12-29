import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api'; // Import the helper
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Load current user data into form
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        password: '',
        confirmPassword: ''
      });
    }
  }, [user]);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const token = JSON.parse(localStorage.getItem('user')).token;
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // FIX: Use 'api.put'
      const { data } = await api.put('/api/auth/profile', {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password || undefined 
      }, config);

      login(data); // Update local context with new user data
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>
        <form onSubmit={onSubmit}>
          <label className="block mb-2 text-sm font-bold">Full Name</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={onChange} className="w-full p-2 mb-4 border rounded" />
          
          <label className="block mb-2 text-sm font-bold">Email</label>
          <input type="email" name="email" value={formData.email} onChange={onChange} className="w-full p-2 mb-4 border rounded" />
          
          <label className="block mb-2 text-sm font-bold">New Password (Optional)</label>
          <input type="password" name="password" placeholder="Leave blank to keep current" onChange={onChange} className="w-full p-2 mb-4 border rounded" />
          
          <label className="block mb-2 text-sm font-bold">Confirm New Password</label>
          <input type="password" name="confirmPassword" onChange={onChange} className="w-full p-2 mb-6 border rounded" />
          
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
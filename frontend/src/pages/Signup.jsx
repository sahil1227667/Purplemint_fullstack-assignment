import { useState } from 'react';
import api from '../api'; // Importing your new helper
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Signup = () => {
  const [formData, setFormData] = useState({ 
    fullName: '', 
    email: '', 
    password: '', 
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    
    // PDF Requirement: Password Confirmation Matching
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // PDF Requirement: Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Invalid email format");
      return;
    }

    try {
      setIsLoading(true);
      const { confirmPassword, ...registerData } = formData; 
      
      // FIX: Use 'api' helper and pass the data correctly
      await api.post('/api/auth/register', registerData);
      
      toast.success('Registration Successful! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <form onSubmit={onSubmit}>
          <input type="text" name="fullName" placeholder="Full Name" onChange={onChange} className="w-full p-2 mb-4 border rounded" required />
          <input type="email" name="email" placeholder="Email" onChange={onChange} className="w-full p-2 mb-4 border rounded" required />
          <input type="password" name="password" placeholder="Password (Min 6 chars)" onChange={onChange} className="w-full p-2 mb-4 border rounded" required minLength="6" />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={onChange} className="w-full p-2 mb-6 border rounded" required />
          
          <button type="submit" disabled={isLoading} className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 flex justify-center">
            {isLoading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : "Sign Up"}
          </button>
        </form>
        <p className="mt-4 text-center">
          Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  getMe, 
  getAllUsers, 
  updateUserProfile,
  toggleUserStatus // <--- This connects the function you just added
} = require('../controllers/authController'); 
const { protect } = require('../middleware/authMiddleware');

// Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Private Routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateUserProfile);
router.get('/users', protect, getAllUsers);
router.put('/users/:id/status', protect, toggleUserStatus); // <--- The new route

module.exports = router;
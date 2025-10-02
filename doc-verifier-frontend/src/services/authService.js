import axios from 'axios';

const API = 'http://localhost:5000/api/users';

// Attach token to axios headers globally
export const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Register a new user
export const registerUser = async (email, password) => {
  const res = await axios.post(`${API}/register`, { email, password });
  return res.data;
};

// Login and receive token + user info
export const loginUser = async (email, password) => {
  try {
    const res = await axios.post(`${API}/login`, { email, password });
    console.log('Login response:', res.data);
    const { token, user } = res.data;

    if (!token || typeof token !== 'string' || token.split('.').length !== 3) {
      throw new Error('Invalid token format');
    }

    localStorage.setItem('token', token);
    setAuthToken(token);

    return { token, user };
  } catch (err) {
    console.error('Login failed:', err);
    throw err;
  }
};


// Get current user profile
export const getCurrentUser = async () => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No token found');
  setAuthToken(token);

  const res = await axios.get(`${API}/me`);
  return res.data;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('token');
  setAuthToken(null);
};

// Get all users (admin only)
export const getAllUsers = async (token) => {
  setAuthToken(token);
  const res = await axios.get(`${API}`);
  return res.data;
};

// Delete a user by ID (admin only)
export const deleteUser = async (userId, token) => {
  setAuthToken(token);
  const res = await axios.delete(`${API}/${userId}`);
  return res.data;
};

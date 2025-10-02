import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const isValidToken = (token) => {
    return typeof token === 'string' && token.split('.').length === 3;
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && isValidToken(token)) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('token');
        setUser(null);
      }
    }
  }, []);

  const login = (token) => {
    console.log('Received token:', token); // ✅ debug line
    if (isValidToken(token)) {
      localStorage.setItem('token', token);
      const decoded = jwtDecode(token);
      setUser(decoded);
    } else {
      console.error('Login failed: Invalid token');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

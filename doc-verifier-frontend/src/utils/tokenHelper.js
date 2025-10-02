import jwtDecode from 'jwt-decode';

export const getToken = () => {
  return localStorage.getItem('token');
};

export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (err) {
    console.error('Invalid token:', err);
    return null;
  }
};

export const getUserRole = () => {
  const decoded = decodeToken();
  return decoded?.role || null;
};

export const getUserId = () => {
  const decoded = decodeToken();
  return decoded?.id || null;
};

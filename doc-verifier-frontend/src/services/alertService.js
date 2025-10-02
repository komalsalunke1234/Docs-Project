import axios from 'axios';

const API = 'http://localhost:5000/api/alerts';

export const getAlerts = async (token) => {
  const res = await axios.get(API, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

export const markAllRead = async (token) => {
  const res = await axios.patch(`${API}/read-all`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

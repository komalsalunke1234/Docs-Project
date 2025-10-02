import axios from 'axios';

const API = 'http://localhost:5000/api/admin';

export const getPendingDocuments = async (token) => {
  const res = await axios.get(`${API}/documents/pending`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

export const verifyDocument = async (docId, token) => {
  const res = await axios.patch(`${API}/documents/${docId}/verify`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

export const rejectDocument = async (docId, token) => {
  const res = await axios.patch(`${API}/documents/${docId}/reject`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

import axios from 'axios';

const API = 'http://localhost:5000/api/documents';

// Upload a document
export const uploadDocument = async (formData, token) => {
  const res = await axios.post(`${API}/upload`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
};

// Get documents for the logged-in user
export const getUserDocuments = async (token) => {
  const res = await axios.get(`${API}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Get expired documents for the logged-in user
export const getExpiredDocuments = async (token) => {
  const res = await axios.get(`${API}/expired`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Get documents uploaded by a specific user (admin use)
export const getDocumentsByUser = async (userId, token) => {
  const res = await axios.get(`${API}/user/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Get all documents (admin use)
export const getAllDocuments = async (token) => {
  const res = await axios.get(`${API}/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Get all pending documents
export const getPendingDocuments = async (token) => {
  const res = await axios.get(`${API}/pending`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Get all verified documents
export const getVerifiedDocuments = async (token) => {
  const res = await axios.get(`${API}/verified`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Verify a document
export const verifyDocument = async (docId, token) => {
  const res = await axios.post(`${API}/verify/${docId}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Reject a document
export const rejectDocument = async (docId, token) => {
  const res = await axios.post(`${API}/reject/${docId}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

// Delete a document (admin use)
export const deleteDocument = async (docId, token) => {
  const res = await axios.delete(`${API}/${docId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

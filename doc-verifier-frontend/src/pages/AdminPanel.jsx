import { useEffect, useState } from 'react';
import { getPendingDocuments, verifyDocument, rejectDocument } from '../services/adminService';
import { FaCheck, FaTimes, FaEye } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const AdminPanel = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPending = async () => {
    const token = localStorage.getItem('token');
    setLoading(true);
    try {
      const data = await getPendingDocuments(token);
      setDocuments(data);
    } catch (err) {
      console.error('Error fetching pending documents:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleVerify = async (docId) => {
    const token = localStorage.getItem('token');
    await verifyDocument(docId, token);
    fetchPending();
  };

  const handleReject = async (docId) => {
    const token = localStorage.getItem('token');
    await rejectDocument(docId, token);
    fetchPending();
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN');
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Admin Panel</h2>
          {loading ? (
            <p>Loading pending documents...</p>
          ) : documents.length === 0 ? (
            <p>No pending documents to review.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border rounded shadow-sm">
                <thead className="bg-gray-100 text-left">
                  <tr>
                    <th className="p-3">Document ID</th>
                    <th className="p-3">User Email</th>
                    <th className="p-3">Expiry Date</th>
                    <th className="p-3">View</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc._id} className="border-t">
                      <td className="p-3">{doc._id}</td>
                      <td className="p-3">{doc.user?.email}</td>
                      <td className="p-3">{formatDate(doc.expiryDate)}</td>
                      <td className="p-3">
                        <a
                          href={`http://localhost:5000/${doc.filePath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline flex items-center gap-1"
                        >
                          <FaEye /> View
                        </a>
                      </td>
                      <td className="p-3 space-x-3">
                        <button
                          onClick={() => handleVerify(doc._id)}
                          className="text-green-600 hover:text-green-800"
                          title="Verify"
                        >
                          <FaCheck />
                        </button>
                        <button
                          onClick={() => handleReject(doc._id)}
                          className="text-red-600 hover:text-red-800"
                          title="Reject"
                        >
                          <FaTimes />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

import { useEffect, useState, useContext } from 'react';
import { getUserDocuments } from '../services/documentService';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { FaDownload, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [dateRange, setDateRange] = useState('');

  useEffect(() => {
    const fetchDocs = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getUserDocuments(token);
        setDocuments(data);
      } catch (err) {
        console.error('Failed to fetch documents:', err);
      }
    };
    fetchDocs();
  }, []);

  const getStatusLabel = (doc) => {
    const now = new Date();
    const expiry = new Date(doc.expiryDate);
    if (doc.status === 'verified') return 'Verified';
    if (doc.status === 'rejected') return 'Rejected';
    if (expiry < now) return 'Expired';
    const daysLeft = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
    return daysLeft <= 7 ? 'Expiring Soon' : 'Valid';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Valid':
        return 'bg-green-100 text-green-700';
      case 'Expired':
        return 'bg-red-100 text-red-700';
      case 'Expiring Soon':
        return 'bg-orange-100 text-orange-700';
      case 'Verified':
        return 'bg-blue-100 text-blue-700';
      case 'Rejected':
        return 'bg-gray-200 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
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
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-blue-700">My Documents</h2>
            <Link to="/upload">
  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
    Upload New Document
  </button>
</Link>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or ID"
              className="border p-2 rounded"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 rounded">
              <option value="">Status</option>
              <option value="Valid">Valid</option>
              <option value="Expired">Expired</option>
              <option value="Expiring Soon">Expiring Soon</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded">
              <option value="">Document Type</option>
              <option value="Passport">Passport</option>
              <option value="Driver License">Driver License</option>
              <option value="National ID">National ID</option>
              <option value="Professional Certificate">Professional Certificate</option>
            </select>
            <input
              type="date"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border p-2 rounded"
            />
          </div>

          {/* Document Table */}
          <div className="overflow-x-auto">
            <table className="w-full border rounded shadow-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-3">Document ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Issuer</th>
                  <th className="p-3">Expiry Date</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => {
                  const statusLabel = getStatusLabel(doc);
                  return (
                    <tr key={doc._id} className="border-t">
                      <td className="p-3">{doc._id}</td>
                      <td className="p-3">{doc.name}</td>
                      <td className="p-3">{doc.type}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-sm ${getStatusColor(statusLabel)}`}>
                          {statusLabel}
                        </span>
                      </td>
                      <td className="p-3">{doc.issuer}</td>
                      <td className="p-3">{formatDate(doc.expiryDate)}</td>
                      <td className="p-3 space-x-3">
                        <button className="text-blue-600 hover:text-blue-800">
                          <FaDownload />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

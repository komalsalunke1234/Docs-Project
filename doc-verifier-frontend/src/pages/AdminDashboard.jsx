import { useEffect, useState } from 'react';
import { getPendingDocuments } from '../services/adminService';
import {
  getUserDocuments,
  getDocumentsByUser
} from '../services/documentService';
import {
  getAllUsers,
  deleteUser
} from '../services/authService';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUserDocs, setSelectedUserDocs] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showUserManager, setShowUserManager] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const token = localStorage.getItem('token');

  const fetchData = async () => {
    const allDocs = await getUserDocuments(token);
    const pendingDocs = await getPendingDocuments(token);
    setDocuments(allDocs);
    setPending(pendingDocs);
  };

  const fetchUsers = async () => {
    const data = await getAllUsers(token);
    setUsers(data);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showUserManager) fetchUsers();
  }, [showUserManager]);

  const handleDeleteUser = async (userId) => {
    await deleteUser(userId, token);
    fetchUsers();
    if (selectedUserId === userId) {
      setSelectedUserDocs([]);
      setSelectedUserId(null);
    }
  };

  const handleViewDocuments = async (userId) => {
    const docs = await getDocumentsByUser(userId, token);
    setSelectedUserDocs(docs);
    setSelectedUserId(userId);
  };

  const totalDocs = documents.length;

  const expiringSoon = documents.filter((doc) => {
    const expiry = new Date(doc.expiryDate);
    const now = new Date();
    const daysLeft = (expiry - now) / (1000 * 60 * 60 * 24);
    return daysLeft > 0 && daysLeft <= 7;
  }).length;

  const recentUploads = documents.filter((doc) => {
    const uploadedAt = new Date(doc.createdAt);
    const now = new Date();
    const hoursAgo = (now - uploadedAt) / (1000 * 60 * 60);
    return hoursAgo <= 24;
  });

  const filteredDocuments = documents.filter((doc) =>
    doc.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedUsers = users.slice((currentPage - 1) * usersPerPage, currentPage * usersPerPage);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6 space-y-6">
          <h2 className="text-2xl font-bold text-blue-700">Dashboard - Overview of your document verification system</h2>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricCard title="Total Documents" value={totalDocs} change="+12.5%" />
            <MetricCard title="Pending Verifications" value={pending.length} />
            <MetricCard title="Expiring Soon" value={expiringSoon} />
            <MetricCard title="Recent Uploads" value={recentUploads.length} change="Last 24 hours" />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link to="/upload">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Upload Document</button>
            </Link>
            <Link to="/admin">
              <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Verify Document</button>
            </Link>
          </div>

          {/* Side-by-side layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Recent Activity</h3>
              <ul className="space-y-2">
                {recentUploads.length === 0 ? (
                  <p className="text-gray-500">No recent uploads in the last 24 hours.</p>
                ) : (
                  recentUploads.map((doc) => (
                    <li key={doc._id} className="border p-3 rounded shadow-sm flex justify-between items-center">
                      <div>
                        <p className="font-medium">Document uploaded</p>
                        <p className="text-sm text-gray-600">{doc.name} ({doc.type})</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-2 py-1 rounded text-sm ${
                          doc.status === 'verified' ? 'bg-green-100 text-green-700' :
                          doc.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {doc.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(doc.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setShowSearch(!showSearch)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-3 rounded shadow-sm font-medium w-full">
                  Search Documents
                </button>
                <button onClick={() => setShowAnalytics(!showAnalytics)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-3 rounded shadow-sm font-medium w-full">
                  View Analytics
                </button>
                <button onClick={() => setShowUserManager(!showUserManager)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-3 rounded shadow-sm font-medium w-full">
                  Manage Users
                </button>
              </div>

              {/* Inline Panels */}
              {showSearch && (
                <div className="mt-6 p-4 border rounded shadow-sm bg-white">
                  <h4 className="text-lg font-semibold mb-2">Search Documents</h4>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or type..."
                    className="w-full p-2 border rounded mb-4"
                  />
                  <ul className="space-y-2">
                    {filteredDocuments.map((doc) => (
                      <li key={doc._id} className="border p-2 rounded">
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-sm text-gray-600">{doc.type} — {doc.status}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {showAnalytics && (
                <div className="mt-6 p-4 border rounded shadow-sm bg-white">
                  <h4 className="text-lg font-semibold mb-2">Analytics Overview</h4>
                  <p>Total Documents: {totalDocs}</p>
                  <p>Verified: {documents.filter(doc => doc.status === 'verified').length}</p>
                  <p>Pending: {documents.filter(doc => doc.status === 'pending').length}</p>
                  <p>Expired: {documents.filter(doc => {
                    const expiry = new Date(doc.expiryDate);
                    return expiry < new Date();
                  }).length}</p>
                </div>
              )}

              {showUserManager && (
                <div className="mt-6 p-4 border rounded shadow-sm bg-white">
                  <h4 className="text-lg font-semibold mb-4">Manage Users</h4>
                  {users.length === 0 ? (
                    <p>No users found.</p>
                  ) : (
                    <ul className="space-y-3">
                      {paginatedUsers.map((user) => (
                        <li key={user._id} class                        Name="border p-3 rounded flex justify-between items-center">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.email}</p>
                            {user.role && (
                              <p className="text-xs text-gray-500 italic">Role: {user.role}</p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleViewDocuments(user._id)}
                              className="text-blue-600 hover:underline"
                            >
                              View Documents
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user._id)}
                              className="text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Pagination Controls */}
                  <div className="flex justify-between items-center mt-4">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                    >
                      Prev
                    </button>
                    <span>Page {currentPage}</span>
                    <button
                      disabled={currentPage * usersPerPage >= users.length}
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>

                  {/* Selected User's Documents */}
                  {selectedUserDocs.length > 0 && (
                    <div className="mt-6">
                      <h5 className="text-md font-semibold mb-2">
                        Documents by {users.find(u => u._id === selectedUserId)?.name}
                      </h5>
                      <ul className="space-y-2">
                        {selectedUserDocs.map((doc) => (
                          <li key={doc._id} className="border p-2 rounded">
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-gray-600">{doc.type} — {doc.status}</p>
                            <p className="text-sm text-gray-500">
                              Uploaded: {new Date(doc.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-gray-500">
                              Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                            </p>
                            <a
                              href={`http://localhost:5000/uploads/${doc.filePath}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-600 hover:underline text-sm"
                            >
                              View Document
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, change }) => (
  <div className="bg-white border rounded shadow-sm p-4">
    <h4 className="text-sm text-gray-500">{title}</h4>
    <p className="text-2xl font-bold text-blue-700">{value}</p>
    {change && <p className="text-sm text-green-600">{change}</p>}
  </div>
);

export default AdminDashboard;

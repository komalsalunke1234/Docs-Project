import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FaTachometerAlt, FaUpload, FaBell, FaUserShield } from 'react-icons/fa';

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: <FaTachometerAlt />, path: '/dashboard' },
    { label: 'Upload Document', icon: <FaUpload />, path: '/upload' },
    { label: 'Alerts', icon: <FaBell />, path: '/alerts' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ label: 'Admin Panel', icon: <FaUserShield />, path: '/admin' });
  }

  return (
    <aside className="w-64 bg-white shadow-md h-screen p-6">
      <h2 className="text-xl font-bold text-blue-700 mb-6">DocVerify</h2>
      <ul className="space-y-3">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${
                location.pathname === item.path
                  ? 'bg-blue-100 text-blue-700 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;

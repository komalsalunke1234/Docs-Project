import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
      <h1 className="text-xl font-bold text-blue-600">DocVerifier</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-700">{user?.email}</span>
        <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

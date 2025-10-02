import { useEffect, useState } from 'react';
import { getAlerts, markAllRead } from '../services/alertService';
import AlertCard from '../components/AlertCard';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchAlerts = async () => {
      try {
        const data = await getAlerts(token);
        setAlerts(data);
        const unread = data.filter((a) => !a.read).length;
        setNewCount(unread);
      } catch (err) {
        console.error('Failed to fetch alerts:', err);
      }
    };

    fetchAlerts(); // initial load

    const interval = setInterval(fetchAlerts, 10000); // poll every 10 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  const handleMarkAllRead = async () => {
    const token = localStorage.getItem('token');
    try {
      await markAllRead(token);
      const updated = alerts.map((a) => ({ ...a, read: true }));
      setAlerts(updated);
      setNewCount(0);
    } catch (err) {
      console.error('Failed to mark alerts as read:', err);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Alerts</h2>
            <button
              onClick={handleMarkAllRead}
              className="bg-green-600 text-white px-3 py-1 rounded"
              disabled={newCount === 0}
            >
              {newCount > 0 ? `Mark All Read (${newCount})` : 'All Read'}
            </button>
          </div>
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <p className="text-gray-500">No alerts to show.</p>
            ) : (
              alerts.map((alert) => <AlertCard key={alert._id} alert={alert} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;

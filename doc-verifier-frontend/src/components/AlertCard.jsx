const AlertCard = ({ alert }) => {
  return (
    <div className={`border p-4 rounded shadow-sm ${alert.read ? 'bg-gray-100' : 'bg-red-50'}`}>
      <p className="text-sm text-gray-800">{alert.message}</p>
      <p className="text-xs text-gray-500 mt-1">{new Date(alert.createdAt).toLocaleString()}</p>
    </div>
  );
};

export default AlertCard;

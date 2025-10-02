const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  verified: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  expired: 'bg-gray-200 text-gray-600',
};

const DocumentCard = ({ doc }) => {
  return (
    <div className="border p-4 rounded shadow-sm bg-white">
      <h2 className="font-semibold text-lg mb-2">Document ID: {doc._id}</h2>
      <p className="text-sm text-gray-600">Status: <span className={`px-2 py-1 rounded ${statusColors[doc.status]}`}>{doc.status}</span></p>
      {doc.expiryDate && (
        <p className="text-sm text-gray-600 mt-1">Expires: {new Date(doc.expiryDate).toLocaleDateString()}</p>
      )}
    </div>
  );
};

export default DocumentCard;

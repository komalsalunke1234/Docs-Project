import { useState } from 'react';
import { uploadDocument } from '../services/documentService';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState('');

  // Metadata states
  const [docType, setDocType] = useState('');
  const [authority, setAuthority] = useState('');
  const [issuedTo, setIssuedTo] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [description, setDescription] = useState('');

  const handleUpload = async () => {
    if (!file || !docType || !authority || !issuedTo || !issueDate || !expiryDate) {
      return alert('Please fill all required fields and select a file');
    }

    const token = localStorage.getItem('token');
    const formData = new FormData();

    // ✅ Match backend field name
    formData.append('document', file);
    formData.append('docType', docType);
    formData.append('authority', authority);
    formData.append('issuedTo', issuedTo);
    formData.append('issueDate', issueDate);
    formData.append('expiryDate', expiryDate);
    formData.append('description', description);

    try {
      await uploadDocument(formData, token);
      setStatus('Document uploaded successfully');
      setFile(null);
      setDocType('');
      setAuthority('');
      setIssuedTo('');
      setIssueDate('');
      setExpiryDate('');
      setDescription('');
    } catch (err) {
      console.error('Upload failed:', err);
      setStatus('Upload failed. Please try again.');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">Upload Document</h2>

          {/* File Upload */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 text-center mb-6 transition ${
              dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
          >
            <p className="text-gray-600 mb-2">Drag & drop your file here or click to select</p>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.docx"
              onChange={(e) => setFile(e.target.files[0])}
              className="block mx-auto"
            />
            {file && <p className="text-sm text-green-600 mt-2">Selected: {file.name}</p>}
            <p className="text-sm text-gray-500 mt-2">Supported formats: PDF, PNG, JPG, DOCX (Max 10MB)</p>
          </div>

          {/* Metadata Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="border p-2 rounded bg-white"
              required
            >
              <option value="" disabled>Select document type</option>
              <option value="passport">Passport</option>
              <option value="driver_license">Driver’s License</option>
              <option value="national_id">National ID</option>
              <option value="birth_certificate">Birth Certificate</option>
              <option value="residence_proof">Proof of Residence</option>
              <option value="employment_letter">Employment Letter</option>
              <option value="education_certificate">Education Certificate</option>
            </select>

            <input
              type="text"
              value={authority}
              onChange={(e) => setAuthority(e.target.value)}
              placeholder="e.g., DMV California, US State Department"
              className="border p-2 rounded"
              required
            />

            <input
              type="text"
              value={issuedTo}
              onChange={(e) => setIssuedTo(e.target.value)}
              placeholder="Full name of document holder"
              className="border p-2 rounded"
              required
            />

            <input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="border p-2 rounded"
              required
            />

            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="border p-2 rounded"
              required
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Additional notes or description about the document"
              className="border p-2 rounded col-span-1 md:col-span-2"
              rows={3}
            />
          </div>

          <p className="text-sm text-gray-600 mb-4">
            All uploaded documents will be processed and assigned a unique verification ID.
          </p>

          <button
            onClick={handleUpload}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Upload Document
          </button>

          {status && <p className="mt-4 text-sm text-center text-red-600">{status}</p>}
        </div>
      </div>
    </div>
  );
};

export default Upload;

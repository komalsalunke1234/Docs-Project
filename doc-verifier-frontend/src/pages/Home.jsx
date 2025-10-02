import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-4xl font-bold text-blue-700 mb-4 text-center">
        Document Verifier & Storer
      </h1>
      <p className="text-center text-gray-700 max-w-xl mb-6">
        Secure document verification system with QR codes, role-based access, and comprehensive audit trails. Built for modern organizations.
      </p>

      <div className="flex gap-4 mb-12">
        <Link to="/register" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Get Started
        </Link>
        <Link to="/dashboard" className="px-6 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
          Verify Document
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <FeatureCard
          title="Document Upload"
          description="Upload PDFs, images, and documents with metadata and automatic QR generation."
        />
        <FeatureCard
          title="Secure Verification"
          description="Tamper-proof verification with cryptographic hashing and QR codes."
        />
        <FeatureCard
          title="Role Management"
          description="Admin, Organization, and End-user roles with granular permissions."
        />
        <FeatureCard
          title="Analytics"
          description="Comprehensive analytics and audit trails for secure workflows and insights."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ title, description }) => (
  <div className="bg-white p-6 rounded shadow-md">
    <h3 className="text-lg font-semibold text-blue-600 mb-2">{title}</h3>
    <p className="text-sm text-gray-700">{description}</p>
  </div>
);

export default Home;

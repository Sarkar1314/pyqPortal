import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UploadForm from './components/UploadForm';
import SearchBar from './components/SearchBar';
import PyqList from './components/PyqList';
import Login from './components/Login';
import Register from './components/Register';
import UserProfile from './components/UserProfile';

function App() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState('login'); // 'login', 'register', or null
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [filteredPyqs, setFilteredPyqs] = useState([]);
  const [isFiltered, setIsFiltered] = useState(false);

  // Check if user is already logged in on app load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setUser(user);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowAuth(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    setShowAuth(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleLogout = () => {
    setUser(null);
    setShowAuth('login');
    setFilteredPyqs([]);
    setIsFiltered(false);
  };

  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleGoBackToPortal = () => {
    setShowAuth(null);
  };

  const handleUploadSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleSearch = async (filters) => {
    try {
      const queryParams = new URLSearchParams(filters);
      const response = await axios.get(`/api/pyq/search?${queryParams}`);
      setFilteredPyqs(response.data.pyqs);
      setIsFiltered(true);
    } catch (error) {
      console.error('Search error:', error);
      alert('Failed to search PYQs');
    }
  };

  const handleClearFilters = () => {
    setFilteredPyqs([]);
    setIsFiltered(false);
    setRefreshTrigger(prev => prev + 1);
  };

  // If user is not authenticated, show auth forms
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 shadow-lg border-b border-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col items-center text-center py-4">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Previous Year Question Portal
                </h1>
                <p className="text-blue-100 mt-1">
                  Upload, search, and manage question papers
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Auth Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {showAuth === 'login' ? (
            <Login 
              onLoginSuccess={handleLoginSuccess}
              onSwitchToRegister={() => setShowAuth('register')}
            />
          ) : (
            <Register
              onRegisterSuccess={handleRegisterSuccess}
              onSwitchToLogin={() => setShowAuth('login')}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 border-t border-gray-600 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-gray-300 text-sm">
              © 2024 PYQ Portal. Built with React, Node.js, and MongoDB.
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 shadow-lg border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Previous Year Question Portal
              </h1>
              <p className="text-blue-100 mt-1">
                Welcome back, {user.name}!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-blue-200">
                  Total PYQs: <span className="font-semibold text-white">{filteredPyqs.length || '...'}</span>
                </div>
                <div className="text-xs text-blue-200">
                  Role: <span className="font-semibold text-white">{user.role}</span>
                </div>
              </div>
              <button
                onClick={() => setShowAuth('profile')}
                className="bg-blue-800 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition-colors"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showAuth === 'profile' ? (
          <UserProfile
            user={user}
            onLogout={handleLogout}
            onProfileUpdate={handleProfileUpdate}
            onGoBackToPortal={handleGoBackToPortal}
          />
        ) : (
          <div className="space-y-6">
            {/* Upload Form */}
            <UploadForm onUploadSuccess={handleUploadSuccess} />

            {/* Search Bar */}
            <SearchBar onSearch={handleSearch} onClear={handleClearFilters} />

            {/* PYQ List */}
            {isFiltered ? (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Search Results ({filteredPyqs.length} items)
                  </h2>
                  <button
                    onClick={handleClearFilters}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    ← Back to All PYQs
                  </button>
                </div>
                {filteredPyqs.length > 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Details
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              File Info
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Upload Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {filteredPyqs.map((pyq) => (
                            <tr key={pyq._id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">
                                  {pyq.exam} - {pyq.subject}
                                </div>
                                <div className="text-sm text-gray-500">
                                  Year: {pyq.year}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900 truncate max-w-xs">
                                  {pyq.originalName}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {(pyq.fileSize / 1024 / 1024).toFixed(2)} MB
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(pyq.uploadDate).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={async () => {
                                    try {
                                      const response = await axios.get(`/api/pyq/download/${pyq._id}`, {
                                        responseType: 'blob'
                                      });
                                      
                                      // Create a blob URL and trigger download
                                      const blob = new Blob([response.data], { type: 'application/pdf' });
                                      const url = window.URL.createObjectURL(blob);
                                      const link = document.createElement('a');
                                      link.href = url;
                                      link.download = pyq.originalName;
                                      document.body.appendChild(link);
                                      link.click();
                                      document.body.removeChild(link);
                                      window.URL.revokeObjectURL(url);
                                    } catch (error) {
                                      console.error('Download error:', error);
                                      alert('Failed to download file. Please try again.');
                                    }
                                  }}
                                  className="text-blue-600 hover:text-blue-900 transition-colors cursor-pointer"
                                >
                                  Download
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="text-center py-8">
                      <div className="text-gray-500 text-lg mb-2">No PYQs found</div>
                      <div className="text-gray-400">Try adjusting your search criteria</div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <PyqList refreshTrigger={refreshTrigger} />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 border-t border-gray-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-300 text-sm">
            © 2024 PYQ Portal. Built with React, Node.js, and MongoDB.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

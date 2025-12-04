import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Settings = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    profilePicture: '',
    address: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Fetch user information on component mount
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:1000/api/v1/get-user-information', {
          headers: {
            id: localStorage.getItem('id'),
            authorization: `Bearer ${localStorage.getItem("token")}`,
            // Assuming userId is stored in localStorage
          }
        });
        setUser(response.data);
        console.log(response.data);

        setNewAddress(response.data.address || '');
        setLoading(false);
      } catch (err) {
        console.error('Error fetching user information:', err);
        setError('Failed to load user information');
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  // Handle address update
  const handleUpdateAddress = async () => {
    try {
      setLoading(true);
      await axios.put('http://localhost:1000/api/v1/update-address', 
        { address: newAddress },
        { headers: { id: localStorage.getItem('id'),    authorization: `Bearer ${localStorage.getItem("token")}`,
      } }
      );
      
      // Update user state with new address
      setUser({ ...user, address: newAddress });
      setEditMode(false);
      setUpdateSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);
      
      setLoading(false);
    } catch (err) {
      console.error('Error updating address:', err);
      setError('Failed to update address');
      setLoading(false);
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setNewAddress(user.address || '');
    setEditMode(false);
  };

  if (loading && !user.name) {
    return <div className="p-4 text-center">Loading user information...</div>;
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center">User Profile</h1>
      
      <div className="flex flex-col items-center mb-6">
        {user.avatar ? (
          <img 
            src={user.avatar} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-2xl text-gray-500">
              {user.username ? user.username.charAt(0).toUpperCase() : '?'}
            </span>
          </div>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <div className="mt-1 p-2 bg-gray-50 rounded-md">{user.username}</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <div className="mt-1 p-2 bg-gray-50 rounded-md">{user.email}</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Address</label>
          {editMode ? (
            <div className="mt-1">
              <textarea
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                rows="3"
                placeholder="Enter your address"
              />
              <div className="mt-2 flex justify-end space-x-2">
                <button
                  onClick={handleCancelEdit}
                  className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateAddress}
                  className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-1 group relative">
              <div className="p-2 bg-gray-50 rounded-md min-h-12">
                {user.address || 'No address provided'}
              </div>
              <button
                onClick={() => setEditMode(true)}
                className="absolute right-2 top-2 text-blue-500 hover:text-blue-700"
              >
                Edit
              </button>
            </div>
          )}
        </div>
        
        {updateSuccess && (
          <div className="p-2 bg-green-100 text-green-700 rounded-md text-center">
            Address updated successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
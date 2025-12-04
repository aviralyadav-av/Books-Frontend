import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddBooks = () => {
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    price: '',
    url: '',
    desc: '',
    language: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!bookData.title || !bookData.author || !bookData.price) {
      setError('Please fill out all required fields');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('id'); // You need to store userId during login
      const role = localStorage.getItem('role');
      
      if (!token) {
        setError('You need to be logged in to add books');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
        return;
      }

      const response = await axios.post('http://localhost:1000/api/v1/add-book', bookData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'id': userId, // Add the user ID to the headers as required by the backend
          "role" : role
        }
      });

      if (response.status === 200) {
        setSuccess('Book added successfully!');
        setBookData({
          title: '',
          author: '',
          price: '',
          url: '',
          desc: '',
          language: ''
        });
      }
    } catch (err) {
      // Handle different error codes
      if (err.response) {
        switch (err.response.status) {
          case 400:
            setError('You are not authorized to add books');
            break;
          case 401:
            setError('You need to log in again');
            setTimeout(() => navigate('/login'), 2000);
            break;
          case 403:
            setError('You do not have permission to add books');
            break;
          case 404:
            setError('User account not found. Please log in again');
            setTimeout(() => navigate('/login'), 2000);
            break;
          case 500:
            setError('Server error. Please try again later');
            break;
          default:
            setError(err.response.data.message || 'Failed to add book');
        }
      } else {
        setError('Network error. Please check your connection');
      }
      console.error('Error adding book:', err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Book</h2>
      
      {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>}
      {success && <div className="mb-4 p-2 bg-green-100 text-green-700 rounded">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={bookData.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={bookData.author}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            name="price"
            value={bookData.price}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="url">Image URL</label>
          <input
            type="url"
            id="url"
            name="url"
            value={bookData.url}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="language">Language</label>
          <input
            type="text"
            id="language"
            name="language"
            value={bookData.language}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="desc">Description</label>
          <textarea
            id="desc"
            name="desc"
            value={bookData.desc}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            rows="4"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBooks;
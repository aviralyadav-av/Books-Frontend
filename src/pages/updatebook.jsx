import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditBook = () => {
  const { id } = useParams();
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

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:1000/api/v1/get-book-by-id/${id}`);
        if (response.data && response.data.data) {
          setBookData(response.data.data);
        } else {
          setError('No book data found');
        }
      } catch (err) {
        setError('Failed to fetch book details');
      }
    };

    fetchBookDetails();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You need to be logged in to update books');
        setTimeout(() => navigate('/login'), 2000);
        return;
      }

      const response = await axios.put('http://localhost:1000/api/v1/update-book', bookData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'bookid': id
        }
      });

      if (response.status === 200) {
        setSuccess('Book updated successfully!');
        setTimeout(() => navigate('/books'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update book');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Edit Book</h2>
      {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>}
      {success && <div className="mb-4 p-2 bg-green-100 text-green-700 rounded">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" value={bookData.title} onChange={handleChange} placeholder="Title" className="w-full px-3 py-2 border rounded mb-4" required />
        <input type="text" name="author" value={bookData.author} onChange={handleChange} placeholder="Author" className="w-full px-3 py-2 border rounded mb-4" required />
        <input type="number" name="price" value={bookData.price} onChange={handleChange} placeholder="Price" className="w-full px-3 py-2 border rounded mb-4" required />
        <input type="url" name="url" value={bookData.url} onChange={handleChange} placeholder="Image URL" className="w-full px-3 py-2 border rounded mb-4" required />
        <input type="text" name="language" value={bookData.language} onChange={handleChange} placeholder="Language" className="w-full px-3 py-2 border rounded mb-4" required />
        <textarea name="desc" value={bookData.desc} onChange={handleChange} placeholder="Description" className="w-full px-3 py-2 border rounded mb-4" rows="4" required></textarea>
        <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition">Update Book</button>
      </form>
    </div>
  );
};

export default EditBook;
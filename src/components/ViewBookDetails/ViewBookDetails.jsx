import React from 'react'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";

const ViewBookDetails = () => {
    const { id } = useParams()
    const [bookData, setBookData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)
    const role = useSelector((state) => state.auth.role)
    const navigate = useNavigate();

    useEffect(() => {
      const fetchBookDetails = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `http://localhost:1000/api/v1/get-book-by-id/${id}`
          );
          
          // Assuming the response structure is as you showed
          if (response.data && response.data.data) {
            setBookData(response.data.data);
          } else {
            setError('No book data found');
          } 
        } catch (err) {
          setError('Failed to fetch book details');
          console.error('Error fetching book details:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchBookDetails();
    }, [id]);

    const handleFavourite = async () => {
      try {
          const headers = {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              'Content-Type': 'application/json'
          };
  
          const response = await axios.put(
              'http://localhost:1000/api/v1/add-favourite', 
              {
                  bookid: id,
                  id: localStorage.getItem("id")
              }, 
              { headers }
          );
          
          alert(response.data.message);
      } catch (error) {
          console.error('Error adding to favourites:', error.response?.data?.message || 'Failed to add to favourites');
          alert(error.response?.data?.message || 'Failed to add to favourites');
      }
  }

    const handleAddToCart = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
              'Content-Type': 'application/json'
        };

        const response = await axios.put('http://localhost:1000/api/v1/add-to-cart', {
          bookid: id,
          id: localStorage.getItem("id")
      }, { headers });
        alert(response.data.message);
      } catch (error) {
        console.error('Error adding to cart:', error);
        alert('Failed to add to cart');
      }
    }

    const handleEditBook = () => {
      navigate(`/edit-book/${id}`); // Redirect to AddBooks page with ID
    };

    const handleDeleteBook = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          bookid: id,  // Sending book ID in headers
        };
    
        const response = await axios.delete("http://localhost:1000/api/v1/delete-book", { headers });
    
        alert(response.data.message);
        // Optionally redirect user to book list or home page
        window.location.href = "/books"; 
      } catch (error) {
        console.error('Error deleting book:', error.response?.data?.message || 'Failed to delete book');
        alert(error.response?.data?.message || 'Failed to delete book');
      }
    };
    

    if (loading) {
      return (
        <div className="flex justify-center items-center h-screen text-xl text-gray-600">
          Loading...
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex justify-center items-center h-screen text-xl text-red-500">
          {error}
        </div>
      );
    }

    if (!bookData) {
      return (
        <div className="flex justify-center items-center h-screen text-xl text-gray-600">
          No book details available
        </div>
      );
    }

    return (
      <div className="container mx-auto px-4 py-8">
        {isLoggedIn && role === "user" && (
          <div className="mb-4 space-x-2">
            <button 
              onClick={handleFavourite} 
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
            >
              Add to Favourites
            </button>
            <button 
              onClick={handleAddToCart}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
            >
              Add to Cart
            </button>
          </div>
        )}

        {isLoggedIn && role === "admin" && (
          <div className="mb-4 space-x-2">
            <button 
              onClick={handleEditBook}
              className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded"
            >
              Edit Book
            </button>
            <button 
              onClick={handleDeleteBook}
              className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
            >
              Delete Book
            </button>
          </div>
        )}

        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="md:flex">
            {/* Book Image */}
            <div className="md:w-1/2 bg-gray-100 p-4 flex items-center justify-center">
              <img 
                src={bookData.url || '/placeholder-book.jpg'} 
                alt={bookData.title} 
                className="max-w-full max-h-96 object-contain rounded-lg"
              />
            </div>

            {/* Book Details */}
            <div className="md:w-1/2 p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {bookData.title}
              </h1>

              <div className="space-y-3 text-gray-700">
                <p className="text-lg">
                  <span className="font-semibold">Author:</span> {bookData.author}
                </p>

                <p>
                  <span className="font-semibold">Language:</span> {bookData.language}
                </p>

                <p className="text-xl font-bold text-green-600">
                  Price: ${bookData.price.toFixed(2)}
                </p>

                <div className="mt-4">
                  <h3 className="font-semibold text-lg mb-2">Description</h3>
                  <p className="text-gray-600">{bookData.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default ViewBookDetails
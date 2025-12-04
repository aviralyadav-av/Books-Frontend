import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BookCard = ({ data, favourite }) => {
  console.log("bookcard", data);
  
  const handleRemoveBook = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'application/json'
      };
      
      // This needs to match your backend endpoint (DELETE instead of PUT)
      const response = await axios.delete('http://localhost:1000/api/v1/remove-favourite', {
        headers,
        data: {  // For delete requests, the body goes in the data property
          bookid: data._id,
          id: localStorage.getItem("id")
        }
      });
      
      alert(response.data.message);
    } catch (error) {
      console.error('Error removing from favorites:', error);
      alert('Failed to remove from favorites');
    }
  };
  
  return (
    <>
      <Link
        to={`/view-book-details/${data._id}`}
        className="block p-4 border rounded-lg shadow-md hover:shadow-lg"
      >
        <div className="flex flex-col items-center text-center">
          <img
            src={data.url}
            alt={data.title}
            className="w-32 h-48 object-cover mb-2"
          />
          <div>
            <h1 className="text-lg font-bold">{data.title}</h1>
            <h2 className="text-md text-gray-700">{data.author}</h2>
            <h3 className="text-green-500 font-semibold">${data.price}</h3>
            <p className="text-sm text-gray-500">{data.desc}</p>
          </div>
        </div>
      </Link>
      {favourite && (
        <button 
          onClick={handleRemoveBook}
          className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-full"
        >
          Remove from Favorites
        </button>
      )}
    </>
  );
};

export default BookCard;
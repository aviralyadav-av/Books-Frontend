import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from "../BookCard/BookCard";

const Favourites = () => {
  const [favouriteBooks, setFavouriteBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to ensure we always have an array
  const ensureArray = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    
    // Check if data has a property that contains an array (like data.favourites)
    for (const key in data) {
      if (Array.isArray(data[key])) {
        return data[key];
      }
    }
    
    // If it's a single object, wrap it in an array
    if (typeof data === 'object') {
      return [data];
    }
    
    return [];
  };

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const headers = {
          id: localStorage.getItem("id"),
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        };

        const response = await axios.get(
          "http://localhost:1000/api/v1/get-favourites",
          { headers }
        );

        console.log("API response:", response.data);
        // Ensure we always have an array, regardless of the API response format
        setFavouriteBooks(ensureArray(response.data));
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching favourites:", err);
        setError(err);
        setIsLoading(false);
      }
    };

    fetchFavourites();
  }, [favouriteBooks]);

  if (isLoading) {
    return <div className="text-center p-4">Loading...</div>;
  }

  if (error) {
    return <div className="text-center p-4 text-red-500">Error fetching favourites: {error.message}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Favourite Books</h1>
      
      {favouriteBooks.length === 0 ? (
        <div className="text-center p-4 text-gray-500">No favourite books found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favouriteBooks.map((book, index) => (
            <BookCard key={book._id || index} data={book} favourite={true} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;
import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../components/BookCard/BookCard"
import Loader from "../components/Loader/Loader";
const AllBooks = () => {

  const [Data, SetData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-all-book"
      );
      console.log("api all books recent ",response.data);

      const books = Array.isArray(response.data.data) ? response.data.data : [];
      SetData(books);    };
    fetch();
  }, []);
  return (
    <>
  {!Data.length > 0 && <Loader />}
  <h1 className="text-center text-3xl font-bold text-green-700">All Added</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
    {Data.length > 0 ? (
      Data.map((item, i) => <BookCard key={i} data={item} />)
    ) : (
      <p className="text-center text-gray-600">No books found.</p>
    )}
  </div>
  </>
  )
}

export default AllBooks

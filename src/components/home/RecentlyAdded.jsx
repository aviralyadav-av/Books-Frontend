import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../BookCard/BookCard"
import Loader from "../Loader/Loader";

const RecentlyAdded = () => {
  const [Data, SetData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-recent-book"
      );
      console.log("api recent ",response.data);

    //   const books = Array.isArray(response.data.data) ? response.data.data : [];
      SetData(response.data.data);    };
    fetch();
  }, []);

  return (
  <>
  {!Data.length > 0 && <Loader />}
  <h1 className="text-center text-3xl font-bold text-green-700">Recently Added</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
    {Data.length > 0 ? (
      Data.map((item, i) => <BookCard key={i} data={item} />)
    ) : (
      <p className="text-center text-gray-600">No books found.</p>
    )}
  </div>
  </>
  );
};

export default RecentlyAdded;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:1000/api/v1/get-orders-history', { headers });
        setOrderHistory(response.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch order history');
        setLoading(false);
        console.error('Error fetching order history:', err);
      }
    };

    fetchOrders();
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading your order history...</div>;
  }

  if (error) {
    return <div className="text-red-500 p-4 text-center">{error}</div>;
  }

  if (!orderHistory || orderHistory.length === 0) {
    return <div className="text-center p-8">You haven't placed any orders yet.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Order History</h1>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-3 px-4 text-left border-b">Order ID</th>
              <th className="py-3 px-4 text-left border-b">Date</th>
              <th className="py-3 px-4 text-left border-b">Status</th>
              <th className="py-3 px-4 text-left border-b">Book</th>
              <th className="py-3 px-4 text-left border-b">Author</th>
              <th className="py-3 px-4 text-left border-b">Language</th>
              <th className="py-3 px-4 text-left border-b">Price</th>
            </tr>
          </thead>
          <tbody>
            {orderHistory.map((order) => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="py-3 px-4 border-b">{order._id.slice(-6)}</td>
                <td className="py-3 px-4 border-b">{formatDate(order.createdAt)}</td>
                <td className="py-3 px-4 border-b">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                    {order.status}
                  </span>
                </td>
                <td className="py-3 px-4 border-b">
                  <Link 
                    to={`/view-book-details/${order.book?._id}`}
                    className="flex items-center cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    <img 
                      src={order.book?.url} 
                      alt={order.book?.title} 
                      className="w-10 h-14 object-cover rounded mr-3"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/api/placeholder/40/56";
                      }}
                    />
                    <span className="font-medium">{order.book?.title}</span>
                  </Link>
                </td>
                <td className="py-3 px-4 border-b">{order.book?.author}</td>
                <td className="py-3 px-4 border-b">{order.book?.language}</td>
                <td className="py-3 px-4 border-b font-medium">${order.book?.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderHistory;
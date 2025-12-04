import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
    const navigate = useNavigate();
  

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const headers = {
        id: localStorage.getItem("id"),
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      };
      const response = await axios.get('http://localhost:1000/api/v1/get-cart', { headers });
      setCartItems(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch cart items');
      setLoading(false);
      console.error('Error fetching cart:', err);
    }
  };

  const handleRemoveBook = async (bookId) => {
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'application/json'
      };
      
      const response = await axios.delete('http://localhost:1000/api/v1/remove-from-cart', {
        headers,
        data: {
          bookid: bookId,
          id: localStorage.getItem("id")
        }
      });
      
      // Update UI by filtering out the removed book
      setCartItems(prevItems => prevItems.filter(item => item._id !== bookId));
      
      alert(response.data.message);
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Failed to remove from cart');
    }
  };

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setIsPlacingOrder(true);
    
    try {
      const headers = {
        id: localStorage.getItem("id"),
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'application/json'
      };
      
      // Prepare the order data
      const orderData = {
        order: cartItems.map(item => ({ _id: item._id }))
      };
      
      // Send the order to the backend
      const response = await axios.post(
        'http://localhost:1000/api/v1/place-order',
        orderData,
        { headers }
      );
      
      if (response.status === 200) {
        setOrderSuccess(true);
        setCartItems([]);
        alert(response.data.message || 'Order placed successfully!');
        navigate("/profile/orderHistory");

      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert(error.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
  };
  
  if (loading) return <div className="text-center p-4">Loading cart...</div>;
  if (error) return <div className="text-center p-4 text-red-500">{error}</div>;
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      
      {orderSuccess ? (
        <div className="text-center p-8 bg-green-100 rounded-lg mb-4">
          <p className="text-green-700 font-semibold">Your order has been placed successfully!</p>
          <button 
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setOrderSuccess(false)}
          >
            Continue Shopping
          </button>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center p-8">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            {cartItems.map((item) => (
              <div key={item._id} className="border rounded-lg p-4 flex items-start">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-24 h-32 object-cover rounded mr-4"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-gray-600">Author: {item.author}</p>
                  <p className="text-gray-600">Language: {item.language}</p>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${item.price.toFixed(2)}</p>
                  <button 
                    className="mt-2 text-red-500 hover:text-red-700" 
                    onClick={() => handleRemoveBook(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg">Total:</span>
              <span className="text-xl font-bold">${calculateTotal()}</span>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${isPlacingOrder ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
              >
                {isPlacingOrder ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
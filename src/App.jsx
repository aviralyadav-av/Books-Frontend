import React, { useEffect } from "react";
import Home from "./pages/home";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import AllBooks from "./pages/AllBooks";
import { Routes, Route } from "react-router-dom";
import ViewBookDetail from "./components/ViewBookDetails/ViewBookDetails";
import Profile from "./pages/profile";
import Cart from "./pages/cart";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth";
import Favourites from "./components/Sidebar/favourites";
import OrderHistory from "./components/Sidebar/orderHistory";
import Settings from "./components/Sidebar/settings";
import AllOrders from "./pages/AllOrders";
import AddBooks from "./pages/AddBooks";
import UpdateBook from "./pages/updatebook"

const App = () => {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    if (
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, []);

  return (
    <div className="text-center mt-20 text-green-700">
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/LogIn" element={<LogIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />}>
        {role === "user" ? <Route index element={<Favourites />} /> : <Route index element={<AllOrders />} />}
        {role === "admin" && <Route path="/profile/add-book" element={<AddBooks />} />}

          <Route index element={<Favourites />} />
          <Route path="/profile/orderHistory" element={<OrderHistory />} />
          <Route path="/profile/setting" element={<Settings />} />
        </Route>
        <Route
          path="view-book-details/:id"
          element={<ViewBookDetail />}
        ></Route>
                <Route path="/edit-book/:id" element={<UpdateBook />} />

      </Routes>
      <Footer />
    </div>
  );
};

export default App;

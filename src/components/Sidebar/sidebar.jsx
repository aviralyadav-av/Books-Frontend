import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector  } from "react-redux"
import { authActions } from "../../store/auth"

const Sidebar = ({data}) => {
  const dispatch = useDispatch();
  const history = useNavigate()
  const role = useSelector((state) => state.auth.role)
  return (
    <div>
      <img src={data.avatar} alt="" />
      <p>{data.username}</p>
      <p>{data.email}</p>

      {role === "user" && <><Link to="/profile">Favourite</Link>
      <Link to="/profile/orderHistory">order history</Link>

      <Link to="/profile/setting">setting</Link></>}

      {role === "admin" && <><Link to="/profile">All Orders</Link>
      <Link to="/profile/add-book">Add Books</Link></>}
      

    <button onClick={() => {
      dispatch(authActions.logout());
      dispatch(authActions.changeRole("user"));
      localStorage.clear("id")
      localStorage.clear("token")
      localStorage.clear("role")
      history("/")



    }} >
      logout
    </button>
    </div>
  )
}

export default Sidebar

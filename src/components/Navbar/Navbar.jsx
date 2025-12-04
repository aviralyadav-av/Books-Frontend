import React from "react";
import {Link} from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const links = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "All Books",
      link: "/all-books",
    },
    {
      title: "cart",
      link: "/cart",
    },
    {
      title: "Profile",
      link: "/profile",
    },

    {
      title: " Admin Profile",
      link: "/profile",
    },
  ];

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

console.log("isLoggedIn",isLoggedIn);

if(isLoggedIn === false){
  links.splice(2, 3);
  console.log("links",links);
}
if (isLoggedIn == true && role ==="user"){
  links.splice(4,1);

}
if (isLoggedIn == true && role ==="admin"){
  links.splice(3,1);

}
  return <>
  
  <div className="flex flex-row justify-between items-center p-5 bg-gray-200">
    <div> 
    {links.map((items, index) => (
        <Link to={items.link} key={index}>{items.title} {" "}</Link>
    ))}
    </div>

    <div>

      {isLoggedIn === false ?<> <Link to="/LogIn">sign-in</Link>
        <Link to="/SignUp">sign-up</Link> </> : ""}
       


    </div>
    
  </div>
  
  </>;
};

export default Navbar;

import Sidebar from "../components/Sidebar/sidebar";
import { Outlet } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../components/Loader/Loader";

const Profile = () => {
  const [Profile, setProfile] = useState();
  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-user-information",
        { headers }
      );
      setProfile(response.data);
      console.log(response.data);
      
    };
    fetch();
  }, []);

  return (
    <>
      <div className="text-center mt-20 text-green-700 flex flex-row h-screen">
        {!Profile && <Loader />}
        {Profile && (
          <>
            <div className="w-1/6">
              {" "}
              <Sidebar data={Profile} />
            </div>
            <div className="w-5/6">
              {" "}
              <Outlet />
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Profile;

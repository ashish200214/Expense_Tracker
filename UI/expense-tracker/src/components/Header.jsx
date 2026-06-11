import axios from "axios";
import { useEffect, useState } from "react";

export default function Header(){
    const [user,setUser] = useState({})
    function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

    useEffect(()=>{
        async function loadUser(){
            
        const response=await axios.get("http://localhost:8080/api/user/",
            getAuthConfig()
        )
        console.log(response)
        setUser(response.data)
        }
        loadUser();
    },[])
    return(<>
       <header className="expense-topbar">
          <div className="topbar-profile">
            <span className="notification-icon" aria-hidden="true">♧</span>
            <div className="profile-avatar">A</div>
            <span>Hello, {user.name}</span>
            
          </div>
        </header>
    </>)
}
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

 function Login() {
  const navigate = useNavigate();
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  async function submit(e) {

    const data = {
      email: email,
      password: password
    };

    // 🔥 CLEAR OLD SESSION (SAFE SWITCH)
    localStorage.clear();
    try{
        const response=await axios
      .post("/api/auth/login", data)
      const token = response.data
    if (!token) {
          alert("Login failed: token not received");
          return;
    }
    
        // ✅ REQUIRED FOR YOUR APP
        localStorage.setItem("token", token);
        localStorage.setItem("role", "USER");
        navigate("/home");


    }
    catch(error){
                alert(error.response?.data || "Invalid email or password");
                console.log(error)

    }
}
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <h3 className="text-center mb-1">Track Expense Login</h3>
        <p className="text-center text-muted mb-4">
          Sign in
        </p>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="user@gmail.com"
              onChange={(e)=>{
                if(e.target.value.trim()!=""){
                    setEmail(e.target.value)
                }
              }}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              onChange={(e)=>{
                if(e.target.value.trim()!="")
                    setPassword(e.target.value)
              }}
              required
            />
          </div>

          <button onClick={submit} className="btn btn-success w-100 py-2 fw-semibold">
            Login
          </button>
<a onClick={()=>{
  navigate("/register")
}}>Register Here</a>

        <hr className="my-4" />

      </div>
    </div>
  );
}

export default Login;
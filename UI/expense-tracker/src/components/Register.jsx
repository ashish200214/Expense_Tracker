import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [mobileNo,setMobileNo] = useState("")
    
    const navigate = useNavigate();

    async function  submit(e) {
        const data = {
            "name" : name,
            "email" : email,
            "password" : password,
            "mobileNo" : mobileNo,
        }
        console.log(data)
            await axios.post("http://localhost:8080/api/auth/register", data)
                .then(() => {
                    alert("User registered successfully");
                    navigate("/login");
                })
                .catch((err) => {
                    alert(err.response?.data || "Registration failed");
                    console.log(err)
                });
    }

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: "450px", width: "100%" }}>
                <h3 className="text-center mb-3">User Registration</h3>

                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" name="name" className="form-control" onChange={(e)=>{
                            if(e.target.value.trim()!=""){
                                setName(e.target.value)
                            }
                        }} required />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control" required 
                        onChange={(e)=>{
                            if(e.target.value.trim()!=""){
                                setEmail(e.target.value)
                            }
                        }}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control" required onChange={(e)=>{
                            if(e.target.value.trim()!=""){
                                setPassword(e.target.value)
                            }
                        }} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Mobile Number</label>
                        <input maxLength={10} type="text" name="mobileNo" className="form-control" required onChange={(e)=>{
                            if(e.target.value.trim()!=""){
                                setMobileNo(e.target.value)
                            }
                        }}/>
                    </div>

                    
                    <button onClick={submit} className="btn btn-primary w-100">
                        Register
                    </button>
            </div>
        </div>
    );
}

export default Register;
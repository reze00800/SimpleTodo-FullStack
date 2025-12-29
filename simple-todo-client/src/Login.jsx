import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


  
    const handleRegister = async () => {
        try {
            await axios.post("https://localhost:7102/api/Auth/register", {
                username: username, 
                password: password 
            });
            alert("Registered! Now Login.");
        } catch (error) { 
            console.error(error);
            alert("Registration Failed"); 
        }
    };

    // LOGIN FUNCTION
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("https://localhost:7102/api/Auth/login", {
                username: username, 
                password: password 
            });
            
            localStorage.setItem("token", res.data.token);
            navigate("/todo");
        } catch (error) { 
            console.error(error);
            alert("Login Failed"); 
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "400px" }}>
            <div className="card p-4 shadow">
                <h3 className="text-center">Welcome</h3>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label>Username</label>
                        <input className="form-control" onChange={e => setUsername(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 mb-2">Login</button>
                    <button type="button" onClick={handleRegister} className="btn btn-outline-secondary w-100">Register First</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import AuthService from '../services/AuthService';

const LoginComponent = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    
    // Initialize the navigate function
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        
        // Calling the Service to send data to the Backend
        AuthService.login(email, password)
            .then(response => {
                // If the backend returns 200 OK, we go to the CRUD list
                console.log("Login successful:", response.data);
                navigate('/employees'); 
            })
            .catch(error => {
                // If credentials are wrong or backend is down
                console.error("Login error:", error);
                setMessage("Login Failed. Please check your email and password.");
            });
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 card p-4 shadow">
                    <h2 className="text-center">Login</h2>
                    <form onSubmit={handleLogin}>
                        <div className="form-group mb-3">
                            <label>Email:</label>
                            <input 
                                className="form-control"
                                type="email" 
                                placeholder="Enter your email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="form-group mb-3">
                            <label>Password:</label>
                            <input 
                                className="form-control"
                                type="password" 
                                placeholder="Enter password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        <button className="btn btn-success w-100" type="submit">Login</button>
                    </form>
                    {message && <p className="text-danger mt-3 text-center">{message}</p>}
                </div>
            </div>
        </div>
    );
};

export default LoginComponent;
import React, { useState } from "react";
import './LoginSignup.css';
import { useNavigate } from 'react-router-dom';
import User from '../../Asset/LoginSignup/userlog.png';
import Email from '../../Asset/LoginSignup/email.png';
import Password from '../../Asset/LoginSignup/password.png';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import background from  '../../Asset/LoginSignup/background.png';

const LoginSignup = () => {
    const [action, setAction] = useState("Sign Up");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const isValidate = () => {
        let isproceed = true;
        let errorMessages = { name: "", email: "", password: "" };

        if (action === "Sign Up") {
            if (name.trim() === '') {
                isproceed = false;
                errorMessages.name = 'Please enter your name.';
            }
        }
        
        if (email.trim() === '') {
            isproceed = false;
            errorMessages.email = 'Please enter your email.';
        } else if (!/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/.test(email)) {
            isproceed = false;
            errorMessages.email = 'Please enter a valid email.';
        }

        if (password.trim() === '') {
            isproceed = false;
            errorMessages.password = 'Please enter your password.';
        } else if (password.length < 6) {
            isproceed = false;
            errorMessages.password = 'Password must be at least 6 characters long.';
        }

        setErrors(errorMessages);

        // Trigger toast messages based on errors
        for (const key in errorMessages) {
            if (errorMessages[key]) {
                toast.warning(errorMessages[key]);
            }
        }

        return isproceed;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isValidate()) {
            if (action === "Sign Up") {
                handleSignUp();
            } else if (action === "Login") {
                handleLogin();
            }
        }
    };

    const handleSignUp = () => {
        let regobj = { name, email, password };

        fetch("http://localhost:5000/user", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(regobj)
        })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            toast.success('Sign Up successful.');
            setAction("Login"); // Automatically switch to login after successful signup
        })
        .catch((err) => {
            toast.error('Sign Up failed: ' + err.message);
        });
    };

    const handleLogin = () => {
        fetch(`http://localhost:5000/user?email=${email}&password=${password}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            if (data.length > 0) {
                toast.success('Login successful.');
                navigate('/home');
            } else {
                toast.error('Invalid email or password.');
            }
        })
        .catch((err) => {
            toast.error('Login failed: ' + err.message);
        });
    };

    return (
        <div className="background" style={{ backgroundImage: `url(${background})` }}>
            <form className="container" onSubmit={handleSubmit}> 
                <div className="Header"> 
                    <div className="text">{action}</div>
                    <div className="underline"></div>
                </div>
                <div className="inputs">
                    {action === "Sign Up" && (
                        <div className="input">
                            <img src={User} alt="User" />
                            <input 
                                type="text" 
                                placeholder="Name"  
                                value={name} 
                                onChange={(e) => setName(e.target.value)}  
                                className="form-control" />
                        </div>
                    )}
                    <div className="input">
                        <img src={Email} alt="Email" />
                        <input 
                            type="email"  
                            placeholder="Email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}  
                            className="form-control" />
                    </div>
                    <div className="input">
                        <img src={Password} alt="Password" />
                        <input 
                            type="password"  
                            placeholder="Password" 
                            value={password}  
                            onChange={(e) => setPassword(e.target.value)} 
                            className="form-control" />
                    </div>   
                    {action === "Login" && (
                        <div className="forgot-password">
                            Forgot Password?<span>Click Here!</span> 
                        </div>
                    )}
                </div>
                <div className="submit-container">
                    <button 
                        type="submit"
                        className={action === "Login" ? "submit gray" : "submit"} 
                        onClick={() => { setAction("Sign Up") }}>
                        Sign Up
                    </button>
                    <button 
                        type="submit"
                        className={action === "Sign Up" ? "submit gray" : "submit"} 
                        onClick={() => { setAction("Login") }}>
                        Login
                    </button>
                    {/* <button type="submit" className="submit-action">
                        {action}
                    </button> */}
                    
                </div>
            </form> 
        </div>
    );
};

export default LoginSignup;
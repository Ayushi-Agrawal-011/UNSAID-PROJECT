import { useState } from "react";
import api from "../apis/axios";
import "./Login.css";

import { useNavigate } from "react-router-dom";
function Login(){

    const [formData,setFormData] = useState({
        email:"",
        password:""
    });

const navigate = useNavigate();
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };


    const handleSubmit=async(e)=>{
        e.preventDefault();

        try{

            const response = await api.post( "/users/login", formData);

        console.log(response.data);


        localStorage.setItem(
            "token",
            response.data.token
        );


        localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
        );



alert("Login successful");

navigate("/dashboard");

        }
        catch(error){

            alert(error.response?.data?.message || "Login failed");

        }

    };


    return(

        <div className="login-container">

            <div className="login-card">

                <h1>Welcome Back</h1>

                <p>Login to continue with UNSAID</p>


                <form onSubmit={handleSubmit}>


                    <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    />


                    <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    />


                    <button type="submit">
                        Login
                    </button>


                </form>


                <p className="register-text">
                    Don't have an account? Register
                </p>


            </div>

        </div>

    );

}


export default Login;
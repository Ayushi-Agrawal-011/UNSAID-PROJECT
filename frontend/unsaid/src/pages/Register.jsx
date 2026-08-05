// // import { useState } from "react";
// // import api from "../apis/axios";


// // function Register(){

// //     const [formData,setFormData] = useState({
// //         name:"",
// //         email:"",
// //         password:""
// //     });


// //     const handleChange = (e)=>{
// //         setFormData({
// //             ...formData,
// //             [e.target.name]: e.target.value
// //         });
// //     };


// //     const handleSubmit = async(e)=>{
// //         e.preventDefault();

// //         try{

// //             const response = await api.post("/register", formData);

// //             console.log(response.data);

// //             alert("Registration successful");

// //         }
// //         catch(error){

// //             console.log(error.response?.data);

// //             alert("Registration failed");

// //         }
// //     };


// //     return(
// //         <div>

// //             <h1>Register</h1>

// //             <form onSubmit={handleSubmit}>

// //                 <input
// //                     type="text"
// //                     name="name"
// //                     placeholder="Enter name"
// //                     onChange={handleChange}
// //                 />

// //                 <br/>

// //                 <input
// //                     type="email"
// //                     name="email"
// //                     placeholder="Enter email"
// //                     onChange={handleChange}
// //                 />

// //                 <br/>

// //                 <input
// //                     type="password"
// //                     name="password"
// //                     placeholder="Enter password"
// //                     onChange={handleChange}
// //                 />

// //                 <br/>

// //                 <button type="submit">
// //                     Register
// //                 </button>

// //             </form>

// //         </div>
// //     );

// // }

// // export default Register;
// import { useState } from "react";
// import api from "../apis/axios";


// import "./Register.css";
// function Register(){

//     const [formData,setFormData] = useState({
//         name:"",
//         email:"",
//         password:""
//     });


//     const handleChange = (e)=>{
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };


//     const handleSubmit = async(e)=>{
//         e.preventDefault();

//         try{

//             const response = await api.post("/register", formData);

//             console.log(response.data);

//             alert("Registration successful");

//         }
//         catch(error){

//             alert(error.response?.data?.message || "Registration failed");

//         }
//     };


//     return(

//         <div className="register-container">

//             <div className="register-card">

//                 <h1>Create Account</h1>

//                 <p>Join UNSAID and share your thoughts freely</p>


//                 <form onSubmit={handleSubmit}>

//                     <input
//                     type="text"
//                     name="name"
//                     placeholder="Full Name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     />


//                     <input
//                     type="email"
//                     name="email"
//                     placeholder="Email Address"
//                     value={formData.email}
//                     onChange={handleChange}
//                     />


//                     <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     />


//                     <button type="submit">
//                         Register
//                     </button>

//                 </form>


//                 <p className="login-text">
//                     Already have an account? Login
//                 </p>

//             </div>

//         </div>

//     )

// }


// export default Register;
import { useState } from "react";
import api from "../apis/axios";
import "./Register.css";


function Register(){

    const [formData,setFormData] = useState({
        name:"",
        email:"",
        password:""
    });

    const [error,setError] = useState("");
    const [loading,setLoading] = useState(false);


    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };


    const handleSubmit=async(e)=>{
        e.preventDefault();

        setError("");
        setLoading(true);

        try{

            const response = await api.post("/users/register",formData);

            alert(response.data.message);

            setFormData({
                name:"",
                email:"",
                password:""
            });

        }
        catch(error){

            setError(
                error.response?.data?.message ||
                "Registration failed"
            );

        }
        finally{
            setLoading(false);
        }

    };


    return(

        <div className="register-page">


            <div className="register-box">


                <div className="logo">
                    UNSAID
                </div>


                <h1>
                    Create your account
                </h1>


                <p className="description">
                    A safe space for your unspoken thoughts.
                </p>



                <form onSubmit={handleSubmit}>


                    <label>
                        Full Name
                    </label>

                    <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    />



                    <label>
                        Email Address
                    </label>

                    <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    />



                    <label>
                        Password
                    </label>

                    <input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    />



                    {
                        error &&
                        <p className="error">
                            {error}
                        </p>
                    }



                    <button disabled={loading}>

                    {
                        loading
                        ?
                        "Creating account..."
                        :
                        "Create Account"
                    }

                    </button>


                </form>



                <p className="login-text">
                    Already have an account?
                    <span> Login</span>
                </p>


            </div>


        </div>

    );

}


export default Register;
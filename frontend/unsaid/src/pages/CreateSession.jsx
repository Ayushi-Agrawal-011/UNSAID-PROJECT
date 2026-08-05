import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apis/axios";
import "./CreateSession.css";
console.log("Create Session Page Loaded");

function CreateSession(){

    const navigate = useNavigate();


    const [formData,setFormData] = useState({

        title:"",
        description:""

    });


    const [inviteCode,setInviteCode] = useState("");



    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    };



    const handleSubmit=async(e)=>{

        e.preventDefault();
  console.log("Create Session button clicked");

        try{


            const response = await api.post(
                "/session/create",
                formData
            );


            console.log(response.data);


            setInviteCode(
                response.data.session.inviteCode
            );


        }
        catch(error){
 console.log(error.response);
            alert(
                error.response?.data?.message ||
                "Session creation failed"
            );

        }

    };



    return(

        <div className="session-container">


            <div className="session-card">


                <h1>
                    Create Perspective Exchange
                </h1>



                <form onSubmit={handleSubmit}>


                    <input

                    type="text"

                    name="title"

                    placeholder="Session Title"

                    value={formData.title}

                    onChange={handleChange}

                    />



                    <textarea

                    name="description"

                    placeholder="Describe the situation"

                    value={formData.description}

                    onChange={handleChange}

                    />



                    <button type="submit">

                        Create Session

                    </button>


                </form>




                {
                    inviteCode &&

                    <div className="code-box">

                        <h3>
                            Session Created 🎉
                        </h3>

                        <p>
                            Share this code:
                        </p>

                        <h2>
                            {inviteCode}
                        </h2>

                    </div>

                }



            </div>


        </div>

    );

}


export default CreateSession;
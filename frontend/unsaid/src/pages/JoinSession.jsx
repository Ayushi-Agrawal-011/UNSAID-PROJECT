import { useState } from "react";
import api from "../apis/axios";
import "./JoinSession.css";


function JoinSession(){

    const [inviteCode,setInviteCode] = useState("");
    const [message,setMessage] = useState("");


    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{

            const response = await api.post(
                "/session/join",
                {
                    inviteCode
                }
            );


            console.log(response.data);

            setMessage("Joined session successfully 🎉");


        }
        catch(error){

            console.log(error.response);


            setMessage(
                error.response?.data?.message ||
                "Failed to join session"
            );

        }

    };



    return(

        <div className="join-container">


            <div className="join-card">


                <h1>
                    Join Session
                </h1>


                <p>
                    Enter the invite code shared with you
                </p>



                <form onSubmit={handleSubmit}>


                    <input

                    type="text"

                    placeholder="Enter Invite Code"

                    value={inviteCode}

                    onChange={(e)=>
                        setInviteCode(e.target.value)
                    }

                    />



                    <button type="submit">

                        Join Session

                    </button>


                </form>


                {
                    message &&

                    <h3>
                        {message}
                    </h3>

                }



            </div>


        </div>

    );

}


export default JoinSession;
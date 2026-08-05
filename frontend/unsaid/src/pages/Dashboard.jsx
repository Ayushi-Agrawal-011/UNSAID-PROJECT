// import { useNavigate } from "react-router-dom";
// import "./Dashboard.css";


// function Dashboard(){

//     const navigate = useNavigate();

//     const user = JSON.parse(
//         localStorage.getItem("user")
//     );


//     const logout = ()=>{

//         localStorage.removeItem("token");
//         localStorage.removeItem("user");

//         navigate("/login");

//     };


//     return (

//         <div className="dashboard">


//             <nav className="navbar">

//                 <h2>UNSAID</h2>

//                 <div>
//                     <span>
//                         {user?.name}
//                     </span>

//                     <button onClick={logout}>
//                         Logout
//                     </button>
//                 </div>

//             </nav>



//             <main>


//                 <section className="hero">


//                     <h1>
//                         Welcome, {user?.name} 👋
//                     </h1>


//                     <p>
//                         Understand perspectives,
//                         not just opinions.
//                     </p>


//                     <button 
//                     className="primary-btn"
//                     onClick={()=>navigate("/create-session")}
//                     >
//                         + Create Perspective Exchange
//                     </button>


//                 </section>



//                 <section className="cards">


//                     <div className="feature-card">

//                         <h3>
//                             Create Session
//                         </h3>

//                         <p>
//                             Start a conversation where
//                             everyone can share their perspective.
//                         </p>

//                     </div>



//                     <div className="feature-card">
// <button onClick={()=>navigate("/join-session")}>
//     Join Session
// </button>

//                         <p>
//                             Enter an invite code and
//                             understand another viewpoint.
//                         </p>

//                     </div>


//                 </section>



//                 <section className="sessions">

//                     <h2>
//                         Your Sessions
//                     </h2>


//                     <div className="empty">

//                         <p>
//                             No sessions yet
//                         </p>

//                         <span>
//                             Create your first perspective exchange
//                         </span>

//                     </div>


//                 </section>


//             </main>


//         </div>

//     );

// }


// export default Dashboard;
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";


function Dashboard(){

    const navigate = useNavigate();


    return(

        <div className="dashboard">


            <nav className="navbar">

                <h2>UNSAID</h2>


                <div>

                    <button 
                    className="logout">
                        Logout
                    </button>

                </div>


            </nav>



            <section className="hero">

                <h1>
                    Understand What Remains Unsaid
                </h1>


                <p>
                    Create a safe space where two people
                    can share their perspectives and understand
                    each other better.
                </p>


                <div className="actions">


                    <button
                    onClick={()=>
                    navigate("/create-session")}
                    className="primary-btn">

                        Create Session

                    </button>



                    <button
                    onClick={()=>
                    navigate("/join-session")}
                    className="secondary-btn">

                        Join Session

                    </button>


                </div>


            </section>




            <section className="cards">


                <div className="feature-card">

                    <h3>
                        📝 Share Perspective
                    </h3>

                    <p>
                        Express your thoughts and feelings
                        without interruption.
                    </p>

                </div>



                <div className="feature-card">

                    <h3>
                        🤝 Understand Better
                    </h3>

                    <p>
                        See different viewpoints and reduce
                        misunderstandings.
                    </p>

                </div>




                <div className="feature-card">

                    <h3>
                        💬 Better Communication
                    </h3>

                    <p>
                        Build stronger connections through
                        honest conversations.
                    </p>

                </div>


            </section>



            <section className="sessions">

                <h2>
                    Your Sessions
                </h2>


                <div className="empty">

                    No sessions yet. Create your first session.

                </div>


            </section>


        </div>

    );

}


export default Dashboard;
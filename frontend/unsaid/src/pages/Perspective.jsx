// import { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../apis/axios";
// import "./Perspective.css";

// function Perspective() {
//    console.log("🔥 PERSPECTIVE COMPONENT LOADED");
//     const { sessionId } = useParams();
//     const navigate = useNavigate();

//     const [formData, setFormData] = useState({
//         situation: "",
//         thoughts: "",
//         feelings: "",
//         expectations: "",
//         concerns: ""
//     });

//     const [loading, setLoading] = useState(false);
//     const [submitted, setSubmitted] = useState(true);


//     const handleChange = (e) => {

//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });

//     };


//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             setLoading(true);

//             const response = await api.post(
//                 "/perspective/submit",
//                 {
//                     sessionId,
//                     ...formData
//                 }
//             );

//             alert(response.data.message);

//             // Don't navigate away.
//             // Show AI analysis option instead.
//             setSubmitted(true);
// console.log("SUBMITTED STATE SET TO TRUE");
//         }
//         catch (error) {

//             console.log(error.response);

//             alert(
//                 error.response?.data?.message ||
//                 "Perspective submission failed"
//             );

//         }
//         finally {

//             setLoading(false);

//         }

//     };


//     const handleAIAnalysis = async () => {

//         try {

//             setLoading(true);

//             const response = await api.post(
//                 `/perspective/analyze/${sessionId}`
//             );


//             navigate(
//                 `/session/${sessionId}/understanding`,
//                 {
//                     state: {
//                         analysis: response.data.analysis
//                     }
//                 }
//             );

//         }
//         catch (error) {

//             console.log(error.response);

//             alert(
//                 error.response?.data?.message ||
//                 "AI analysis failed"
//             );

//         }
//         finally {

//             setLoading(false);

//         }

//     };


//     // --------------------------------
//     // AFTER PERSPECTIVE IS SUBMITTED
//     // --------------------------------

//     if (submitted) {

//         return (

//             <div className="perspective-page">

//                 <div className="perspective-card perspective-success">

//                     <div className="success-icon">
//                         ✓
//                     </div>


//                     <span className="private-label">
//                         PRIVATE · SAVED
//                     </span>


//                     <h1>
//                         Your perspective is saved
//                     </h1>


//                     <p>
//                         Your raw perspective remains private
//                         and will not be shown directly to the
//                         other participant.
//                     </p>


//                     <button
//                         className="primary-btn"
//                         onClick={handleAIAnalysis}
//                         disabled={loading}
//                     >

//                         {loading
//                             ? "Understanding..."
//                             : "✨ Help Me Understand"
//                         }

//                     </button>


//                     <button
//                         className="secondary-btn"
//                         onClick={() =>
//                             navigate(
//                                 `/session/${sessionId}`
//                             )
//                         }
//                     >
//                         Back to Session
//                     </button>

//                 </div>

//             </div>

//         );

//     }


//     // --------------------------------
//     // PERSPECTIVE FORM
//     // --------------------------------

//     return (

//         <div className="perspective-page">

//             <div className="perspective-card">


//                 <div className="perspective-heading">

//                     <span>
//                         PRIVATE · YOUR SIDE
//                     </span>


//                     <h1>
//                         Help us understand your perspective
//                     </h1>


//                     <p>
//                         Share honestly. Your raw perspective
//                         is private and will not be shown directly
//                         to the other participant.
//                     </p>

//                 </div>


//                 <form onSubmit={handleSubmit}>


//                     <div className="perspective-field">

//                         <label>
//                             What happened?
//                         </label>

//                         <textarea
//                             name="situation"
//                             value={formData.situation}
//                             onChange={handleChange}
//                             placeholder="Describe the situation as you experienced it..."
//                             required
//                         />

//                     </div>


//                     <div className="perspective-field">

//                         <label>
//                             What were you thinking?
//                         </label>

//                         <textarea
//                             name="thoughts"
//                             value={formData.thoughts}
//                             onChange={handleChange}
//                             placeholder="What did you think was happening?"
//                             required
//                         />

//                     </div>


//                     <div className="perspective-field">

//                         <label>
//                             How did you feel?
//                         </label>

//                         <textarea
//                             name="feelings"
//                             value={formData.feelings}
//                             onChange={handleChange}
//                             placeholder="Describe how the situation made you feel..."
//                             required
//                         />

//                     </div>


//                     <div className="perspective-field">

//                         <label>
//                             What did you expect?
//                         </label>

//                         <textarea
//                             name="expectations"
//                             value={formData.expectations}
//                             onChange={handleChange}
//                             placeholder="What did you expect from the other person?"
//                             required
//                         />

//                     </div>


//                     <div className="perspective-field">

//                         <label>
//                             Anything you're concerned about?
//                         </label>

//                         <textarea
//                             name="concerns"
//                             value={formData.concerns}
//                             onChange={handleChange}
//                             placeholder="Anything else you want the AI to understand..."
//                         />

//                     </div>


//                     <button
//                         type="submit"
//                         className="primary-btn"
//                         disabled={loading}
//                     >

//                         {loading
//                             ? "Saving..."
//                             : "Save My Perspective"
//                         }

//                     </button>


//                 </form>

//             </div>

//         </div>

//     );

// }

// export default Perspective;
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../apis/axios";
import "./Perspective.css";

function Perspective() {

    const { sessionId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);


    const handleAIAnalysis = async () => {

        try {

            setLoading(true);

            console.log(
                "ANALYZING SESSION:",
                sessionId
            );

            const response = await api.post(
                `/perspective/analyze/${sessionId}`
            );

            console.log(
                "AI RESPONSE:",
                response.data
            );

            navigate(
                `/session/${sessionId}/understanding`,
                {
                    state: {
                        analysis: response.data.analysis
                    }
                }
            );

        } catch (error) {

            console.log(
                "AI ANALYSIS ERROR:",
                error.response
            );

            alert(
                error.response?.data?.message ||
                "AI analysis failed"
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="perspective-page">

            <div className="perspective-card perspective-success">


                {/* Success Icon */}

                <div className="success-icon">
                    ✓
                </div>


                {/* Privacy Label */}

                <span className="private-label">
                    PRIVATE · SAVED
                </span>


                {/* Heading */}

                <h1>
                    Your perspective is saved
                </h1>


                {/* Description */}

                <p>
                    Your raw perspective remains private
                    and will not be shown directly to the
                    other participant.
                </p>


                {/* AI Button */}

                <button
                    className="primary-btn"
                    onClick={handleAIAnalysis}
                    disabled={loading}
                >

                    {loading
                        ? "Understanding..."
                        : "✨ Help Me Understand"
                    }

                </button>


                {/* Back Button */}

                <button
                    className="secondary-btn"
                    onClick={() =>
                        navigate(
                            `/session/${sessionId}`
                        )
                    }
                >

                    Back to Session

                </button>


            </div>

        </div>

    );

}

export default Perspective;
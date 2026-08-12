// import { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../apis/axios";
// import "./PerspectiveForm.css";

// function PerspectiveForm() {

//     const { sessionId } = useParams();
//     const navigate = useNavigate();

//     const [formData, setFormData] = useState({
//         story: "",
//         feelings: "",
//         expectations: "",
//         additionalNotes: ""
//     });

//     const [loading, setLoading] = useState(false);


//     const handleChange = (e) => {

//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });

//     };


//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         setLoading(true);

//         try {

//             const response = await api.post(
//                 "/session/submit-perspective",
//                 {
//                     sessionId,
//                     ...formData
//                 }
//             );

//             alert(response.data.message);

// navigate(`/session/${sessionId}/perspective/saved`);
           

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


//     return (

//         <div className="perspective-container">

//             <div className="perspective-card">

//                 <div className="perspective-header">

//                     <span className="step-label">
//                         YOUR PERSPECTIVE
//                     </span>

//                     <h1>
//                         Tell Your Side
//                     </h1>

//                     <p>
//                         Share your thoughts honestly.
//                         There are no right or wrong answers.
//                     </p>

//                 </div>


//                 <form onSubmit={handleSubmit}>


//                     <div className="form-group">

//                         <label>
//                             What happened from your perspective?
//                         </label>

//                         <textarea
//                             name="story"
//                             placeholder="Describe what happened..."
//                             value={formData.story}
//                             onChange={handleChange}
//                             required
//                         />

//                     </div>


//                     <div className="form-group">

//                         <label>
//                             How did you feel?
//                         </label>

//                         <textarea
//                             name="feelings"
//                             placeholder="Tell us how the situation made you feel..."
//                             value={formData.feelings}
//                             onChange={handleChange}
//                             required
//                         />

//                     </div>


//                     <div className="form-group">

//                         <label>
//                             What were you expecting?
//                         </label>

//                         <textarea
//                             name="expectations"
//                             placeholder="What did you expect from the other person?"
//                             value={formData.expectations}
//                             onChange={handleChange}
//                             required
//                         />

//                     </div>


//                     <div className="form-group">

//                         <label>
//                             Anything else you want to share?
//                         </label>

//                         <textarea
//                             name="additionalNotes"
//                             placeholder="Anything that might help explain your perspective..."
//                             value={formData.additionalNotes}
//                             onChange={handleChange}
//                         />

//                     </div>


//                     <button
//                         type="submit"
//                         disabled={loading}
//                     >

//                         {loading
//                             ? "Submitting..."
//                             : "Submit Perspective"
//                         }

//                     </button>


//                 </form>

//             </div>

//         </div>

//     );

// }

// export default PerspectiveForm;
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../apis/axios";
import "./Perspective.css";

function PerspectiveForm() {

    const { sessionId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        situation: "",
        thoughts: "",
        feelings: "",
        expectations: "",
        concerns: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await api.post(
                "/perspective/submit",
                {
                    sessionId,
                    ...formData
                }
            );

            console.log("SUBMIT RESPONSE:", response.data);

            alert(response.data.message);

            // Go to saved perspective screen
            navigate(
                `/session/${sessionId}/perspective/saved`
            );

        } catch (error) {

            console.log("SUBMIT ERROR:", error.response);

            alert(
                error.response?.data?.message ||
                "Perspective submission failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="perspective-page">

            <div className="perspective-card">

                <div className="perspective-heading">

                    <span>
                        PRIVATE · YOUR SIDE
                    </span>

                    <h1>
                        Help us understand your perspective
                    </h1>

                    <p>
                        Share honestly. Your raw perspective
                        is private and will not be shown directly
                        to the other participant.
                    </p>

                </div>


                <form onSubmit={handleSubmit}>

                    {/* Situation */}

                    <div className="perspective-field">

                        <label>
                            What happened?
                        </label>

                        <textarea
                            name="situation"
                            value={formData.situation}
                            onChange={handleChange}
                            placeholder="Describe the situation as you experienced it..."
                            required
                        />

                    </div>


                    {/* Thoughts */}

                    <div className="perspective-field">

                        <label>
                            What were you thinking?
                        </label>

                        <textarea
                            name="thoughts"
                            value={formData.thoughts}
                            onChange={handleChange}
                            placeholder="What did you think was happening?"
                            required
                        />

                    </div>


                    {/* Feelings */}

                    <div className="perspective-field">

                        <label>
                            How did you feel?
                        </label>

                        <textarea
                            name="feelings"
                            value={formData.feelings}
                            onChange={handleChange}
                            placeholder="Describe how the situation made you feel..."
                            required
                        />

                    </div>


                    {/* Expectations */}

                    <div className="perspective-field">

                        <label>
                            What did you expect?
                        </label>

                        <textarea
                            name="expectations"
                            value={formData.expectations}
                            onChange={handleChange}
                            placeholder="What did you expect from the other person?"
                            required
                        />

                    </div>


                    {/* Concerns */}

                    <div className="perspective-field">

                        <label>
                            Anything you're concerned about?
                        </label>

                        <textarea
                            name="concerns"
                            value={formData.concerns}
                            onChange={handleChange}
                            placeholder="Anything else you want the AI to understand..."
                        />

                    </div>


                    {/* Submit */}

                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Saving..."
                            : "Save My Perspective"
                        }

                    </button>

                </form>

            </div>

        </div>

    );
}

export default PerspectiveForm;
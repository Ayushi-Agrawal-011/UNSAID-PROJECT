import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../apis/axios";
import "./PerspectiveForm.css";

function PerspectiveForm() {

    const { sessionId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        story: "",
        feelings: "",
        expectations: "",
        additionalNotes: ""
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

        setLoading(true);

        try {

            const response = await api.post(
                "/session/submit-perspective",
                {
                    sessionId,
                    ...formData
                }
            );

            alert(response.data.message);

            navigate("/dashboard");

        }
        catch (error) {

            console.log(error.response);

            alert(
                error.response?.data?.message ||
                "Perspective submission failed"
            );

        }
        finally {

            setLoading(false);

        }

    };


    return (

        <div className="perspective-container">

            <div className="perspective-card">

                <div className="perspective-header">

                    <span className="step-label">
                        YOUR PERSPECTIVE
                    </span>

                    <h1>
                        Tell Your Side
                    </h1>

                    <p>
                        Share your thoughts honestly.
                        There are no right or wrong answers.
                    </p>

                </div>


                <form onSubmit={handleSubmit}>


                    <div className="form-group">

                        <label>
                            What happened from your perspective?
                        </label>

                        <textarea
                            name="story"
                            placeholder="Describe what happened..."
                            value={formData.story}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            How did you feel?
                        </label>

                        <textarea
                            name="feelings"
                            placeholder="Tell us how the situation made you feel..."
                            value={formData.feelings}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            What were you expecting?
                        </label>

                        <textarea
                            name="expectations"
                            placeholder="What did you expect from the other person?"
                            value={formData.expectations}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Anything else you want to share?
                        </label>

                        <textarea
                            name="additionalNotes"
                            placeholder="Anything that might help explain your perspective..."
                            value={formData.additionalNotes}
                            onChange={handleChange}
                        />

                    </div>


                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Submitting..."
                            : "Submit Perspective"
                        }

                    </button>


                </form>

            </div>

        </div>

    );

}

export default PerspectiveForm;
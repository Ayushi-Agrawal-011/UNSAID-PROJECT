import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./Understanding.css";

function Understanding() {

    const { sessionId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const analysis = location.state?.analysis;


    if (!analysis) {

        return (

            <div className="understanding-page">

                <div className="understanding-card">

                    <h2>
                        No analysis available
                    </h2>

                    <button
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


    return (

        <div className="understanding-page">

            <div className="understanding-card">

                <span className="ai-label">
                    AI REFLECTION
                </span>

                <h1>
                    A clearer look at your perspective
                </h1>

                <p className="understanding-intro">
                    This isn't about deciding who is right
                    or wrong. It's about helping you understand
                    your own perspective more clearly.
                </p>


                <div className="analysis-box">

                    {analysis
                        .split("\n")
                        .map((line, index) => (

                            line.trim() && (
                                <p key={index}>
                                    {line}
                                </p>
                            )

                        ))
                    }

                </div>


                <button
                    className="primary-btn"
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

export default Understanding;
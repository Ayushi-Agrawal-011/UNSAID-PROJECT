
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../apis/axios";

function SessionDetails() {

    const { sessionId } = useParams();
    const navigate = useNavigate();

    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        const fetchSession = async () => {

            try {

                const response = await api.get(
                    `/session/${sessionId}`
                );

                setSession(response.data.session);

            }
            catch (error) {

                console.log(error.response);

                setError(
                    error.response?.data?.message ||
                    "Unable to load session"
                );

            }
            finally {

                setLoading(false);

            }

        };

        fetchSession();

    }, [sessionId]);


    if (loading) {

        return (
            <div className="session-details">
                <h2>Loading session...</h2>
            </div>
        );

    }


    if (error) {

        return (
            <div className="session-details">

                <h2>{error}</h2>

                <button
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>

            </div>
        );

    }


    if (!session) {

        return (
            <div className="session-details">
                <h2>Session not found</h2>
            </div>
        );

    }


    return (

        <div className="session-details">

            <button
                onClick={() => navigate("/dashboard")}
            >
                ← Back
            </button>


            <h1>
                {session.title}
            </h1>


            <p>
                {session.description}
            </p>


            <div className="session-info">

                <p>
                    <strong>Status:</strong>{" "}
                    {session.status}
                </p>


                <p>
                    <strong>Participants:</strong>{" "}
                    {session.participants.length}
                </p>


                <p>
                    <strong>Invite Code:</strong>{" "}
                    {session.inviteCode}
                </p>

            </div>


            <button
                className="primary-btn"
                onClick={() =>
                    navigate(
                        `/session/${sessionId}/perspective`
                    )
                }
            >
                Share My Perspective
            </button>

    <button
        className="secondary-btn"
        onClick={() =>
            navigate(
                `/session/${sessionId}/chat`
            )
        }
    >
        💬 Conversation
    </button>
        </div>

    );

}

export default SessionDetails;


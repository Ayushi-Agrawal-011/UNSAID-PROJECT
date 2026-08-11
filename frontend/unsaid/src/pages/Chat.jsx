import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../apis/axios";
import "./Chat.css";

function Chat() {

    const { sessionId } = useParams();

    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);


    const fetchMessages = async () => {

        try {

            const response = await api.get(
                `/messages/${sessionId}`
            );

            setMessages(response.data.messages);

        }
        catch (error) {

            console.log(error.response);

        }
        finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchMessages();

    }, [sessionId]);


    const handleSend = async (e) => {

        e.preventDefault();

        if (!text.trim()) return;


        try {

            setSending(true);


            const response = await api.post(
                "/messages/send",
                {
                    sessionId,
                    text
                }
            );


            setMessages((previous) => [

                ...previous,

                response.data.data

            ]);


            setText("");

        }
        catch (error) {

            console.log(error.response);

            alert(
                error.response?.data?.message ||
                "Message could not be sent"
            );

        }
        finally {

            setSending(false);

        }

    };


    return (

        <div className="private-chat-page">


            <div className="private-chat-header">

                <div>

                    <span className="private-label">
                        PRIVATE SPACE
                    </span>

                    <h1>
                        Your Perspective
                    </h1>

                    <p>
                        Write freely. Your messages are
                        private.
                    </p>

                </div>

                <div className="privacy-badge">
                    🔒 Private
                </div>

            </div>



            <div className="private-chat-body">


                {loading ? (

                    <div className="chat-empty">
                        Loading...
                    </div>

                ) : messages.length === 0 ? (

                    <div className="chat-empty">

                        <div className="empty-icon">
                            💭
                        </div>

                        <h2>
                            Start sharing
                        </h2>

                        <p>
                            Tell us what happened from
                            your point of view.
                        </p>

                    </div>

                ) : (

                    <div className="message-list">

                        {messages.map((message) => (

                            <div
                                className="my-message"
                                key={message._id}
                            >

                                <p>
                                    {message.text}
                                </p>

                                <span>

                                    {new Date(
                                        message.createdAt
                                    ).toLocaleTimeString(
                                        [],
                                        {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        }
                                    )}

                                </span>

                            </div>

                        ))}

                    </div>

                )}

            </div>



            <form
                className="private-message-form"
                onSubmit={handleSend}
            >

                <input

                    type="text"

                    value={text}

                    onChange={(e) =>
                        setText(e.target.value)
                    }

                    placeholder="Share what you're thinking..."

                />


                <button
                    type="submit"
                    disabled={
                        sending ||
                        !text.trim()
                    }
                >

                    {sending ? "Sending..." : "Send"}

                </button>

            </form>


        </div>

    );

}

export default Chat;
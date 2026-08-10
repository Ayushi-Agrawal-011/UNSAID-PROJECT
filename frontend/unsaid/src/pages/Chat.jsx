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

    const userId = localStorage.getItem("userId");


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

            setMessages((prev) => [
                ...prev,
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

        <div className="chat-page">

            <div className="chat-container">

                <div className="chat-header">

                    <div>
                        <h2>Conversation</h2>

                        <p>
                            Share your thoughts openly
                        </p>
                    </div>

                    <span className="online-status">
                        ● Active
                    </span>

                </div>


                <div className="messages-container">

                    {loading ? (

                        <p className="chat-placeholder">
                            Loading conversation...
                        </p>

                    ) : messages.length === 0 ? (

                        <div className="chat-placeholder">

                            <h3>
                                Start the conversation
                            </h3>

                            <p>
                                Share what happened from your
                                perspective.
                            </p>

                        </div>

                    ) : (

                        messages.map((message) => {

                            const isMine =
                                message.sender?._id === userId;

                            return (

                                <div
                                    key={message._id}
                                    className={
                                        isMine
                                            ? "message-row mine"
                                            : "message-row other"
                                    }
                                >

                                    <div className="message-bubble">

                                        {!isMine && (
                                            <span className="sender-name">
                                                {message.sender?.name}
                                            </span>
                                        )}

                                        <p>
                                            {message.text}
                                        </p>

                                        <span className="message-time">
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

                                </div>

                            );

                        })

                    )}

                </div>


                <form
                    className="message-form"
                    onSubmit={handleSend}
                >

                    <input
                        type="text"
                        placeholder="Write a message..."
                        value={text}
                        onChange={(e) =>
                            setText(e.target.value)
                        }
                    />

                    <button
                        type="submit"
                        disabled={sending || !text.trim()}
                    >
                        {sending ? "..." : "Send"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Chat;
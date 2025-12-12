import React, { useState } from 'react';
import axios from 'axios';

export default function ContactCard() {
    const [message, setMessage] = useState("Hello i need a web solution");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    // FastAPI backend URL
    const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

    const handleSubmit = async () => {
        if (!message.trim()) {
            setError("Please enter a message");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess(false);

        try {
            const response = await axios.post(`${API_URL}/send-whatsapp`, {
                message: message,
                sender_name: name || "Anonymous",
                sender_email: email || "not-provided@example.com"
            });

            if (response.data.success) {
                setSuccess(true);
                // Clear form on success
                setMessage("");
                setName("");
                setEmail("");

                // Optional: Show success message for 5 seconds
                setTimeout(() => setSuccess(false), 5000);
            }
        } catch (err) {
            setError(err.response?.data?.detail || "Failed to send message. Please try again.");
            console.error("Error sending message:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <div className="Card max-w-md mx-auto">
            <div className="CardHeader bg-teal-900 text-white p-6 rounded-t-lg">
                <div className="CardTitle text-2xl font-bold">Contact me directly on WhatsApp</div>
                <div className="CardDescription text-teal-100 mt-2">
                    Message will be sent to my WhatsApp instantly. No redirects!
                </div>
            </div>

            <div className="CardContent bg-white p-6 rounded-b-lg">
                {success && (
                    <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
                        ✅ Message sent to WhatsApp successfully!
                    </div>
                )}

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
                        ❌ {error}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your Name (Optional)
                        </label>
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your Email (Optional)
                        </label>
                        <input
                            type="email"
                            className="w-full p-3 border border-gray-300 rounded"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your Message *
                        </label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded h-32"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Describe your project or inquiry..."
                        />
                    </div>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading || !message.trim()}
                        className={`w-full py-3 px-4 rounded font-medium transition ${
                            loading || !message.trim()
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-green-600 hover:bg-green-700 text-white'
                        }`}
                    >
                        {loading ? (
                            <>
                                <span className="inline-block animate-spin mr-2">⏳</span>
                                Sending to WhatsApp...
                            </>
                        ) : (
                            '📱 Send to WhatsApp'
                        )}
                    </button>

                    <div className="text-xs text-gray-500 text-center mt-2">
                        Message will be sent directly to my WhatsApp. You don't need to do anything else!
                    </div>
                </div>
            </div>
        </div>
    );
}
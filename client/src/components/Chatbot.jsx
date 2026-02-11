import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { role: 'bot', content: 'Hello! I am your GigaTech assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5000/api/chat', { message: input });
            setMessages(prev => [...prev, { role: 'bot', content: response.data.reply }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I am having trouble connecting. Please check if the server is running.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card chat-window">
            <div className="messages" ref={scrollRef}>
                <AnimatePresence>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`message ${msg.role}`}
                        >
                            <div className="flex items-center gap-2 mb-1">
                                {msg.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                                <span className="text-xs font-semibold uppercase tracking-wider opacity-50">
                                    {msg.role === 'bot' ? 'Assistant' : 'You'}
                                </span>
                            </div>
                            {msg.content}
                        </motion.div>
                    ))}
                </AnimatePresence>
                {loading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="message bot">
                        <Loader2 className="animate-spin" size={20} />
                    </motion.div>
                )}
            </div>

            <div className="chat-input-area">
                <input
                    className="chat-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type your message here..."
                />
                <button className="send-btn" onClick={handleSend} disabled={loading}>
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default Chatbot;

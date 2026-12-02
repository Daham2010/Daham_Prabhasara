import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenerativeAI } from "@google/generative-ai";
import '../styles/AIAssistant.css';

const QUICK_PROMPTS = [
    "Who is Daham Prabhasara?",
    "Tell me about DahaXUI",
    "What is his tech stack?",
    "How can I contact him?"
];

const getLocalFallbackReply = (query) => {
    const q = query.toLowerCase();
    if (q.includes('dahax') || q.includes('founder') || q.includes('company')) {
        return "Daham Prabhasara is the Founder of DahaXUI — a next-generation UI architecture and digital product lab focused on kinetic glassmorphism, 3D WebGL experiences, and AI-native web interfaces.";
    }
    if (q.includes('tech') || q.includes('skill') || q.includes('stack')) {
        return "Daham specializes in React, Next.js, TypeScript, Vite, Three.js / WebGL, Framer Motion, UI/UX Design, and AI integrations (such as Gemini API).";
    }
    if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire')) {
        return "You can reach Daham at daham2010prabhasara@gmail.com, via GitHub (@Daham2010), or using the Contact form at the bottom of this page!";
    }
    if (q.includes('who') || q.includes('daham') || q.includes('about') || q.includes('school') || q.includes('education')) {
        return "Daham Prabhasara is the Founder of DahaXUI, a Full Stack Developer, and Digital Designer from Sri Lanka (studying at R/Karawita Central College). His motto is: 'Learn deeply. Build boldly. Design intentionally.'";
    }
    return "I'm Daham Prabhasara's portfolio assistant! Daham is the Founder of DahaXUI, a Full Stack Developer & Digital Designer from Sri Lanka. Ask me about DahaXUI, his skills, projects, or how to contact him!";
};

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm Daham Prabhasara's AI assistant. Ask me about Daham, DahaXUI, or his projects!", sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    const model = genAI ? genAI.getGenerativeModel({ model: "gemini-2.0-flash" }) : null;

    const systemContext = `
        You are a helpful AI assistant for Daham Prabhasara's official portfolio website.
        Key facts about Daham:
        - Name: Daham Prabhasara
        - Title: Founder of DahaXUI | Full Stack Developer & Digital Product Designer
        - Organization: DahaXUI — a next-generation UI architecture, kinetic glassmorphism, 3D WebGL, and AI-native product lab founded by Daham Prabhasara.
        - Location: Sri Lanka
        - Education: Secondary education at R/Karawita Central College (Sri Lanka), with a strong foundation in Mathematics, Science, ICT, Commerce, English, Sinhala, History, Buddhism, and Music.
        - What He Does:
          1. DahaXUI & UI/UX Architecture: Crafting next-gen dark-mode design systems, motion, and interactive 3D web interfaces.
          2. Web Development: Next.js, React, JavaScript, TypeScript, Vite, Three.js, Node.js.
          3. AI & Intelligent Applications: Building AI-powered applications and automation with LLMs and Gemini API.
          4. Software & Product Development: Designing and developing technology concepts in security, productivity, and digital products.
        - Approach: "Learn deeply. Build boldly. Design intentionally."
        - Contact: daham2010prabhasara@gmail.com | GitHub: https://github.com/Daham2010
        Keep answers concise, friendly, and accurate.
    `;

    const messagesEndRef = useRef(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(scrollToBottom, [messages]);

    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener('open-ai-assistant', handleOpen);
        return () => window.removeEventListener('open-ai-assistant', handleOpen);
    }, []);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendPrompt = async (textToSend) => {
        const trimmed = textToSend.trim();
        if (!trimmed || isTyping) return;

        const userMessage = {
            id: Date.now(),
            text: trimmed,
            sender: 'user'
        };
        setMessages(prev => [...prev, userMessage]);
        setInputText("");
        setIsTyping(true);

        try {
            if (!model) {
                throw new Error("No API key configured");
            }

            const chat = model.startChat({
                history: [
                    {
                        role: "user",
                        parts: [{ text: systemContext + "\n\nHello!" }],
                    },
                    {
                        role: "model",
                        parts: [{ text: "Understood. I am Daham Prabhasara's AI assistant. How can I help you learn about Daham and DahaXUI?" }],
                    },
                    ...messages.slice(1).map(m => ({
                        role: m.sender === 'bot' ? 'model' : 'user',
                        parts: [{ text: m.text }]
                    }))
                ],
            });

            const result = await chat.sendMessage(trimmed);
            const botResponse = result.response.text();

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: botResponse,
                sender: 'bot'
            }]);
        } catch (error) {
            console.warn("Using local AI fallback:", error?.message);
            const fallbackReply = getLocalFallbackReply(trimmed);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: fallbackReply,
                sender: 'bot'
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        sendPrompt(inputText);
    };

    return (
        <div className="ai-assistant-container">
            <motion.button
                className="ai-widget-button"
                onClick={toggleChat}
                aria-label="Open AI Assistant"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={!isOpen ? {
                    boxShadow: ["0 4px 15px rgba(99, 102, 241, 0.4)", "0 4px 25px rgba(99, 102, 241, 0.8)", "0 4px 15px rgba(99, 102, 241, 0.4)"]
                } : {}}
                transition={{
                    boxShadow: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
            >
                <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>
                    {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
                </motion.div>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="ai-chat-window"
                        initial={{ opacity: 0, scale: 0.8, y: 20, originX: 1, originY: 1 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    >
                        <div className="chat-header">
                            <div className="chat-title">
                                <div className="bot-avatar">
                                    <Bot size={18} color="white" />
                                </div>
                                <div>
                                    <h3>DahaXUI AI</h3>
                                    <span className="chat-subtitle">Daham Prabhasara Assistant</span>
                                </div>
                            </div>
                            <button className="close-chat" onClick={toggleChat} aria-label="Close chat">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="chat-messages">
                            <AnimatePresence mode="popLayout">
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        layout
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.25 }}
                                        className={`message ${msg.sender}`}
                                    >
                                        {msg.text}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="message bot typing-indicator"
                                >
                                    <span>Thinking...</span>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="chat-quick-prompts">
                            {QUICK_PROMPTS.map((prompt) => (
                                <button
                                    key={prompt}
                                    type="button"
                                    className="quick-prompt-chip"
                                    onClick={() => sendPrompt(prompt)}
                                    disabled={isTyping}
                                >
                                    <Sparkles size={11} /> {prompt}
                                </button>
                            ))}
                        </div>

                        <form className="chat-input-area" onSubmit={handleSendMessage}>
                            <input
                                type="text"
                                className="chat-input"
                                placeholder="Ask about Daham or DahaXUI..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <motion.button
                                type="submit"
                                className="send-button"
                                disabled={!inputText.trim() || isTyping}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label="Send message"
                            >
                                <Send size={18} />
                            </motion.button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AIAssistant;

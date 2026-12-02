import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Cpu, Zap, ArrowUpRight, Terminal, ShieldCheck } from 'lucide-react';
import '../styles/DahaXUISpotlight.css';

const DahaXUISpotlight = () => {
    const [activeTab, setActiveTab] = useState('glass');
    const [pulseActive, setPulseActive] = useState(true);

    const pillars = [
        {
            icon: <Layers size={22} />,
            title: 'Kinetic Glassmorphism',
            desc: 'Depth-layered surfaces with adaptive blur, specular borders, and GPU-accelerated motion.'
        },
        {
            icon: <Cpu size={22} />,
            title: 'AI-Native Primitives',
            desc: 'Interfaces designed for conversational agents, command palettes, and real-time streaming.'
        },
        {
            icon: <Zap size={22} />,
            title: 'Zero-Latency UX',
            desc: '60fps micro-interactions built with React, Framer Motion, and Three.js WebGL.'
        },
        {
            icon: <ShieldCheck size={22} />,
            title: 'Accessible & Semantic',
            desc: 'Clean, structured HTML5 and schema-ready architecture built for both humans and search engines.'
        }
    ];

    return (
        <section id="dahaxui" className="section dahaxui-section">
            <div className="container">
                <motion.div
                    className="dahaxui-banner"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="dahaxui-badge">
                        <Sparkles size={14} />
                        <span>FOUNDER SPOTLIGHT • DAHAXUI</span>
                    </div>

                    <div className="dahaxui-grid">
                        {/* Left Column: Founder Story & Pillars */}
                        <div className="dahaxui-info">
                            <h2 className="heading-md dahaxui-heading">
                                Founder of <span className="dahaxui-gradient">DahaXUI</span>
                            </h2>
                            <p className="dahaxui-lead">
                                Founded by <strong>Daham Prabhasara</strong>, <strong>DahaXUI</strong> is a next-generation UI architecture and digital product lab focused on crafting futuristic, high-performance web interfaces, 3D interactive experiences, and AI-powered applications.
                            </p>

                            <div className="dahaxui-pillars">
                                {pillars.map((pillar, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="dahaxui-pillar-card"
                                        whileHover={{ y: -4, borderColor: 'rgba(99, 102, 241, 0.5)' }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="dahaxui-pillar-icon">{pillar.icon}</div>
                                        <div>
                                            <h3 className="dahaxui-pillar-title">{pillar.title}</h3>
                                            <p className="dahaxui-pillar-desc">{pillar.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="dahaxui-actions">
                                <a href="#projects" className="btn btn-primary">
                                    Explore Builds <ArrowUpRight size={18} />
                                </a>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                                >
                                    <Terminal size={17} /> Open ⌘K Palette
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Interactive DahaXUI Live Lab */}
                        <div className="dahaxui-lab">
                            <div className="lab-header">
                                <div className="lab-dots">
                                    <span />
                                    <span />
                                    <span />
                                </div>
                                <span className="lab-title">DahaXUI • Interactive Lab</span>
                                <span className="lab-version">v2.0</span>
                            </div>

                            <div className="lab-tabs">
                                <button
                                    className={`lab-tab ${activeTab === 'glass' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('glass')}
                                >
                                    Holo Card
                                </button>
                                <button
                                    className={`lab-tab ${activeTab === 'neural' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('neural')}
                                >
                                    Neural Status
                                </button>
                                <button
                                    className={`lab-tab ${activeTab === 'identity' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('identity')}
                                >
                                    Entity Graph
                                </button>
                            </div>

                            <div className="lab-stage">
                                {activeTab === 'glass' && (
                                    <motion.div
                                        key="glass"
                                        className="lab-holo-card"
                                        initial={{ opacity: 0, scale: 0.94 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.25 }}
                                        whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
                                    >
                                        <div className="holo-card-top">
                                            <span className="holo-chip">DahaXUI Core</span>
                                            <span className="holo-status">LIVE</span>
                                        </div>
                                        <h4>Next-Gen Design System</h4>
                                        <p>Built by Daham Prabhasara for fluid dark-mode interfaces, 3D canvases, and AI workflows.</p>
                                        <div className="holo-metrics">
                                            <div>
                                                <strong>60 FPS</strong>
                                                <span>Motion</span>
                                            </div>
                                            <div>
                                                <strong>WebGL</strong>
                                                <span>3D Ready</span>
                                            </div>
                                            <div>
                                                <strong>AI</strong>
                                                <span>Integrated</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'neural' && (
                                    <motion.div
                                        key="neural"
                                        className="lab-neural-box"
                                        initial={{ opacity: 0, scale: 0.94 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <div className="neural-row">
                                            <span className={`neural-dot ${pulseActive ? 'pulsing' : ''}`} />
                                            <span>DahaXUI Engine: <strong>{pulseActive ? 'Active & Optimal' : 'Standby'}</strong></span>
                                        </div>
                                        <p className="neural-sub">
                                            Click below to toggle live telemetry state or launch the AI assistant.
                                        </p>
                                        <div className="neural-btns">
                                            <button
                                                type="button"
                                                className="lab-mini-btn"
                                                onClick={() => setPulseActive(!pulseActive)}
                                            >
                                                {pulseActive ? 'Pause Pulse' : 'Activate Pulse'}
                                            </button>
                                            <button
                                                type="button"
                                                className="lab-mini-btn primary"
                                                onClick={() => window.dispatchEvent(new CustomEvent('open-ai-assistant'))}
                                            >
                                                Launch AI
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'identity' && (
                                    <motion.div
                                        key="identity"
                                        className="lab-entity-box"
                                        initial={{ opacity: 0, scale: 0.94 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <pre className="entity-code">
{`{
  "@type": "Person",
  "name": "Daham Prabhasara",
  "role": "Founder of DahaXUI",
  "location": "Sri Lanka",
  "focus": ["React", "3D Web", "AI"]
}`}
                                        </pre>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DahaXUISpotlight;

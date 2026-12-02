import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Command } from 'lucide-react';
import Magnetic from './Magnetic';
import Hero3D from './Hero3D';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.a
                        href="#dahaxui"
                        className="hero-founder-pill"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                    >
                        <Sparkles size={14} />
                        <span>Founder of DahaXUI</span>
                    </motion.a>
                    <motion.p
                        className="hero-greeting accent-text"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.5 }}
                    >
                        Hello, I'm
                    </motion.p>
                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        Daham Prabhasara<span className="text-gradient">.</span>
                    </motion.h1>
                    <motion.h2
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        Founder of <span className="text-gradient">DahaXUI</span> &amp; Full Stack Developer.
                    </motion.h2>
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        Developer &amp; Digital Product Designer from Sri Lanka crafting next-generation web experiences, interactive 3D interfaces, and AI-powered applications.
                    </motion.p>
                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.5 }}
                    >
                        <Magnetic>
                            <a href="#projects" className="btn btn-primary">
                                View Work <ArrowRight size={20} />
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <a href="#dahaxui" className="btn btn-secondary">
                                Explore DahaXUI <Sparkles size={18} />
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <button
                                type="button"
                                className="btn btn-secondary btn-outline"
                                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                            >
                                <Command size={16} /> Quick Menu
                            </button>
                        </Magnetic>
                    </motion.div>
                </motion.div>
                <div className="hero-visual">
                    <Hero3D />
                </div>
            </div>
        </section>
    );
};

export default Hero;

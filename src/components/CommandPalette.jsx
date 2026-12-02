import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Home, Layers, User, FolderKanban, FileText,
    Mail, Bot, Copy, Check, Github, Sparkles, Printer, X
} from 'lucide-react';
import '../styles/CommandPalette.css';

const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const [copied, setCopied] = useState(false);
    const inputRef = useRef(null);
    const isOpenRef = useRef(isOpen);

    useEffect(() => {
        isOpenRef.current = isOpen;
    }, [isOpen]);

    const actions = useMemo(() => [
        {
            id: 'home',
            label: 'Go to Home',
            category: 'Navigation',
            icon: <Home size={16} />,
            run: () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'dahaxui',
            label: 'Explore DahaXUI (Founder Showcase)',
            category: 'Navigation',
            icon: <Layers size={16} />,
            run: () => document.getElementById('dahaxui')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'about',
            label: 'About Daham Prabhasara',
            category: 'Navigation',
            icon: <User size={16} />,
            run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'projects',
            label: 'View Featured Projects',
            category: 'Navigation',
            icon: <FolderKanban size={16} />,
            run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'resume',
            label: 'View Resume & Skills',
            category: 'Navigation',
            icon: <FileText size={16} />,
            run: () => document.getElementById('resumesec')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'contact',
            label: 'Contact Daham',
            category: 'Navigation',
            icon: <Mail size={16} />,
            run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
            id: 'ai',
            label: 'Ask AI Assistant about Daham & DahaXUI',
            category: 'AI & Actions',
            icon: <Bot size={16} />,
            run: () => window.dispatchEvent(new CustomEvent('open-ai-assistant'))
        },
        {
            id: 'copy-email',
            label: copied ? 'Copied: daham2010prabhasara@gmail.com' : 'Copy Email Address',
            category: 'AI & Actions',
            icon: copied ? <Check size={16} /> : <Copy size={16} />,
            keepOpen: true,
            run: () => {
                navigator.clipboard?.writeText('daham2010prabhasara@gmail.com');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
        },
        {
            id: 'print-resume',
            label: 'Print / Save Resume as PDF',
            category: 'AI & Actions',
            icon: <Printer size={16} />,
            run: () => window.print()
        },
        {
            id: 'github',
            label: 'Open GitHub Profile (@Daham2010)',
            category: 'External',
            icon: <Github size={16} />,
            run: () => window.open('https://github.com/Daham2010', '_blank', 'noopener,noreferrer')
        }
    ], [copied]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return actions;
        return actions.filter(
            (a) => a.label.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
        );
    }, [query, actions]);

    useEffect(() => {
        const openPalette = () => {
            setQuery('');
            setActiveIndex(0);
            setIsOpen(true);
            setTimeout(() => inputRef.current?.focus(), 50);
        };

        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (isOpenRef.current) {
                    setIsOpen(false);
                } else {
                    openPalette();
                }
            } else if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('open-command-palette', openPalette);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('open-command-palette', openPalette);
        };
    }, []);

    const handleInputKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
        } else if (e.key === 'Enter' && filtered[activeIndex]) {
            e.preventDefault();
            const item = filtered[activeIndex];
            item.run();
            if (!item.keepOpen) setIsOpen(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="cmd-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                >
                    <motion.div
                        className="cmd-modal"
                        initial={{ opacity: 0, scale: 0.96, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -12 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-label="Command Palette"
                    >
                        <div className="cmd-header">
                            <Search size={18} className="cmd-search-icon" />
                            <input
                                ref={inputRef}
                                type="text"
                                className="cmd-input"
                                placeholder="Type a command or search sections..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActiveIndex(0);
                                }}
                                onKeyDown={handleInputKeyDown}
                            />
                            <button
                                className="cmd-close-btn"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close command palette"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="cmd-list">
                            {filtered.length === 0 ? (
                                <div className="cmd-empty">No matching commands found.</div>
                            ) : (
                                filtered.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        className={`cmd-item ${idx === activeIndex ? 'active' : ''}`}
                                        onMouseEnter={() => setActiveIndex(idx)}
                                        onClick={() => {
                                            item.run();
                                            if (!item.keepOpen) setIsOpen(false);
                                        }}
                                    >
                                        <span className="cmd-item-left">
                                            <span className="cmd-item-icon">{item.icon}</span>
                                            <span className="cmd-item-label">{item.label}</span>
                                        </span>
                                        <span className="cmd-item-cat">{item.category}</span>
                                    </button>
                                ))
                            )}
                        </div>

                        <div className="cmd-footer">
                            <span className="cmd-brand">
                                <Sparkles size={13} /> DahaXUI Command
                            </span>
                            <div className="cmd-hints">
                                <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
                                <span><kbd>↵</kbd> Select</span>
                                <span><kbd>Esc</kbd> Close</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;

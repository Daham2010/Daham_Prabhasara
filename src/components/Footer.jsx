import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Facebook, Video } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    Daham Prabhasara<span className="accent-text">.</span>
                </div>

                <div className="footer-socials">
                    <a href="https://github.com/Daham2010" target="_blank" rel="noopener noreferrer" aria-label="Github"><Github size={20} /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                    <a href="https://www.instagram.com/dahamprabhasara?utm_source=qr&igsh=dWVqazJtdnU3MzVv" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                    <a href="https://www.tiktok.com/@dahamprabhasara2010?_r=1&_t=ZS-93wb8dnwe6X" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><Video size={20} /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={20} /></a>
                </div>

                <p className="footer-copyright">
                    &copy; {new Date().getFullYear()} Daham Prabhasara — Founder of DahaXUI. All rights reserved. Powered by DahaXUI
                </p>
            </div>
        </footer>
    );
};

export default Footer;

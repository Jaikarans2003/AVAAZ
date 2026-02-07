import React from 'react';
import { motion } from 'framer-motion';

const FooterCTA = ({ onJoinClick }) => {
    return (
        <footer className="footer-section">
            <div style={{ position: 'relative', zIndex: 2 }}>
                <motion.h2
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="footer-title"
                >
                    If you make music,<br />
                    <span style={{ color: 'var(--color-yellow)' }}>Avaaz is for you.</span>
                </motion.h2>

                <p style={{ fontSize: '1.5rem', marginBottom: '4rem', opacity: 0.7 }}>
                    The movement starts here. No middlemen, no bullshit. Just music.
                </p>

                <div className="footer-cta-buttons">
                    <motion.button
                        onClick={onJoinClick}
                        className="sticker"
                        whileHover={{ scale: 1.1, rotate: -3 }}
                        style={{ fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}
                    >
                        JOIN THE MOVEMENT
                    </motion.button>
                    <motion.button
                        onClick={onJoinClick}
                        className="sticker sticker-teal"
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        style={{ fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}
                    >
                        GET YOUR FIRST GIG
                    </motion.button>
                </div>

                <div style={{ marginTop: '6rem', opacity: 0.5, fontSize: '1rem' }}>
                    © 2026 AWAAZ. MADE FOR ARTISTS, BY ARTISTS. <br />
                    BANGALORE
                </div>
            </div>

            {/* Background large text */}
            <div className="footer-bg-text">
                MUSIC IS FREEDOM
            </div>
        </footer>
    );
};

export default FooterCTA;

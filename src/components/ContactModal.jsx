import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(5px)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000,
                    padding: '20px'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, rotate: -5, y: 50 }}
                    animate={{ scale: 1, rotate: 0, y: 0 }}
                    exit={{ scale: 0.8, rotate: 5, y: 50 }}
                    onClick={(e) => e.stopPropagation()}
                    className="sticker-white"
                    style={{
                        width: '100%',
                        maxWidth: '500px',
                        padding: '3rem',
                        border: '8px solid var(--color-black)',
                        boxShadow: '15px 15px 0px var(--color-black)',
                        position: 'relative'
                    }}
                >
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            background: 'none',
                            border: 'none',
                            fontSize: '2rem',
                            cursor: 'pointer',
                            fontWeight: '900'
                        }}
                    >
                        ✕
                    </button>

                    <h2 style={{ fontSize: '3rem', marginBottom: '2rem', lineHeight: '1' }}>
                        JOIN THE <br />
                        <span style={{ color: 'var(--color-red)' }}>MOVEMENT.</span>
                    </h2>

                    <form
                        action="https://formspree.io/f/YOUR_ID_HERE" // I will suggest the user to replace this
                        method="POST"
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: '900', fontSize: '0.8rem' }}>NAME / ALIAS</label>
                            <input
                                name="name"
                                required
                                type="text"
                                placeholder="YOUR NAME"
                                style={{
                                    padding: '1rem',
                                    border: '3px solid black',
                                    fontSize: '1.2rem',
                                    outline: 'none',
                                    backgroundColor: '#f0f0f0'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: '900', fontSize: '0.8rem' }}>EMAIL / CONTACT</label>
                            <input
                                name="email"
                                required
                                type="email"
                                placeholder="EMAIL@EXAMPLE.COM"
                                style={{
                                    padding: '1rem',
                                    border: '3px solid black',
                                    fontSize: '1.2rem',
                                    outline: 'none',
                                    backgroundColor: '#f0f0f0'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: '900', fontSize: '0.8rem' }}>TELL US SOMETHING</label>
                            <textarea
                                name="message"
                                placeholder="WHAT'S YOUR SOUND?"
                                rows="4"
                                style={{
                                    padding: '1rem',
                                    border: '3px solid black',
                                    fontSize: '1.2rem',
                                    outline: 'none',
                                    backgroundColor: '#f0f0f0',
                                    resize: 'none'
                                }}
                            ></textarea>
                        </div>

                        <motion.button
                            type="submit"
                            className="sticker sticker-black"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                marginTop: '1rem',
                                fontSize: '1.5rem',
                                cursor: 'pointer',
                                width: '100%'
                            }}
                        >
                            SEND IT 🚀
                        </motion.button>
                    </form>

                    <p style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.6 }}>
                        * WE DON'T SPAM. WE JUST MAKE NOISE.
                    </p>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ContactModal;

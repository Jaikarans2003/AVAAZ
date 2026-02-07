import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const notes = ['♫', '♪', '♩', '♬', '♭', '♮'];

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--color-black)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                overflow: 'hidden'
            }}
        >
            <div style={{ position: 'relative', width: '300px', height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {/* Vinyl Record */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    style={{
                        width: '240px',
                        height: '240px',
                        borderRadius: '50%',
                        background: `
                            radial-gradient(circle, #222 15%, transparent 16%),
                            repeating-radial-gradient(circle, #111 0px, #111 2px, #222 3px, #111 4px)
                        `,
                        border: '2px solid #333',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 0 50px rgba(0,0,0,1)',
                        position: 'relative'
                    }}
                >
                    {/* Grooves Shine Effect */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: '50%',
                        background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.05) 10%, transparent 20%, rgba(255,255,255,0.05) 50%, transparent 60%)',
                        pointerEvents: 'none'
                    }} />

                    {/* Center Label */}
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-pink)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        border: '4px solid black',
                        zIndex: 2,
                        boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)'
                    }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 900, color: 'white' }}>AWAAZ</span>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'black', marginTop: '5px' }} />
                    </div>
                </motion.div>

                {/* Realistic Tonearm Base */}
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#333',
                    border: '2px solid black',
                    zIndex: 5
                }} />

                {/* Tonearm Arm */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: '40px',
                        right: '40px',
                        width: '140px',
                        height: '6px',
                        backgroundColor: '#999',
                        transformOrigin: 'right center',
                        rotate: -25,
                        borderRadius: '3px',
                        border: '1px solid black',
                        zIndex: 4
                    }}
                    animate={{ rotate: [-25, -23, -25] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Needle Head */}
                    <div style={{
                        position: 'absolute',
                        left: '-15px',
                        top: '-5px',
                        width: '25px',
                        height: '16px',
                        backgroundColor: '#444',
                        border: '1px solid black',
                        borderRadius: '2px'
                    }} />
                </motion.div>

                {/* Floating Music Notes */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, x: -20, y: 0 }}
                        animate={{
                            opacity: [0, 1, 0],
                            x: [0, (Math.random() - 0.5) * 300],
                            y: [0, -200 - Math.random() * 200],
                            rotate: [0, Math.random() * 360]
                        }}
                        transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            ease: "easeOut"
                        }}
                        style={{
                            position: 'absolute',
                            left: '100px',
                            top: '100px',
                            fontSize: '2.5rem',
                            color: i % 3 === 0 ? 'var(--color-pink)' : i % 3 === 1 ? 'var(--color-teal)' : 'var(--color-yellow)',
                            fontWeight: 900,
                            pointerEvents: 'none',
                            zIndex: 10
                        }}
                    >
                        {notes[i % notes.length]}
                    </motion.span>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    color: 'white',
                    fontFamily: 'var(--font-primary)',
                    fontSize: '1.2rem',
                    letterSpacing: '8px',
                    textAlign: 'center'
                }}
            >
                DROPPING THE NEEDLE<br />
                <span style={{ fontSize: '0.8rem', letterSpacing: '2px', opacity: 0.5 }}>PLEASE STAND BY</span>
            </motion.div>
        </motion.div>
    );
};

export default Preloader;

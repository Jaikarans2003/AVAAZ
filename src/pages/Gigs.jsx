import React from 'react';
import { motion } from 'framer-motion';

const Gigs = () => {
    const gigs = [
        { artist: 'DHRUV VISVANATH', venue: 'PIANO MAN', date: 'OCT 15', price: '₹999', genre: 'ACOUSTIC' },
        { artist: 'SKRAT', venue: 'ANTI-SOCIAL', date: 'OCT 20', price: '₹799', genre: 'ROCK' },
        { artist: 'LIFFAFA', venue: 'FANDOM', date: 'NOV 02', price: '₹1200', genre: 'ELECTRONO' },
        { artist: 'THE LOCAL TRAIN', venue: 'DIABLO', date: 'NOV 10', price: '₹1500', genre: 'HINDI ROCK' },
    ];

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '100px', backgroundColor: 'var(--color-pink)', minHeight: '100vh' }}>
            <div className="container">
                <motion.h1
                    initial={{ rotate: -2, scale: 0.9 }}
                    animate={{ rotate: 0, scale: 1 }}
                    style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', marginBottom: '4rem', color: 'white' }}
                >
                    THE <span style={{ backgroundColor: 'white', color: 'var(--color-pink)', padding: '0 1rem' }}>RITUALS.</span>
                </motion.h1>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    {gigs.map((gig, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            style={{
                                backgroundColor: 'white',
                                border: '4px dashed var(--color-black)',
                                padding: '2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                position: 'relative'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                left: '-10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '20px',
                                height: '40px',
                                backgroundColor: 'var(--color-pink)',
                                borderRadius: '0 20px 20px 0',
                                border: '2px solid black'
                            }}></div>

                            <div style={{ flex: 2 }}>
                                <span style={{ fontSize: '0.9rem', fontWeight: 900, opacity: 0.5 }}>{gig.date}</span>
                                <h3 style={{ fontSize: '2.5rem', fontWeight: 900 }}>{gig.artist}</h3>
                            </div>

                            <div style={{ flex: 1, textAlign: 'center' }}>
                                <p style={{ fontWeight: 900 }}>@ {gig.venue}</p>
                                <div className="sticker sticker-teal" style={{ fontSize: '0.8rem' }}>{gig.genre}</div>
                            </div>

                            <div style={{ flex: 1, textAlign: 'right' }}>
                                <button className="sticker sticker-black" style={{ fontSize: '1.5rem', cursor: 'pointer' }}>
                                    {gig.price}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gigs;

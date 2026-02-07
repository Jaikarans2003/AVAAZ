import React from 'react';
import { motion } from 'framer-motion';

const Venues = () => {
    const venues = [
        { name: 'THE PIANO MAN', city: 'DELHI', capacity: '200', vibe: 'JAZZ/SOUL' },
        { name: 'ANTI-SOCIAL', city: 'MUMBAI', capacity: '500', vibe: 'UNDERGROUND' },
        { name: 'FANDOM', city: 'BANGALORE', capacity: '400', vibe: 'LIVE ARENA' },
        { name: 'DIABLO', city: 'DELHI', capacity: '300', vibe: 'OUTDOOR' },
        { name: 'TOPCAT CCU', city: 'KOLKATA', capacity: '150', vibe: 'INTIMATE' },
    ];

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '100px', backgroundColor: 'var(--color-teal)', minHeight: '100vh' }}>
            <div className="container">
                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', marginBottom: '4rem', color: 'white' }}
                >
                    THE <span style={{ backgroundColor: 'white', color: 'var(--color-teal)', padding: '0 1rem' }}>TEMPLES.</span>
                </motion.h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {venues.map((venue, i) => (
                        <motion.div
                            key={venue.name}
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ x: 20 }}
                            style={{
                                backgroundColor: 'white',
                                border: '6px solid black',
                                boxShadow: '15px 15px 0px black',
                                padding: '3rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                cursor: 'pointer'
                            }}
                        >
                            <div>
                                <h3 style={{ fontSize: '3rem', fontWeight: 900 }}>{venue.name}</h3>
                                <p style={{ fontSize: '1.2rem', opacity: 0.7 }}>{venue.city} • {venue.vibe}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span className="sticker sticker-black" style={{ fontSize: '1.2rem' }}>{venue.capacity} CAP</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Venues;

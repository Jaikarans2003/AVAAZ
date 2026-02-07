import React from 'react';
import { motion } from 'framer-motion';

const Artists = () => {
    const artists = [
        { name: 'DHRUV VISVANATH', genre: 'PERCUSSIVE GUITAR', city: 'DELHI', color: 'var(--color-pink)' },
        { name: 'PETER CAT RECORD CO.', genre: 'GYPSY JAZZ', city: 'DELHI', color: 'var(--color-teal)' },
        { name: 'PRATEEK KUHAD', genre: 'INDIE FOLK', city: 'JAIPUR', color: 'var(--color-yellow)' },
        { name: 'THE LOCAL TRAIN', genre: 'HINDI ROCK', city: 'CHANDIGARH', color: 'var(--color-red)' },
        { name: 'LIFFAFA', genre: 'ELECTRONO-SOUL', city: 'DELHI', color: 'var(--color-black)' },
        { name: 'SKRAT', genre: 'GARAGE ROCK', city: 'CHENNAI', color: 'var(--color-pink)' },
    ];

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '100px', backgroundColor: 'var(--color-yellow)', minHeight: '100vh' }}>
            <div className="container">
                <motion.h1
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', marginBottom: '4rem' }}
                >
                    THE <span style={{ backgroundColor: 'var(--color-black)', color: 'white', padding: '0 1rem' }}>ALCHEMISTS.</span>
                </motion.h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {artists.map((artist, i) => (
                        <motion.div
                            key={artist.name}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? 1 : -1 }}
                            style={{
                                backgroundColor: 'white',
                                border: '4px solid black',
                                boxShadow: '10px 10px 0px black',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ backgroundColor: artist.color, height: '250px', border: '4px solid black', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                <span style={{ fontSize: '10rem', opacity: 0.1, color: 'white' }}>♫</span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 900 }}>{artist.name}</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <span className="sticker sticker-black" style={{ fontSize: '0.7rem' }}>{artist.genre}</span>
                                <span className="sticker sticker-teal" style={{ fontSize: '0.7rem' }}>{artist.city}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Artists;

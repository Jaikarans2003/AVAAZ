import React from 'react';
import { motion } from 'framer-motion';

const SplitExperience = ({ onJoinClick }) => {
    return (
        <section className="split" style={{ padding: 0, minHeight: 'auto', display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
            {/* For Artists */}
            <motion.div
                style={{
                    flex: 1,
                    minWidth: '300px',
                    backgroundColor: 'var(--color-yellow)',
                    padding: '6rem 4rem',
                    borderRight: '4px solid var(--color-black)',
                    position: 'relative',
                    overflow: 'hidden'
                }}
                whileHover="hover"
            >
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h2 className="split-title" style={{ color: 'var(--color-black)' }}>FOR<br />ARTISTS</h2>
                    <ul style={{ listStyle: 'none', marginTop: '2rem', fontSize: '1.5rem', fontWeight: 700 }}>
                        <li>→ More Gigs</li>
                        <li>→ Fair Pay</li>
                        <li>→ Zero Corporate BS</li>
                        <li>→ Real Stages</li>
                    </ul>
                    <motion.button
                        onClick={onJoinClick}
                        className="sticker sticker-black"
                        style={{ marginTop: '3rem', cursor: 'pointer', border: 'none' }}
                        variants={{ hover: { scale: 1.1, rotate: -2 } }}
                    >
                        GET GIGS
                    </motion.button>
                </div>
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '-20px',
                        right: '-20px',
                        fontSize: '12rem',
                        opacity: 0.1,
                        fontWeight: 900,
                        color: 'var(--color-black)',
                        pointerEvents: 'none'
                    }}
                    variants={{ hover: { rotate: 5, scale: 1.1 } }}
                >
                    ♫
                </motion.div>
            </motion.div>

            {/* For Venues */}
            <motion.div
                style={{
                    flex: 1,
                    minWidth: '300px',
                    backgroundColor: 'var(--color-teal)',
                    padding: '6rem 4rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
                whileHover="hover"
            >
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h2 className="split-title" style={{ color: 'white' }}>FOR<br />VENUES</h2>
                    <ul style={{ listStyle: 'none', marginTop: '2rem', fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>
                        <li>→ Verified Talent</li>
                        <li>→ Genre Curation</li>
                        <li>→ Easy Booking</li>
                        <li>→ Pack the House</li>
                    </ul>
                    <motion.button
                        onClick={onJoinClick}
                        className="sticker sticker-white"
                        style={{ marginTop: '3rem', backgroundColor: 'white', color: 'var(--color-teal)', cursor: 'pointer', border: 'none' }}
                        variants={{ hover: { scale: 1.1, rotate: 2 } }}
                    >
                        BOOK TALENT
                    </motion.button>
                </div>
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '-20px',
                        right: '-20px',
                        fontSize: '12rem',
                        opacity: 0.1,
                        fontWeight: 900,
                        color: 'white',
                        pointerEvents: 'none'
                    }}
                    variants={{ hover: { rotate: -5, scale: 1.1 } }}
                >
                    ★
                </motion.div>
            </motion.div>
        </section>
    );
};

export default SplitExperience;

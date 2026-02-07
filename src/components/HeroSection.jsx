import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection = ({ onJoinClick }) => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const rotate = useTransform(scrollY, [0, 500], [0, 15]);

    const items = [
        { type: 'sticker', text: 'LIVE GIGS', color: 'var(--color-pink)', top: '15%', left: '5%', rot: -15, scale: 0.8 },
        { type: 'sticker', text: 'INDIE SOUL', color: 'var(--color-teal)', bottom: '15%', right: '10%', rot: 15 },
        { type: 'img', src: '/assets/collage-elements.png', top: '45%', left: '2%', size: '180px', rot: -5 },
        { type: 'img', src: '/assets/collage-elements.png', top: '8%', right: '2%', size: '200px', rot: 12 },
    ];

    return (
        <section className="hero" style={{ overflow: 'hidden', minHeight: '135vh' }}>
            {/* Parallax elements */}
            {/* Parallax elements */}
            {items.map((item, i) => (
                <motion.div
                    key={i}
                    className={`parallax-item ${i === 0 ? 'mobile-sticker-1' : i === 1 ? 'mobile-sticker-2' : ''}`}
                    style={{
                        position: 'absolute',
                        top: item.top,
                        left: item.left,
                        right: item.right,
                        bottom: item.bottom,
                        zIndex: 15,
                        y: i % 2 === 0 ? y1 : y2,
                        rotate: item.rot,
                        scale: item.scale || 1
                    }}
                >
                    {item.type === 'sticker' ? (
                        <div className="sticker" style={{ backgroundColor: item.color, color: 'white', whiteSpace: 'nowrap' }}>
                            {item.text}
                        </div>
                    ) : (
                        <div style={{
                            width: item.size,
                            height: item.size,
                            backgroundImage: `url(${item.src})`,
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat'
                        }} />
                    )}
                </motion.div>
            ))}

            <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
                <motion.div
                    style={{ rotate }}
                >
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="hero-title-1"
                    >
                        ARTISTS<br />
                        <span style={{
                            WebkitTextStroke: '3px var(--color-black)',
                            color: 'transparent',
                            marginLeft: '2rem'
                        }}>PERFORM.</span>
                    </motion.h1>

                    <motion.h1
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="hero-title-2"
                    >
                        WE GET<br />
                        <span style={{ backgroundColor: 'var(--color-red)', color: 'white', padding: '0 1rem' }}>YOU GIGS.</span>
                    </motion.h1>
                </motion.div>

                <div className="hero-text-container">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="hero-manifesto"
                    >
                        THIS IS NOT A SERVICE. <br />
                        IT'S A MOVEMENT FOR SOUND.
                    </motion.p>

                    <div className="hero-cta-container">
                        <motion.button
                            onClick={onJoinClick}
                            className="sticker sticker-black"
                            whileHover={{ scale: 1.1, rotate: -3 }}
                            style={{ cursor: 'pointer', border: 'none' }}
                        >
                            JOIN THE CULT
                        </motion.button>
                        <motion.div
                            style={{ fontSize: '3rem', color: 'var(--color-black)' }}
                            className="hindi jitter"
                        >
                            आवाज़
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Bottom floating tape */}
            <motion.div
                className="tape-container"
            >
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="tape-text"
                >
                    &nbsp; INDIE MUSIC FOREVER • NO CORPORATE BS • BOOK NOW • ARTISTS FIRST • INDIE MUSIC FOREVER • NO CORPORATE BS • BOOK NOW • ARTISTS FIRST •
                </motion.div>
            </motion.div>
        </section>
    );
};

export default HeroSection;

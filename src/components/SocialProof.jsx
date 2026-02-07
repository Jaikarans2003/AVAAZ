import React from 'react';
import { motion } from 'framer-motion';

const SocialProof = () => {
    return (
        <section className="social-proof" style={{ backgroundColor: 'var(--color-paper)', padding: '8rem 2rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <h2 className="social-title">
                    THE <span className="hindi">AWAAZ</span> WALL OF FAME
                </h2>

                <div style={{
                    position: 'relative',
                    height: '600px',
                    backgroundColor: '#ddd',
                    backgroundImage: 'url(/assets/posters-collage.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '10px solid var(--color-black)',
                    boxShadow: '15px 15px 0px var(--color-black)',
                    transform: 'rotate(-1deg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {/* Transparent Overlay with text items */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0,0,0,0.2)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        padding: '2rem'
                    }}>
                        {[
                            "ANTARIKSH", "THE LOCAL TRAIN", "PARVAAZ", "PETER CAT RECORD CO",
                            "DHRUV VISVANATH", "BLOODYWOOD", "SEEDHE MAUT", "PRABH DEEP"
                        ].map((artist, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: 'white',
                                    color: 'black',
                                    fontFamily: 'var(--font-primary)',
                                    fontSize: '1.2rem',
                                    margin: '1rem',
                                    border: '2px solid black',
                                    transform: `rotate(${Math.random() * 20 - 10}deg)`,
                                    boxShadow: '3px 3px 0px black'
                                }}
                            >
                                {artist}
                            </motion.div>
                        ))}
                    </div>
                </div>

                <p style={{ marginTop: '4rem', fontSize: '1.5rem', fontWeight: 600 }}>
                    Join 500+ artists taking back control of their live journey.
                </p>
            </div>
        </section>
    );
};

export default SocialProof;

import React from 'react';
import { motion } from 'framer-motion';
import { Mic2, Calendar, Handshake, Speaker } from 'lucide-react';

const StorySection = () => {
    const steps = [
        {
            icon: <Mic2 size={48} />,
            title: "Showcase Talent",
            desc: "Upload your tracks and tell us your story. We represent the soul, not just the stats.",
            color: 'var(--color-pink)'
        },
        {
            icon: <Calendar size={48} />,
            title: "Real Bookings",
            desc: "We connect you to hand-picked venues that value original sounds.",
            color: 'var(--color-yellow)'
        },
        {
            icon: <Handshake size={48} />,
            title: "Fair Terms",
            desc: "Transparent contracts, fair pay, and zero corporate bureaucracy.",
            color: 'var(--color-teal)'
        },
        {
            icon: <Speaker size={48} />,
            title: "Go Live",
            desc: "Perform, connect with your audience, and build your legacy.",
            color: 'var(--color-red)'
        }
    ];

    return (
        <section className="story" style={{ backgroundColor: 'var(--color-black)', color: 'white' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <h2 className="story-title">
                    How it <span className="hindi">Works</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem'
                }}>
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            style={{ textAlign: 'left' }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                backgroundColor: step.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '4px solid white',
                                boxShadow: '4px 4px 0px white',
                                marginBottom: '1.5rem',
                                transform: `rotate(${i % 2 === 0 ? -5 : 5}deg)`
                            }}>
                                {step.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                            <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>{step.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ marginTop: '5rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '2rem', fontStyle: 'italic' }}>
                        "No more chasing cafe managers. We get you on stage where you belong."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default StorySection;

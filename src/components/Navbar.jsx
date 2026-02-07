import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = ({ onJoinClick }) => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="navbar-container"
            style={{
                position: 'fixed',
                top: '0',
                left: '0',
                right: '0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1000,
                pointerEvents: 'none',
                padding: '20px'
            }}
        >
            <Link to="/" style={{ textDecoration: 'none', pointerEvents: 'auto' }}>
                <motion.div
                    className="sticker sticker-black nav-logo"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    style={{ fontSize: '1.5rem', padding: '0.4rem 1rem' }}
                >
                    AvAAZ
                </motion.div>
            </Link>

            {/* <div style={{ display: 'flex', gap: '1rem', pointerEvents: 'auto' }}>
                {[
                    { name: 'ARTISTS', path: '/artists' },
                    { name: 'VENUES', path: '/venues' },
                    { name: 'GIGS', path: '/gigs' }
                ].map((item, i) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        style={{ textDecoration: 'none' }}
                    >
                        <motion.div
                            className={`sticker ${i % 2 === 0 ? 'sticker-pink' : 'sticker-teal'}`}
                            whileHover={{ y: -5, rotate: i % 2 === 0 ? 5 : -5 }}
                            style={{ fontSize: '0.9rem', padding: '0.3rem 0.8rem' }}
                        >
                            {item.name}
                        </motion.div>
                    </Link>
                ))}
            </div> */}
        </motion.nav>
    );
};

export default Navbar;

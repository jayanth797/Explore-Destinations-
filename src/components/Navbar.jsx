import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Plane } from 'lucide-react';
import './Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/explore', label: 'Explore' },
        { path: '/planner', label: 'Trip Planner' },
        { path: '/weather', label: 'Weather' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="navbar-container container">
                <Link to="/" className="navbar-brand">
                    <div className="navbar-logo">
                        <Compass size={28} />
                    </div>
                    <span className="navbar-name">Wander<span className="text-gradient">AI</span></span>
                </Link>

                <div className={`navbar-links ${isOpen ? 'navbar-links-open' : ''}`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`navbar-link ${location.pathname === link.path ? 'navbar-link-active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link to="/planner" className="btn btn-primary btn-sm navbar-cta">
                        <Plane size={16} />
                        Plan Trip
                    </Link>
                </div>

                <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;

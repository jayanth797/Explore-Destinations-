import { Link } from 'react-router-dom';
import { Compass, Github, Twitter, Instagram, Heart } from 'lucide-react';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <div className="footer-logo-icon">
                                <Compass size={24} />
                            </div>
                            <span>Wander<span className="text-gradient">AI</span></span>
                        </Link>
                        <p className="footer-description">
                            Your AI-powered travel companion. Explore destinations, plan trips with AI, and check live weather worldwide.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="footer-social-link"><Github size={18} /></a>
                            <a href="#" className="footer-social-link"><Twitter size={18} /></a>
                            <a href="#" className="footer-social-link"><Instagram size={18} /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <Link to="/" className="footer-link">Home</Link>
                        <Link to="/explore" className="footer-link">Explore</Link>
                        <Link to="/planner" className="footer-link">Trip Planner</Link>
                        <Link to="/weather" className="footer-link">Weather</Link>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Categories</h4>
                        <Link to="/explore?category=Beach" className="footer-link">Beach</Link>
                        <Link to="/explore?category=Mountain" className="footer-link">Mountain</Link>
                        <Link to="/explore?category=City" className="footer-link">City</Link>
                        <Link to="/explore?category=Adventure" className="footer-link">Adventure</Link>
                        <Link to="/explore?category=Cultural" className="footer-link">Cultural</Link>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Powered By</h4>
                        <span className="footer-link">Google Gemini AI</span>
                        <span className="footer-link">OpenWeather API</span>
                        <span className="footer-link">React + Vite</span>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        Made with <Heart size={14} className="footer-heart" /> by WanderAI &copy; {new Date().getFullYear()}
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

import { Link } from 'react-router-dom';
import { Plane, CloudSun, Sparkles, MapPin, Star, ArrowRight, Globe, Zap } from 'lucide-react';
import destinations from '../data/destinations';
import './Home.css';

function Home() {
    const featured = destinations.slice(0, 6);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg-effects">
                    <div className="hero-orb hero-orb-1"></div>
                    <div className="hero-orb hero-orb-2"></div>
                    <div className="hero-orb hero-orb-3"></div>
                </div>
                <div className="container hero-content">
                    <div className="hero-badge badge badge-primary animate-fade-in">
                        <Sparkles size={14} />
                        AI-Powered Travel Planning
                    </div>
                    <h1 className="hero-title animate-fade-in-up">
                        Explore the World with <span className="text-gradient">AI Intelligence</span>
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Discover breathtaking destinations, get AI-generated travel itineraries, and check live weather conditions — all in one place.
                    </p>
                    <div className="hero-actions animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <Link to="/explore" className="btn btn-primary">
                            <Globe size={18} />
                            Explore Destinations
                        </Link>
                        <Link to="/planner" className="btn btn-secondary">
                            <Sparkles size={18} />
                            AI Trip Planner
                        </Link>
                    </div>
                    <div className="hero-stats animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div className="hero-stat">
                            <span className="hero-stat-value">15+</span>
                            <span className="hero-stat-label">Destinations</span>
                        </div>
                        <div className="hero-stat-divider"></div>
                        <div className="hero-stat">
                            <span className="hero-stat-value">AI</span>
                            <span className="hero-stat-label">Trip Planning</span>
                        </div>
                        <div className="hero-stat-divider"></div>
                        <div className="hero-stat">
                            <span className="hero-stat-value">Live</span>
                            <span className="hero-stat-label">Weather Data</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features-section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge badge-success"><Zap size={14} /> Features</span>
                        <h2>Everything You Need to <span className="text-gradient">Plan Your Trip</span></h2>
                        <p>Powerful tools to make your travel planning effortless and exciting.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card glass-card">
                            <div className="feature-icon feature-icon-1">
                                <Sparkles size={28} />
                            </div>
                            <h3>AI Trip Planner</h3>
                            <p>Generate detailed day-by-day itineraries powered by Google Gemini AI, tailored to your style and budget.</p>
                        </div>
                        <div className="feature-card glass-card">
                            <div className="feature-icon feature-icon-2">
                                <CloudSun size={28} />
                            </div>
                            <h3>Live Weather</h3>
                            <p>Check real-time weather conditions and 5-day forecasts for any destination around the world.</p>
                        </div>
                        <div className="feature-card glass-card">
                            <div className="feature-icon feature-icon-3">
                                <MapPin size={28} />
                            </div>
                            <h3>Curated Destinations</h3>
                            <p>Browse handpicked destinations with detailed info, ratings, and highlights to inspire your next trip.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Destinations Section */}
            <section className="section destinations-section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge badge-warm"><Star size={14} /> Popular</span>
                        <h2>Trending <span className="text-gradient">Destinations</span></h2>
                        <p>The most loved destinations by travelers around the world.</p>
                    </div>
                    <div className="destinations-grid">
                        {featured.map((dest, index) => (
                            <Link
                                to={`/destination/${dest.id}`}
                                key={dest.id}
                                className="destination-card glass-card animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="destination-card-image">
                                    <img src={dest.image} alt={dest.name} loading="lazy" />
                                    <div className="destination-card-overlay">
                                        <span className="badge badge-primary">{dest.category}</span>
                                    </div>
                                </div>
                                <div className="destination-card-content">
                                    <div className="destination-card-header">
                                        <h3>{dest.name}</h3>
                                        <div className="destination-card-rating">
                                            <Star size={14} fill="#ffaa40" color="#ffaa40" />
                                            <span>{dest.rating}</span>
                                        </div>
                                    </div>
                                    <p className="destination-card-country">
                                        <MapPin size={14} /> {dest.country}
                                    </p>
                                    <p className="destination-card-price">{dest.price}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="section-cta">
                        <Link to="/explore" className="btn btn-primary">
                            View All Destinations
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <div className="cta-content">
                            <h2>Ready to Plan Your Next Adventure?</h2>
                            <p>Let our AI generate the perfect travel itinerary for you in seconds.</p>
                            <Link to="/planner" className="btn btn-primary">
                                <Plane size={18} />
                                Start Planning Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Star, MapPin, Calendar, DollarSign, CloudSun, Sparkles, Wind, Droplets, Thermometer } from 'lucide-react';
import destinations from '../data/destinations';
import { getCurrentWeather, getWeatherIcon } from '../services/weatherService';
import './DestinationDetail.css';

function DestinationDetail() {
    const { id } = useParams();
    const destination = destinations.find((d) => d.id === parseInt(id));
    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);
    const [weatherError, setWeatherError] = useState(null);

    useEffect(() => {
        if (destination) {
            setWeatherLoading(true);
            getCurrentWeather(destination.weatherCity)
                .then((data) => {
                    setWeather(data);
                    setWeatherError(null);
                })
                .catch((err) => setWeatherError(err.message))
                .finally(() => setWeatherLoading(false));
        }
    }, [destination]);

    if (!destination) {
        return (
            <div className="detail-not-found container">
                <h2>Destination not found</h2>
                <Link to="/explore" className="btn btn-primary">Back to Explore</Link>
            </div>
        );
    }

    return (
        <div className="detail-page">
            {/* Hero */}
            <div className="detail-hero">
                <img src={destination.image} alt={destination.name} className="detail-hero-img" />
                <div className="detail-hero-overlay">
                    <div className="container">
                        <Link to="/explore" className="detail-back btn btn-secondary btn-sm">
                            <ArrowLeft size={16} /> Back
                        </Link>
                        <div className="detail-hero-content animate-fade-in-up">
                            <span className="badge badge-primary">{destination.category}</span>
                            <h1>{destination.name}</h1>
                            <p className="detail-hero-country">
                                <MapPin size={18} /> {destination.country}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container detail-content">
                <div className="detail-grid">
                    {/* Main Content */}
                    <div className="detail-main">
                        {/* Quick Stats */}
                        <div className="detail-stats">
                            <div className="detail-stat glass-card">
                                <Star size={20} fill="#ffaa40" color="#ffaa40" />
                                <div>
                                    <span className="detail-stat-value">{destination.rating}</span>
                                    <span className="detail-stat-label">Rating</span>
                                </div>
                            </div>
                            <div className="detail-stat glass-card">
                                <DollarSign size={20} color="var(--accent-secondary)" />
                                <div>
                                    <span className="detail-stat-value">{destination.price}</span>
                                    <span className="detail-stat-label">Budget</span>
                                </div>
                            </div>
                            <div className="detail-stat glass-card">
                                <Calendar size={20} color="var(--accent-primary)" />
                                <div>
                                    <span className="detail-stat-value" style={{ fontSize: '0.85rem' }}>{destination.bestTime}</span>
                                    <span className="detail-stat-label">Best Time</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="detail-section">
                            <h2>About {destination.name}</h2>
                            <p>{destination.description}</p>
                        </div>

                        {/* Highlights */}
                        <div className="detail-section">
                            <h2>Highlights</h2>
                            <div className="detail-highlights">
                                {destination.highlights.map((h, i) => (
                                    <div key={i} className="detail-highlight glass-card">
                                        <span className="detail-highlight-num">{i + 1}</span>
                                        <span>{h}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA */}
                        <Link to={`/planner?destination=${destination.name}`} className="btn btn-primary detail-plan-btn">
                            <Sparkles size={18} />
                            Plan Trip with AI
                        </Link>
                    </div>

                    {/* Sidebar – Weather */}
                    <div className="detail-sidebar">
                        <div className="detail-weather glass-card">
                            <h3>
                                <CloudSun size={20} /> Current Weather
                            </h3>
                            {weatherLoading ? (
                                <div className="detail-weather-loading">
                                    <div className="spinner"></div>
                                    <p>Fetching weather...</p>
                                </div>
                            ) : weatherError ? (
                                <p className="detail-weather-error">{weatherError}</p>
                            ) : weather ? (
                                <div className="detail-weather-data">
                                    <div className="detail-weather-main">
                                        <img src={getWeatherIcon(weather.weather[0].icon)} alt={weather.weather[0].description} />
                                        <div>
                                            <span className="detail-weather-temp">{Math.round(weather.main.temp)}°C</span>
                                            <span className="detail-weather-desc">{weather.weather[0].description}</span>
                                        </div>
                                    </div>
                                    <div className="detail-weather-details">
                                        <div className="detail-weather-detail">
                                            <Thermometer size={16} />
                                            <span>Feels like {Math.round(weather.main.feels_like)}°C</span>
                                        </div>
                                        <div className="detail-weather-detail">
                                            <Droplets size={16} />
                                            <span>Humidity {weather.main.humidity}%</span>
                                        </div>
                                        <div className="detail-weather-detail">
                                            <Wind size={16} />
                                            <span>Wind {weather.wind.speed} m/s</span>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>

                        <Link to="/weather" className="btn btn-secondary detail-weather-link" style={{ width: '100%' }}>
                            <CloudSun size={16} />
                            Full Weather Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DestinationDetail;

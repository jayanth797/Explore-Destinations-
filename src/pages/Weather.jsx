import { useState, useEffect, useCallback } from 'react';
import { Search, CloudSun, Thermometer, Droplets, Wind, Eye, Gauge, RefreshCw, Sunrise, Sunset } from 'lucide-react';
import { getCurrentWeather, getForecast, getWeatherIcon } from '../services/weatherService';
import './Weather.css';

function Weather() {
    const [city, setCity] = useState('London');
    const [searchInput, setSearchInput] = useState('');
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [lastUpdated, setLastUpdated] = useState(null);

    const fetchWeather = useCallback(async (cityName) => {
        setLoading(true);
        setError('');
        try {
            const [weatherData, forecastData] = await Promise.all([
                getCurrentWeather(cityName),
                getForecast(cityName),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
            setLastUpdated(new Date());
            setCity(cityName);
        } catch (err) {
            setError(err.message || 'Failed to fetch weather data.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWeather('London');
    }, [fetchWeather]);

    // Auto-refresh every 5 minutes
    useEffect(() => {
        const interval = setInterval(() => {
            if (city) fetchWeather(city);
        }, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, [city, fetchWeather]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            fetchWeather(searchInput.trim());
            setSearchInput('');
        }
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getDayName = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const popularCities = ['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney', 'Mumbai', 'Singapore'];

    return (
        <div className="weather-page">
            <div className="container">
                <div className="weather-header animate-fade-in-up">
                    <div className="weather-header-icon">
                        <CloudSun size={32} />
                    </div>
                    <h1>Live <span className="text-gradient">Weather</span></h1>
                    <p>Check real-time weather conditions and 5-day forecasts for any city worldwide.</p>
                </div>

                {/* Search */}
                <form className="weather-search animate-fade-in-up" onSubmit={handleSearch} style={{ animationDelay: '0.1s' }}>
                    <div className="weather-search-bar">
                        <Search size={20} className="weather-search-icon" />
                        <input
                            type="text"
                            className="input-field weather-search-input"
                            placeholder="Search any city..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary btn-sm">Search</button>
                    </div>
                    <div className="weather-quick-cities">
                        {popularCities.map((c) => (
                            <button
                                key={c}
                                type="button"
                                className={`weather-quick-city ${city === c ? 'weather-quick-city-active' : ''}`}
                                onClick={() => fetchWeather(c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </form>

                {error && (
                    <div className="weather-error animate-fade-in">
                        <p>⚠️ {error}</p>
                    </div>
                )}

                {loading && !weather && (
                    <div className="weather-loading">
                        <div className="spinner"></div>
                        <p>Fetching weather data...</p>
                    </div>
                )}

                {weather && (
                    <div className="weather-content animate-fade-in">
                        {/* Current Weather Card */}
                        <div className="weather-current glass-card">
                            <div className="weather-current-top">
                                <div className="weather-current-info">
                                    <h2>{weather.name}, {weather.sys.country}</h2>
                                    <p className="weather-current-desc">{weather.weather[0].description}</p>
                                    {lastUpdated && (
                                        <p className="weather-updated">
                                            <RefreshCw size={12} />
                                            Updated: {lastUpdated.toLocaleTimeString()}
                                            <button className="weather-refresh-btn" onClick={() => fetchWeather(city)} title="Refresh">
                                                <RefreshCw size={14} />
                                            </button>
                                        </p>
                                    )}
                                </div>
                                <div className="weather-current-temp">
                                    <img src={getWeatherIcon(weather.weather[0].icon)} alt={weather.weather[0].description} />
                                    <span className="weather-temp-value">{Math.round(weather.main.temp)}°C</span>
                                </div>
                            </div>

                            <div className="weather-current-details">
                                <div className="weather-detail-item">
                                    <Thermometer size={18} />
                                    <div>
                                        <span className="weather-detail-label">Feels Like</span>
                                        <span className="weather-detail-value">{Math.round(weather.main.feels_like)}°C</span>
                                    </div>
                                </div>
                                <div className="weather-detail-item">
                                    <Droplets size={18} />
                                    <div>
                                        <span className="weather-detail-label">Humidity</span>
                                        <span className="weather-detail-value">{weather.main.humidity}%</span>
                                    </div>
                                </div>
                                <div className="weather-detail-item">
                                    <Wind size={18} />
                                    <div>
                                        <span className="weather-detail-label">Wind Speed</span>
                                        <span className="weather-detail-value">{weather.wind.speed} m/s</span>
                                    </div>
                                </div>
                                <div className="weather-detail-item">
                                    <Eye size={18} />
                                    <div>
                                        <span className="weather-detail-label">Visibility</span>
                                        <span className="weather-detail-value">{(weather.visibility / 1000).toFixed(1)} km</span>
                                    </div>
                                </div>
                                <div className="weather-detail-item">
                                    <Gauge size={18} />
                                    <div>
                                        <span className="weather-detail-label">Pressure</span>
                                        <span className="weather-detail-value">{weather.main.pressure} hPa</span>
                                    </div>
                                </div>
                                <div className="weather-detail-item">
                                    <Sunrise size={18} />
                                    <div>
                                        <span className="weather-detail-label">Sunrise</span>
                                        <span className="weather-detail-value">{formatTime(weather.sys.sunrise)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 5-Day Forecast */}
                        {forecast.length > 0 && (
                            <div className="weather-forecast">
                                <h3>5-Day Forecast</h3>
                                <div className="weather-forecast-grid">
                                    {forecast.map((day, i) => (
                                        <div key={i} className="weather-forecast-card glass-card">
                                            <span className="weather-forecast-day">{getDayName(day.dt_txt)}</span>
                                            <img src={getWeatherIcon(day.weather[0].icon)} alt={day.weather[0].description} />
                                            <span className="weather-forecast-temp">{Math.round(day.main.temp)}°C</span>
                                            <span className="weather-forecast-desc">{day.weather[0].description}</span>
                                            <div className="weather-forecast-meta">
                                                <span><Droplets size={12} /> {day.main.humidity}%</span>
                                                <span><Wind size={12} /> {day.wind.speed} m/s</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Weather;

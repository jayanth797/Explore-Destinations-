import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Star, Filter } from 'lucide-react';
import destinations from '../data/destinations';
import './Explore.css';

const categories = ['All', 'Beach', 'Mountain', 'City', 'Adventure', 'Cultural'];

function Explore() {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'All';
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState(initialCategory);

    const filtered = useMemo(() => {
        return destinations.filter((dest) => {
            const matchesSearch =
                dest.name.toLowerCase().includes(search.toLowerCase()) ||
                dest.country.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = activeCategory === 'All' || dest.category === activeCategory;
            return matchesSearch && matchesCategory;
        });
    }, [search, activeCategory]);

    return (
        <div className="explore-page">
            <div className="container">
                {/* Header */}
                <div className="explore-header animate-fade-in-up">
                    <h1>Explore <span className="text-gradient">Destinations</span></h1>
                    <p>Discover amazing places around the world. Filter by category or search by name.</p>
                </div>

                {/* Search & Filters */}
                <div className="explore-controls animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="explore-search">
                        <Search size={20} className="explore-search-icon" />
                        <input
                            type="text"
                            placeholder="Search destinations or countries..."
                            className="input-field explore-search-input"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="explore-filters">
                        <Filter size={16} className="filter-icon" />
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-tab ${activeCategory === cat ? 'filter-tab-active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results */}
                <div className="explore-results">
                    {filtered.length > 0 ? (
                        <div className="explore-grid">
                            {filtered.map((dest, index) => (
                                <Link
                                    to={`/destination/${dest.id}`}
                                    key={dest.id}
                                    className="explore-card glass-card animate-fade-in-up"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="explore-card-image">
                                        <img src={dest.image} alt={dest.name} loading="lazy" />
                                        <div className="explore-card-badges">
                                            <span className="badge badge-primary">{dest.category}</span>
                                            <span className="badge badge-warm">{dest.price}</span>
                                        </div>
                                    </div>
                                    <div className="explore-card-body">
                                        <div className="explore-card-top">
                                            <h3>{dest.name}</h3>
                                            <div className="explore-card-rating">
                                                <Star size={14} fill="#ffaa40" color="#ffaa40" />
                                                {dest.rating}
                                            </div>
                                        </div>
                                        <p className="explore-card-location">
                                            <MapPin size={14} /> {dest.country}
                                        </p>
                                        <p className="explore-card-desc">{dest.description.slice(0, 100)}...</p>
                                        <div className="explore-card-meta">
                                            <span>🗓 {dest.bestTime}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="explore-empty">
                            <MapPin size={48} />
                            <h3>No destinations found</h3>
                            <p>Try a different search or filter.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Explore;

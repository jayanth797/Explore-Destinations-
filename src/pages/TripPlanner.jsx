import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, MapPin, Calendar, Wallet, Compass, Loader } from 'lucide-react';
import { generateTripPlan } from '../services/geminiService';
import './TripPlanner.css';

const travelStyles = ['Relaxed', 'Adventure', 'Cultural', 'Luxury', 'Budget Backpacker', 'Family'];
const budgetLevels = ['Budget ($)', 'Mid-Range ($$)', 'Premium ($$$)', 'Luxury ($$$$)'];

function TripPlanner() {
    const [searchParams] = useSearchParams();
    const [destination, setDestination] = useState(searchParams.get('destination') || '');
    const [days, setDays] = useState('5');
    const [travelStyle, setTravelStyle] = useState('Relaxed');
    const [budget, setBudget] = useState('Mid-Range ($$)');
    const [plan, setPlan] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!destination.trim()) {
            setError('Please enter a destination.');
            return;
        }

        setLoading(true);
        setError('');
        setPlan('');

        try {
            const result = await generateTripPlan({
                destination: destination.trim(),
                days: parseInt(days),
                travelStyle,
                budget,
            });
            setPlan(result);
        } catch (err) {
            setError(err.message || 'Failed to generate trip plan. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Simple markdown-to-html conversion for display
    const formatPlan = (text) => {
        return text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/^### (.+)$/gm, '<h3>$1</h3>')
            .replace(/^## (.+)$/gm, '<h2>$1</h2>')
            .replace(/^# (.+)$/gm, '<h1>$1</h1>')
            .replace(/^- (.+)$/gm, '<li>$1</li>')
            .replace(/\n\n/g, '<br/><br/>')
            .replace(/\n/g, '<br/>');
    };

    return (
        <div className="planner-page">
            <div className="container">
                <div className="planner-header animate-fade-in-up">
                    <div className="planner-header-icon">
                        <Sparkles size={32} />
                    </div>
                    <h1>AI Trip <span className="text-gradient">Planner</span></h1>
                    <p>Tell us about your dream trip, and our AI will create a detailed day-by-day itinerary just for you.</p>
                </div>

                <div className="planner-layout">
                    {/* Form */}
                    <form className="planner-form glass-card animate-fade-in-up" onSubmit={handleSubmit} style={{ animationDelay: '0.1s' }}>
                        <h3 className="planner-form-title">Trip Details</h3>

                        <div className="planner-field">
                            <label>
                                <MapPin size={16} /> Destination
                            </label>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="e.g., Bali, Tokyo, Paris..."
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                            />
                        </div>

                        <div className="planner-field">
                            <label>
                                <Calendar size={16} /> Number of Days
                            </label>
                            <select className="select-field" value={days} onChange={(e) => setDays(e.target.value)}>
                                {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((d) => (
                                    <option key={d} value={d}>{d} {d === 1 ? 'day' : 'days'}</option>
                                ))}
                            </select>
                        </div>

                        <div className="planner-field">
                            <label>
                                <Compass size={16} /> Travel Style
                            </label>
                            <div className="planner-chips">
                                {travelStyles.map((style) => (
                                    <button
                                        key={style}
                                        type="button"
                                        className={`planner-chip ${travelStyle === style ? 'planner-chip-active' : ''}`}
                                        onClick={() => setTravelStyle(style)}
                                    >
                                        {style}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="planner-field">
                            <label>
                                <Wallet size={16} /> Budget
                            </label>
                            <select className="select-field" value={budget} onChange={(e) => setBudget(e.target.value)}>
                                {budgetLevels.map((b) => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary planner-submit" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader size={18} className="planner-loader" />
                                    Generating Itinerary...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    Generate Trip Plan
                                </>
                            )}
                        </button>

                        {error && <p className="planner-error">{error}</p>}
                    </form>

                    {/* Result */}
                    <div className="planner-result animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {!plan && !loading && (
                            <div className="planner-empty glass-card">
                                <div className="planner-empty-icon animate-float">
                                    <Sparkles size={48} />
                                </div>
                                <h3>Your AI Itinerary Will Appear Here</h3>
                                <p>Fill in your trip details and click "Generate Trip Plan" to get a personalized travel itinerary powered by Google Gemini AI.</p>
                            </div>
                        )}

                        {loading && (
                            <div className="planner-loading glass-card">
                                <div className="spinner"></div>
                                <h3>Creating Your Perfect Itinerary...</h3>
                                <p>Our AI is crafting a detailed travel plan for {destination}. This may take a moment.</p>
                            </div>
                        )}

                        {plan && (
                            <div className="planner-output glass-card">
                                <div className="planner-output-header">
                                    <Sparkles size={20} color="var(--accent-primary)" />
                                    <h3>Your AI-Generated Itinerary</h3>
                                </div>
                                <div
                                    className="planner-output-content"
                                    dangerouslySetInnerHTML={{ __html: formatPlan(plan) }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TripPlanner;

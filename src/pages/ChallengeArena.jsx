
import { useState, useEffect } from 'react';
import { getAllChallenges } from '../services/challengeService';
import ChallengeModal from '../components/ChallengeModal';
import './rooms/Hub.css';
import './ChallengeArena.css';

const ChallengeArena = () => {
    const [challenges, setChallenges] = useState([]);
    const [category, setCategory] = useState('All');
    const [difficulty, setDifficulty] = useState('All');
    const [selectedChallenge, setSelectedChallenge] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadChallenges = async () => {
            try {
                const data = await getAllChallenges();
                setChallenges(data);
            } catch (error) {
                setError('Failed to load challenges.');
            } finally {
                setLoading(false);
            }
        };

        loadChallenges();
    }, []);

    const categories = [
        'All',
        ...new Set(challenges.map(challenge => challenge.category))
    ];

    const filteredChallenges = challenges.filter(challenge => {
        const matchesCategory =
            category === 'All' ||
            challenge.category === category;

        const matchesDifficulty =
            difficulty === 'All' ||
            challenge.difficulty === Number(difficulty);

        return matchesCategory && matchesDifficulty;
    });

    return (
        <main className="hub challenge-arena">

            <div className="hub__ticker" aria-hidden="true">
                <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>Practice mode • Crack the flag • No dice, no rush • Level up • </span>)}</div>
            </div>

            <header className="hub__hero">
                <h1 className="hub__big">Arena</h1>
                <p className="hub__sub">Select a cybersecurity challenge to solve.</p>
            </header>

            <div className="challenge-filters">

                <label>
                    <span>Category</span>
                    <select
                        value={category}
                        onChange={event => {
                            setCategory(event.target.value);
                            setSelectedChallenge(null);
                        }}
                    >
                        {categories.map(item => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    <span>Difficulty</span>
                    <select
                        value={difficulty}
                        onChange={event => {
                            setDifficulty(event.target.value);
                            setSelectedChallenge(null);
                        }}
                    >
                        <option value="All">All Levels</option>
                        <option value="1">Beginner</option>
                        <option value="2">Easy</option>
                        <option value="3">Medium</option>
                        <option value="4">Hard</option>
                        <option value="5">Advanced</option>
                    </select>
                </label>

            </div>

            <section className="hub__rooms">
                <div className="hub__rooms-head">
                    <h2>Challenges</h2>
                    {!loading && !error && (
                        <span className="hub__count">{filteredChallenges.length} found</span>
                    )}
                </div>

                {loading && <div className="hub__empty"><b>Loading challenges...</b></div>}

                {error && <div className="hub__empty" role="alert"><b>{error}</b></div>}

                {!loading && !error && filteredChallenges.length === 0 && (
                    <div className="hub__empty">
                        <b>No matching challenges</b>
                        <p>Try another category or difficulty.</p>
                    </div>
                )}

                {!loading && !error && filteredChallenges.length > 0 && (
                    <div className="challenge-grid">

                        {filteredChallenges.map(challenge => (
                            <article
                                key={challenge._id}
                                className="challenge-card"
                            >
                                <span className="challenge-card__category">{challenge.category}</span>

                                <h3>{challenge.title}</h3>

                                <p className="challenge-card__level">
                                    <span className="hub__dots" aria-hidden="true">
                                        {[1, 2, 3, 4, 5].map(n => (
                                            <i key={n} className={n <= challenge.difficulty ? 'on' : ''} />
                                        ))}
                                    </span>
                                    Difficulty {challenge.difficulty}/5
                                </p>

                                <button
                                    className="hub__btn"
                                    disabled={challenge.dynamicFlag}
                                    onClick={() =>
                                        setSelectedChallenge(challenge)
                                    }
                                >
                                    {challenge.dynamicFlag
                                        ? 'Multiplayer Only'
                                        : 'Start Challenge'}
                                </button>
                            </article>
                        ))}

                    </div>
                )}
            </section>

            {selectedChallenge && (
                <ChallengeModal
                    key={selectedChallenge._id}
                    challenge={selectedChallenge}
                    onClose={() => setSelectedChallenge(null)}
                    timeLimit={120}
                />
            )}

        </main>
    );
};

export default ChallengeArena;

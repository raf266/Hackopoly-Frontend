
import { useState, useEffect } from 'react';
import { getAllChallenges } from '../services/challengeService';
import ChallengeModal from '../components/ChallengeModal';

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
        <main className="challenge-arena">

            <h1>Challenge Arena</h1>

            <p>Select a cybersecurity challenge to solve.</p>

            <div className="challenge-filters">

                <label>
                    Category:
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
                    Difficulty:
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

            {loading && <p>Loading challenges...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <div className="challenge-grid">

                    {filteredChallenges.length === 0 && (
                        <p>No matching challenges found.</p>
                    )}

                    {filteredChallenges.map(challenge => (
                        <article
                            key={challenge._id}
                            className="challenge-card"
                        >
                            <h2>{challenge.title}</h2>

                            <p>{challenge.category}</p>

                            <p>Difficulty: {challenge.difficulty}/5</p>

                            <button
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

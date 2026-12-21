import { useState, useEffect } from 'react';
import { submitFlag } from '../services/challengeService';
import './ChallengeModal.css';


const ChallengeModal = ({
    challenge,
    onClose,
    onSuccess,
    onSubmitFlag,
    expiresAt,
    multiplayer = false,
    timeLimit = 120,
    hack = null // Pay or Hack: { ownerName, tile, penalty } when this challenge steals a territory
}) => {

    const [flag, setFlag] = useState('');
    const [timeLeft, setTimeLeft] = useState(timeLimit);
    const [message, setMessage] = useState('');
    const [correct, setCorrect] = useState(false);
    const [used, setUsed] = useState(false); // games: one try per challenge; practice: until solved
    const [loading, setLoading] = useState(false);
    const [deadline, setDeadline] = useState(null);

    useEffect(() => {
    setFlag('');
    setMessage('');
    setCorrect(false);
    setUsed(false);

    const endTime = expiresAt
        ? new Date(expiresAt).getTime()
        : multiplayer
            ? 0
            : Date.now() + timeLimit * 1000;

    const validDeadline = Number.isFinite(endTime)
        ? endTime
        : 0;

    setDeadline(validDeadline);

    setTimeLeft(
        Math.max(
            0,
            Math.ceil((validDeadline - Date.now()) / 1000)
        )
    );

}, [challenge?._id, expiresAt, timeLimit, multiplayer]);


useEffect(() => {
    if (!challenge || !deadline || used) {
        return;
    }

    const updateTimer = () => {
        const remaining = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        setTimeLeft(remaining);
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);

}, [challenge, deadline, used]);

    const handleSubmit = async (event) => {
    event.preventDefault();
    if (!flag.trim() || timeLeft <= 0 || used || loading) {
        return;
    }
    try {
        setLoading(true);
        setMessage('');
        const result = multiplayer
            ? await onSubmitFlag(flag)
            : await submitFlag(challenge._id, flag);
        if (!result || result.ok === false) {
            setMessage(
                result?.error ||
                result?.message ||
                'Failed to submit flag.'
            );
            return;
        }
        setUsed(multiplayer || result.correct === true);
        setCorrect(result.correct === true);
        setMessage(result.message);
        if (result.correct && onSuccess) {
            onSuccess(challenge);
        }
    } catch (error) {
        setMessage(
            error.response?.data?.message ||
            error.message ||
            'Failed to submit flag.'
        );
    } finally {
        setLoading(false);
    }
};

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    if (!challenge) {
        return null;
    }

    return (
        <div className="challenge-overlay">
            <div className="challenge-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="challenge-title"
            >

                <div className="challenge-header">
                    <span>HACKOPOLY / CTF CHALLENGE</span>

                    {/* no X when it can't be closed (Sudden Death) */}
                    {onClose && (
                        <button
                            className="challenge-close"
                            onClick={onClose}
                            aria-label="Close challenge"
                        >
                            ×
                        </button>
                    )}
                </div>

                {/* a hack: whose territory, how strong, and what failing costs */}
                {hack && (
                    <p className="challenge-hack" role="note">
                        <b>⚡ Hacking {hack.ownerName ?? 'someone'}'s {hack.tile?.name ?? 'territory'}</b>
                        <span>🛡️ {hack.tile?.defenseLevel ?? 1}</span>
                        <small>
                            Solve it to make it yours{hack.tile?.value != null ? ` and earn ${hack.tile.value} coins` : ''}.
                            {' '}A wrong flag, running out of time or giving up: pay {hack.penalty} coins.
                        </small>
                    </p>
                )}

                <div className="challenge-information">
                    <span className="challenge-category">
                        {challenge.category}
                    </span>

                    <span className={`challenge-timer ${
                        timeLeft <= 30 ? 'timer-danger' : ''
                    }`}>
                        {formatTime(timeLeft)}
                    </span>
                </div>

                <h2 id="challenge-title">{challenge.title}</h2>

                <p className="challenge-difficulty">
                    Difficulty: {challenge.difficulty}/5
                </p>

                <div className="challenge-description">
                    {challenge.description}
                </div>

                {challenge.files?.length > 0 && (
                    <div className="challenge-files">

                        <h3>Evidence Files</h3>

                        {challenge.files.map((file, index) => (
                            <a
                                key={index}
                                href={file}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Open Evidence File {index + 1}
                            </a>
                        ))}

                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <label htmlFor="flag">
                        Enter your flag
                        {multiplayer && <span className="challenge-one-try">One try only</span>}
                    </label>

                    <input
                        id="flag"
                        type="text"
                        placeholder="FLAG{your_answer}"
                        value={flag}
                        onChange={(event) => 
                            setFlag(event.target.value)
                        }
                        disabled={
                            used || timeLeft <= 0 || loading
                        }
                        autoComplete="off"
                    />

                    <button
                        type="submit"
                        className="challenge-submit"
                        disabled={
                            !flag.trim() ||
                            used ||
                            timeLeft <= 0 ||
                            loading
                        }
                    >
                        {loading ? 'Validating...' : used ? 'Submitted' : 'Submit Flag'}
                    </button>

                </form>

                {message && (
                    <p className={`challenge-result ${
                        correct ? 'correct' : 'incorrect'
                    }`} role="status">
                        {message}
                    </p>
                )}

                {timeLeft <= 0 && !correct && (
                    <p className="challenge-result incorrect">
                        Time is up! Challenge failed.
                    </p>
                )}

            </div>
        </div>
    );
};

export default ChallengeModal;

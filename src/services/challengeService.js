
import api from './api';

const BASE_URL = '/challenges';

// Get all challenges
const getAllChallenges = async () => {
    const response = await api.get(BASE_URL);
    return response.data;
};

// Get a random challenge
const getRandomChallenge = async (category, difficulty) => {
    const response = await api.get(`${BASE_URL}/random`, {
        params: {
            category,
            difficulty
        }
    });

    return response.data;
};

// Get a specific challenge
const getChallengeById = async (challengeId) => {
    const response = await api.get(
        `${BASE_URL}/${challengeId}`
    );

    return response.data;
};

// Submit a flag
const submitFlag = async (challengeId, flag) => {
    const response = await api.post(
        `${BASE_URL}/${challengeId}/submit`,
        { flag }
    );

    return response.data;
};

export {
    getAllChallenges,
    getRandomChallenge,
    getChallengeById,
    submitFlag
};

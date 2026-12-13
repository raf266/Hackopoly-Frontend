
import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_API_URL}/challenges`;


// Authentication headers
const getHeaders = () => {
    return {
        Authorization: `Bearer ${localStorage.getItem('token')}`
    };
};


// Get all challenges
const getAllChallenges = async () => {
    const response = await axios.get(BASE_URL, {
        headers: getHeaders()
    });

    return response.data;
};


// Get a random challenge
const getRandomChallenge = async (category, difficulty) => {
    const response = await axios.get(`${BASE_URL}/random`, {
        headers: getHeaders(),
        params: {
            category,
            difficulty
        }
    });

    return response.data;
};


// Get a specific challenge
const getChallengeById = async (challengeId) => {
    const response = await axios.get(
        `${BASE_URL}/${challengeId}`,
        {
            headers: getHeaders()
        }
    );

    return response.data;
};


// Submit a flag
const submitFlag = async (challengeId, flag) => {
    const response = await axios.post(
        `${BASE_URL}/${challengeId}/submit`,
        {
            flag
        },
        {
            headers: getHeaders()
        }
    );

    return response.data;
};


export {
    getAllChallenges,
    getRandomChallenge,
    getChallengeById,
    submitFlag
};

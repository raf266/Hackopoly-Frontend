import api from './api'

export async function getRooms() {
    const response = await api.get('/gameRoom')
    return response.data
}

export async function createRoom(roomData) {
    const response = await api.post('/gameRoom', roomData)
    return response.data
}

export async function getRoom(code) {
    const response = await api.get(`/gameRoom/${code}`)
    return response.data
}

export async function updateRoom(code, { maxRounds }) {
    const response = await api.put(`/gameRoom/${code}`, { maxRounds })
    return response.data
}

export async function deleteRoom(code) {
    const response = await api.delete(`/gameRoom/${code}`)
    return response.data
}

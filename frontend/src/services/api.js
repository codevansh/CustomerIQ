import axios from "axios"

const API = axios.create({
    // baseURL: "http://127.0.0.1:8000/api",
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
    headers: {
        "Content-Type": "application/json"
    }
})

export const getOverview = async () => {
    const response = await API.get("/overview")
    return response.data
}

export const getSegments = async () => {
    const response = await API.get("/segments")
    return response.data
}

export const getRevenue = async () => {
    const response = await API.get("/revenue")
    return response.data
}

export const getCustomer = async (customerId) => {
    const response = await API.get(`/customers/${customerId}`)
    return response.data
}

export const getRecommendations = async () => {
    const response = await API.get("/recommendations")
    return response.data
}
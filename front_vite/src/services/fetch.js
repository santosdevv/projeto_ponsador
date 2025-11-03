import { getToken } from "../utils/auth"

const BASE_URL = "http://localhost:3333/api/v1"
async function request(endpoint, option = {}) {
    const url = `${BASE_URL}${endpoint}`

    const headers = {
        "Content-type": "application/json",
        ...option.headers
    }

    const token = getToken()
    if (token) {
        headers.Authorization = `Baerer ${token}`
    }

    const config = {
        method: option.method || "GET",
        headers,
        ...option
    }

    if (config.body && typeof config.body !== "string") {
        config.body = JSON.stringify(config.body)
    }

    try {
        const response = await fetch(endpoint, config)
        if (!response.ok) {
            const errorData = await response.json().catch(()=>({}))
            throw new Error(errorData || `Error ${response.status}: ${response.statusText}`)
        }

        const contentType = response.headers.get("content-type")
        if (contentType && contentType.includes("application/json")) {
            return await response.json()
        }else{
            return await response.json()
        }
    } catch (error) {
        console.log("Erro na requisição", error);
        throw error
    }

}

export const api = {
    get: () => request(endpoint),
    post: () => request(endpoint, { method: "POST", body }),
}
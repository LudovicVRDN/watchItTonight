// Create APIurl and API Token for connection with the front end

import axios, { type AxiosRequestConfig } from "axios";

const apiURL = import.meta.env.VITE_API_CIBLE ?? "";
const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN ?? "";

//Create ErrorAPI for manage the errors and status

export class ErrorAPI extends Error {
    status: number;
    data: unknown;

    constructor(status: number, message: string, data?: unknown) {
        super(message)
        this.status = status;
        this.name = ErrorAPI.name;
        this.data = data;
    }

}

// Create axios client

const apiClient = axios.create({
    baseURL: apiURL,
    headers: {
        Authorization: `Bearer ${API_TOKEN}`
    },
    params: {
        language: "fr-FR"
    }
})



// create function Axios for fetch data from API 

export async function axiosFetchAPI<T>(
    path: string,
    config?: AxiosRequestConfig
): Promise<T> {
    try {
        const response = await apiClient.get<T>(path, config)
        return response.data

    } catch (error) {
        // check if it's axios error and throw error 
        if (axios.isCancel(error)) {
            throw error
        }
        if (axios.isAxiosError(error)) {
            throw new ErrorAPI(error.response?.status ?? 0, error.response?.data?.status_message ?? error.message, error.response?.data)
        }
        throw error

    }

}
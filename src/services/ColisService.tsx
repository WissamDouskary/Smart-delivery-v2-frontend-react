import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import { colis } from "../interfaces/Colis"
import { logout } from "./AuthService";

export const getAllColis = async () => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout()
    }

    const resp = await axios.get<{ data: { content: colis[] } }>(`${api}/colis`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data.data.content;
}

export const getColisById = async (id: string) => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
    }

    const resp = await axios.get<{ data: colis }>(`${api}/colis/${id}`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    })

    return resp.data.data;
}

export const saveColis = async (body: any) => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.post(`${api}/colis`, body, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data;
}

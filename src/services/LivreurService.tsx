import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import { LivreurModel } from "../interfaces/LivreurModel";
import { logout } from "./AuthService";

export const getAllLivreurs = async (): Promise<LivreurModel[]> => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.get<{ data: LivreurModel[] }>(`${api}/livreur`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data.data;
}

export const assignLivreur = async (colisId: string, livreurId: string) => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.patch(`${api}/colis/affect/${colisId}/livreur/${livreurId}`, null, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data;
}

export const updateColisStatus = async (colisId: string, status: string) => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.patch(`${api}/colis/${colisId}/status`, JSON.stringify(status), {
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        }
    });

    return resp.data;
}

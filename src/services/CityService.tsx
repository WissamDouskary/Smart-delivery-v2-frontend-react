import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import { CityModel } from "../interfaces/CityModel";
import { logout } from "./AuthService";

export const getAllCities = async (): Promise<CityModel[]> => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.get<{ data: CityModel[] }>(`${api}/cities`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data.data;
}

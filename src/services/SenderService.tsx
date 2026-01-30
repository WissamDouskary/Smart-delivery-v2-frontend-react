import axios from "axios";
import { apiEnv } from "../env/apiEnv"
import { SenderModel } from "../interfaces/SenderModel";

export const getAllSenders = async () => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    const response = await axios.get<{data: SenderModel[]}>(`${api}/sender`, {
        headers: {
            "Authorization" : `Bearer ${token}`
        }
    });
    
    return response.data.data as SenderModel[];
}
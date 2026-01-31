import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import { ReceiverModel } from "../interfaces/ReceiverModel";
import { logout } from "./AuthService";

export const getAllReceivers = async (): Promise<ReceiverModel[]> => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.get<{ data: ReceiverModel[] }>(`${api}/receiver`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data.data;
}

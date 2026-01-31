import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import { productModel } from "../interfaces/ProductModel";
import { logout } from "./AuthService";

export const getAllProducts = async (): Promise<productModel[]> => {
    const api = apiEnv.apiUrl;
    const token = localStorage.getItem("token");

    if (!token) {
        logout();
        throw new Error("No token found");
    }

    const resp = await axios.get<{ data: productModel[] }>(`${api}/product`, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    return resp.data.data;
}

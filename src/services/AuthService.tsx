/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import type { loginRequest } from "../interfaces/loginRequest";
import type { loginResponse } from "../interfaces/loginResponse";

export const Login = async (email: string, password: string) => {
    const api: string = apiEnv.apiUrl;

    const payload: loginRequest = {
        email: email,
        password: password
    }

    const response = await axios.post(`${api}/auth/login`, payload)
    return response.data as loginResponse;
}

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
}
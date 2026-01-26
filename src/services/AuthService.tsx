/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { apiEnv } from "../env/apiEnv";
import type { loginRequest } from "../interfaces/loginRequest";
import type { loginResponse } from "../interfaces/loginResponse";
import type { registerRequest } from "../interfaces/registerRequest";
import type { registerResponse } from "../interfaces/registerResponse";

export const Login = async (email: string, password: string) => {
    const api: string = apiEnv.apiUrl;

    const payload: loginRequest = {
        email: email,
        password: password
    }

    const response = await axios.post(`${api}/auth/login`, payload)
    return response.data as loginResponse;
}

export const Register = async (data: registerRequest) => {
    const api: string = apiEnv.apiUrl;
    const response = await axios.post(`${api}/auth/register`, data)
    return response.data as registerResponse;
}

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
}
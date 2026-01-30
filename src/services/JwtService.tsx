import { jwtDecode } from "jwt-decode";

interface jwtPayload {
    exp: number
    iat: number
    roles: string[]
    sub: string
}

export const decodeJwt = (): jwtPayload | null => {
    const token = localStorage.getItem("token");
    if (token) {
        return jwtDecode(token) as jwtPayload;
    }
    return null;
}

export const exportRole = () => {
    const payload = decodeJwt();
    return payload?.roles.find(item => item.startsWith("ROLE_"))
}
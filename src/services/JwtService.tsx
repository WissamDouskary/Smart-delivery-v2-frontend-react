import { jwtDecode } from "jwt-decode";

interface jwtPayload {
    exp: number
    iat: number
    roles: string | string[]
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
    if (!payload) return null;

    const roles = typeof payload.roles === 'string' ? payload.roles.split(',') : payload.roles;
    return roles.find(item => item.startsWith("ROLE_"));
}
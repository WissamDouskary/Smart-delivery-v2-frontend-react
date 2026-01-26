import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
    children: ReactNode,
    allowedRoles: string[]
}

const HasAuthority = ({children, allowedRoles}: ProtectedRouteProps) => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole");

    if(!token){
        return <Navigate to={"/auth/login"} replace/>
    }

    if(!allowedRoles.includes(userRole!)){
        return <Navigate to={"/unauthorized"} replace/>
    }
    
    return <>{children}</>;
}

export default HasAuthority;
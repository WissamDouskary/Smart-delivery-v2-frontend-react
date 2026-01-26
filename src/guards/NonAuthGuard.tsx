import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
  children: ReactNode;
};

const IsLoggedIn = ({ children }: ProtectedRouteProps) => {
    const token = localStorage.getItem("token");

    if (token) {
        return <Navigate to="/" />;
    }

    return <>{children}</>;
}

export default IsLoggedIn;
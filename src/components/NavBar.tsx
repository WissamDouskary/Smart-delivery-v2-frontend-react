import { Link, NavLink, useLocation } from "react-router-dom"
import { logout } from "../services/AuthService";

export default function NavBar() {
    const activeRoute = useLocation();
    const isLoginPage: boolean = activeRoute.pathname.includes("auth/login")

    const token = localStorage.getItem("token");
    const isAuthenticated = !!token;

    const canAccess = (roleName: string[]): boolean => {
        const userRole = localStorage.getItem("userRole");
        if(roleName.includes(userRole!)){
            return true;
        }
        return false;
    } 

    return (
        <nav className={isLoginPage ? "hidden" : "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 transition-all duration-300"}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex justify-between items-center h-full">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-300">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-900">
                                Smart <span className="text-blue-600">Delivery</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex md:items-center space-x-1">
                        {canAccess(["Manager", "Sender", "Livreur", "Receiver"]) && 
                        <NavLink to="/colis"
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                }`
                            }>
                            Colis
                        </NavLink>
                        }

                        {canAccess(["Manager"]) && <NavLink to="/admin/users" 
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                }`
                            }>
                            Users
                        </NavLink>}

                        <NavLink to="/profile"
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                }`
                            }>
                            Profil
                        </NavLink>

                        <div className="h-6 w-px bg-gray-200 mx-2"></div>
                        {!isAuthenticated ?
                            <NavLink to="/auth/login"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5">
                                Login
                            </NavLink>
                            : <button
                                onClick={
                                    () => {
                                        logout();
                                        window.location.href = "/auth/login";
                                    }
                                }
                                className="ml-2 p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                                title="Logout"
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>}
                    </div>
                </div>
            </div>
        </nav>
    )
}
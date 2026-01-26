import { Link, NavLink, useLocation } from "react-router-dom"
import { logout } from "../services/AuthService";

export default function NavBar() {
    const activeRoute = useLocation();
    const isAuthPage: boolean = activeRoute.pathname.includes("auth/login") || activeRoute.pathname.includes("auth/register")

    const token = localStorage.getItem("token");
    const isAuthenticated = !!token;

    const canAccess = (roleName: string[]): boolean => {
        const userRole = localStorage.getItem("userRole");
        if (roleName.includes(userRole!)) {
            return true;
        }
        return false;
    }

    return (
        <nav className={isAuthPage ? "hidden" : "fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 h-16 transition-all duration-300"}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex justify-between items-center h-full">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:rotate-6 transition-transform duration-300">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">
                                Smart <span className="text-blue-500">Logi</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex md:items-center space-x-1">
                        {canAccess(["Manager", "Sender", "Livreur", "Receiver"]) &&
                            <NavLink to="/colis"
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-blue-600/10 text-blue-500'
                                        : 'text-slate-400 hover:text-blue-500 hover:bg-blue-600/10'
                                    }`
                                }>
                                Colis
                            </NavLink>
                        }

                        {canAccess(["Manager"]) && <NavLink to="/admin/users"
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-600/10 text-blue-500'
                                    : 'text-slate-400 hover:text-blue-500 hover:bg-blue-600/10'
                                }`
                            }>
                            Users
                        </NavLink>}

                        <NavLink to="/profile"
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-600/10 text-blue-500'
                                    : 'text-slate-400 hover:text-blue-500 hover:bg-blue-600/10'
                                }`
                            }>
                            Profil
                        </NavLink>

                        <div className="h-6 w-px bg-slate-800 mx-2"></div>
                        {!isAuthenticated ?
                            <NavLink to="/auth/login"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all duration-200 transform hover:-translate-y-0.5">
                                Login
                            </NavLink>
                            : <button
                                onClick={
                                    () => {
                                        logout();
                                        window.location.href = "/auth/login";
                                    }
                                }
                                className="ml-2 p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                                title="Logout"
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>}
                    </div>
                </div>
            </div>
        </nav>
    )
}
import { Link } from "react-router-dom";

export default function Unauthorized() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Dark background pattern */}
            <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="max-w-md w-full relative z-10">
                <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-10 border border-slate-800 text-center transform hover:scale-[1.01] transition-transform duration-500">
                    {/* Access Denied Icon */}
                    <div className="mb-8 relative inline-block">
                        <div className="absolute inset-0 bg-red-900/20 rounded-full blur-xl opacity-50 scale-150 animate-pulse"></div>
                        <div className="relative w-24 h-24 bg-red-900/10 rounded-3xl flex items-center justify-center border-2 border-red-900/20 rotate-3">
                            <svg
                                className="w-12 h-12 text-red-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 15v2m0 0v2m0-2h2m-2 0H10m11 3a9 9 0 11-18 0 9 9 0 0118 0zM12 9v2m0 0h.01M12 5a7 7 0 110 14 7 7 0 010-14z"
                                />
                            </svg>
                        </div>
                        <div className="absolute -top-2 -right-2 w-10 h-10 bg-slate-800 rounded-full shadow-lg flex items-center justify-center border border-slate-700">
                            <span className="text-xl">🚫</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                        <h1 className="text-3xl font-black text-white tracking-tight">
                            Access Denied
                        </h1>
                        <p className="text-slate-400 font-medium leading-relaxed">
                            You don't have permission to access this page. Please contact your administrator or try a different account.
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="my-8 flex items-center justify-center gap-3">
                        <div className="h-px bg-slate-800 flex-grow"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Restricted Area</span>
                        <div className="h-px bg-slate-800 flex-grow"></div>
                    </div>

                    {/* Actions */}
                    <div className="grid gap-3">
                        <Link
                            to="/auth/login"
                            className="flex items-center justify-center px-6 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] active:scale-95"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Re-authenticate
                        </Link>
                        <Link
                            to="/"
                            className="flex items-center justify-center px-6 py-4 bg-slate-800 text-slate-300 font-bold rounded-2xl border border-slate-700 hover:border-slate-600 hover:bg-slate-700 transition-all active:scale-95"
                        >
                            Return to Dashboard
                        </Link>
                    </div>
                </div>

                {/* ID Badge Simulation (just for design) */}
                <div className="mt-8 text-center text-xs text-slate-600 font-mono flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    SECURITY_STATUS: 403_FORBIDDEN
                </div>
            </div>
        </div>
    );
}

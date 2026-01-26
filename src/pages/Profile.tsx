export const Profile = () => {
    return (
        <div className="min-h-screen bg-slate-950 pt-24 px-4 sm:px-6 lg:px-8 text-white">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-extrabold tracking-tight">User Management</h1>
                    <p className="text-slate-400 mt-1">Gérer les accès et les comptes utilisateurs</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Total Users</div>
                        <div className="text-3xl font-bold">1,284</div>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Active Roles</div>
                        <div className="text-3xl font-bold">4</div>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">New Requests</div>
                        <div className="text-3xl font-bold text-blue-500">12</div>
                    </div>
                </div>

                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                        <h2 className="font-bold text-lg">Registered Users</h2>
                        <div className="flex gap-2">
                            <input type="text" placeholder="Search..." className="bg-slate-800 border-none rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-slate-500" />
                        </div>
                    </div>
                    <div className="p-12 text-center text-slate-500">
                        <p>Chargement des données...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export const Profile = () => {
    return (
        <div className="min-h-screen bg-slate-50 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">User Management</h1>
                    <p className="text-slate-500 mt-1">Gérer les accès et les comptes utilisateurs</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">Total Users</div>
                        <div className="text-3xl font-bold text-slate-900">1,284</div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">Active Roles</div>
                        <div className="text-3xl font-bold text-slate-900">4</div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">New Requests</div>
                        <div className="text-3xl font-bold text-blue-600">12</div>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h2 className="font-bold text-slate-900">Registered Users</h2>
                        <div className="flex gap-2">
                            <input type="text" placeholder="Search..." className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 placeholder:text-slate-400" />
                        </div>
                    </div>
                    <div className="p-12 text-center text-slate-400">
                        <p>Chargement des données...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
function Colis() {
    return (
        <div className="min-h-screen bg-slate-950 pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Mes Colis</h1>
                        <p className="text-slate-400 mt-1 text-sm uppercase tracking-wider font-semibold">Suivi et Gestion des livraisons</p>
                    </div>
                    <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all transform hover:-translate-y-0.5">
                        Ajouter un Colis
                    </button>
                </div>

                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800 rounded-2xl mb-4">
                        <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Aucun colis trouvé</h3>
                    <p className="text-slate-500 max-w-xs mx-auto">Vous n'avez pas encore de colis dans votre liste. Commencez par en ajouter un.</p>
                </div>
            </div>
        </div>
    );
}

export default Colis;
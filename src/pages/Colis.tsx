import { useEffect, useState } from "react";
import ColisCard from "../components/ColisCard";
import { colis } from "../interfaces/Colis";
import { getAllColis } from "../services/ColisService";
import { toast } from "sonner";
import CustomSpinner from "../components/Spinner";
import CreateIcon from '@mui/icons-material/Create';
import { Link } from "react-router-dom";
import { exportRole } from "../services/JwtService";

function Colis() {
    const [colis, setColis] = useState<colis[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        const fetchColis = async () => {
            try {
                setLoading(true);
                const resp: colis[] = await getAllColis();
                setColis(resp);
                console.log(exportRole())
            }
            catch (error: any) {
                toast.error(error?.error?.message || "Something went wrong!");
            } finally {
                setLoading(false);
            }
        };

        fetchColis();
    }, [])

    return (
        <div className="min-h-screen bg-white pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Mes Colis</h1>
                        <p className="text-slate-500 mt-0.5 text-xs font-medium">Suivi et Gestion des livraisons</p>
                    </div>
                    <Link to="../colis/create" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors flex justify-center items-center gap-2">
                        Ajouter un Colis
                        <CreateIcon fontSize="small" />
                    </Link>
                </div>

                {loading &&
                    <CustomSpinner></CustomSpinner>
                }

                {colis.length > 0 ?
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                        {colis.map((col) => (
                            <ColisCard key={col.id} colis={col}></ColisCard>
                        ))}
                    </div>
                    : <div className="bg-white border border-slate-100 rounded-xl p-8 text-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-50 rounded-lg mb-3">
                            <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Aucun colis trouvé</h3>
                        <p className="text-slate-400 text-xs max-w-xs mx-auto">Vous n'avez pas encore de colis dans votre liste.</p>
                    </div>
                }
            </div>
        </div>
    );
}

export default Colis;
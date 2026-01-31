import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { colis } from '../interfaces/Colis';
import { COLIS_STATUS } from '../interfaces/enums/ColisStatus';
import { COLIS_PRIORITY } from '../interfaces/enums/ColisPriority';
import { getColisById } from '../services/ColisService';
import { getAllLivreurs, assignLivreur, updateColisStatus } from '../services/LivreurService';
import { LivreurModel } from '../interfaces/LivreurModel';
import { exportRole } from '../services/JwtService';
import { toast } from 'sonner';
import { Loader2, Plus, UserCheck, RefreshCw } from 'lucide-react';
import CustomSpinner from '../components/Spinner';
import ProductComponent from '../components/Product';

export default function ColisDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [data, setData] = useState<colis | null>(null);
    const [loading, setLoading] = useState(false);
    const [livreurs, setLivreurs] = useState<LivreurModel[]>([]);
    const [selectedLivreurId, setSelectedLivreurId] = useState('');
    const [isAssigning, setIsAssigning] = useState(false);

    const [statusSelect, setStatusSelect] = useState("");
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

    const currentRole = exportRole();
    const isAdmin = currentRole === "ROLE_Manager" || currentRole === "ROLE_Admin";
    const isLivreur = currentRole === "ROLE_Livreur";

    const fetchColisData = async () => {
        try {
            setLoading(true);
            const resp = await getColisById(id!);
            setData(resp);

            if (isAdmin) {
                const allLivreurs = await getAllLivreurs();
                if (resp.status === COLIS_STATUS.IN_STOCK) {
                    setLivreurs(allLivreurs.filter(l => l.city.nom.toLowerCase().includes("maroc")));
                } else {
                    setLivreurs(allLivreurs.filter(l => l.city.nom.toLowerCase().includes(resp.city.nom.toLowerCase())));
                }
            }
        } catch (error: any) {
            toast.error(error.error?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchColisData();
    }, [id]);

    const handleAssignLivreur = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedLivreurId) {
            toast.error("Please select a livreur");
            return;
        }

        try {
            setIsAssigning(true);
            await assignLivreur(id!, selectedLivreurId);
            toast.success("Livreur assigned successfully!");
            fetchColisData();
        } catch (error: any) {
            toast.error(error.error?.message || "Failed to assign livreur");
        } finally {
            setIsAssigning(false);
        }
    };

    const handleUpdateStatus = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!statusSelect) {
            toast.error("Please select a status");
            return;
        }

        try {
            setIsUpdatingStatus(true);
            await updateColisStatus(id!, statusSelect);
            toast.success("Status updated successfully!");

            if (statusSelect === COLIS_STATUS.IN_STOCK) {
                navigate('/colis');
            } else {
                fetchColisData();
            }
        } catch (error: any) {
            toast.error(error.error?.message || "Failed to update status");
        } finally {
            setIsUpdatingStatus(false);
        }
    };

    const getStatusStyles = (status: COLIS_STATUS) => {
        switch (status) {
            case COLIS_STATUS.LIVRED: return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case COLIS_STATUS.CREATED: return 'bg-amber-50 text-amber-600 border-amber-100';
            case COLIS_STATUS.IN_STOCK: return 'bg-blue-50 text-blue-600 border-blue-100';
            case COLIS_STATUS.COLLECTED: return 'bg-rose-50 text-rose-600 border-rose-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    const getPriorityIcon = (priority: COLIS_PRIORITY) => {
        switch (priority) {
            case COLIS_PRIORITY.URGENT: return 'text-rose-500';
            case COLIS_PRIORITY.NORMALE: return 'text-amber-500';
            case COLIS_PRIORITY.NON_URGENT: return 'text-emerald-500';
            default: return 'text-slate-500';
        }
    };

    const dateFormatter = (date: string) => {
        if (!date) return '';
        const [formattedDate, timePart] = date.split("T");
        const formattedTime = timePart?.split(":").slice(0, 2).join(":") || '';
        return `${formattedDate} ${formattedTime}`;
    }

    if (!data || loading) return <CustomSpinner />;

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <Link to="/colis" className="text-slate-500 hover:text-blue-600 text-sm flex items-center gap-2 mb-2 transition-colors font-medium">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Retour aux colis
                        </Link>
                        <div className="flex items-center gap-4">
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Détails du Colis</h1>
                            <span className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-md uppercase tracking-wider">
                                #{data.id?.substring(0, 8)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${getStatusStyles(data.status)}`}>
                            <div className="w-2 h-2 rounded-full bg-currentColor"></div>
                            <span className="font-bold text-xs uppercase tracking-wider">{data.status.replace('_', ' ')}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between gap-8">
                                <div className="flex-1">
                                    <h2 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-3">Description</h2>
                                    <p className="text-slate-800 text-lg font-bold leading-tight">
                                        {data.description}
                                    </p>
                                </div>
                                <div className="flex gap-10 md:border-l border-slate-100 md:pl-10">
                                    <div>
                                        <h2 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Poids</h2>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-bold text-slate-900">{data.poids}</span>
                                            <span className="text-[10px] text-slate-500 font-bold uppercase">kg</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Priorité</h2>
                                        <div className={`flex items-center gap-2 ${getPriorityIcon(data.priority)}`}>
                                            <div className="w-2 h-2 rounded-full bg-currentColor"></div>
                                            <span className="text-xs font-bold uppercase tracking-tight">{data.priority}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-4 border border-slate-100">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Destination</h3>
                                        <p className="text-slate-800 font-bold text-sm">{data.vileDistination || data.city.nom}</p>
                                    </div>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-4 border border-slate-100">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Articles</h3>
                                        <p className="text-slate-800 font-bold text-sm">{data.colisProducts.length} items inclus</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="text-slate-900 font-bold">Contenu du colis</h3>
                                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                                    {data.colisProducts.length} items
                                </span>
                            </div>
                            <div className="divide-y divide-slate-50">
                                {data.colisProducts.map((product) => (
                                    <ProductComponent key={product.id} product={product} />
                                ))}
                            </div>
                            <div className="p-4 bg-blue-50/30 border-t border-slate-100 flex justify-between items-center">
                                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Valeur Totale Approximative</span>
                                <span className="text-blue-600 font-bold text-lg">
                                    {data.colisProducts.reduce((acc, p) => acc + (p.price * p.quantity), 0).toLocaleString()} MAD
                                </span>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
                            <h3 className="text-slate-900 font-bold text-lg mb-8">Suivi de livraison</h3>
                            <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
                                {data.historiqueLivraisonList.slice().reverse().map((history, idx) => (
                                    <div key={history.id} className="relative pl-10">
                                        <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center ${idx === 0 ? 'bg-blue-600 shadow-sm' : 'bg-slate-200'
                                            }`}>
                                            {idx === 0 && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                        </div>
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div>
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${idx === 0 ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-500 border-slate-100'
                                                    }`}>
                                                    {history.status.replace('_', ' ')}
                                                </span>
                                                <p className="text-slate-900 font-bold text-sm mt-2">{history.comment}</p>
                                            </div>
                                            <span className="text-slate-400 font-medium text-xs whitespace-nowrap">{dateFormatter(history.changementDate)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        {isAdmin && !data.livreur && (
                            <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-sm overflow-hidden relative">
                                <form onSubmit={handleAssignLivreur}>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                                            <UserCheck size={18} />
                                        </div>
                                        <h3 className="text-slate-900 font-bold text-sm uppercase tracking-tight">Affecter un Livreur</h3>
                                    </div>
                                    <div className="space-y-4 relative z-10">
                                        <select
                                            value={selectedLivreurId}
                                            onChange={(e) => setSelectedLivreurId(e.target.value)}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-slate-900 transition-all"
                                        >
                                            <option value="">Sélectionner un livreur...</option>
                                            {livreurs.map(l => (
                                                <option key={l.id} value={l.id}>{l.prenom} {l.nom} ({l.city.nom})</option>
                                            ))}
                                        </select>
                                        <button
                                            type="submit"
                                            disabled={isAssigning || !selectedLivreurId}
                                            className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest disabled:opacity-50"
                                        >
                                            {isAssigning ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
                                            {isAssigning ? 'Affectation...' : 'Assigner au Livreur'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {isLivreur && (
                            <div className="bg-white border-2 border-blue-600 rounded-2xl p-6 shadow-sm overflow-hidden relative">
                                <form onSubmit={handleUpdateStatus}>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                                            <RefreshCw size={18} />
                                        </div>
                                        <h3 className="text-blue-600 font-bold text-sm uppercase tracking-tight">Mettre à Jour le Statut</h3>
                                    </div>
                                    <div className="space-y-4 relative z-10">
                                        <select
                                            value={statusSelect}
                                            onChange={(e) => setStatusSelect(e.target.value)}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                                        >
                                            <option value="" disabled>Sélectionner un Statut...</option>
                                            <option value="CREATED">Created</option>
                                            <option value="COLLECTED">Collected</option>
                                            <option value="IN_STOCK">In Stock</option>
                                            <option value="LIVRED">Livred</option>
                                        </select>
                                        <button
                                            type="submit"
                                            disabled={isUpdatingStatus || !statusSelect}
                                            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest disabled:opacity-50"
                                        >
                                            {isUpdatingStatus ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />}
                                            {isUpdatingStatus ? 'Mise à jour...' : 'Mettre au statut'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
                            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-5">Expéditeur</h3>
                            <div className="relative z-10">
                                <p className="text-slate-900 text-xl font-bold mb-5">{data.sender.prenom} {data.sender.nom}</p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        {data.sender.email}
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        {data.sender.telephone}
                                    </div>
                                    <div className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        {data.sender.adresse}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
                            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-5">Destinataire</h3>
                            <div className="relative z-10">
                                <p className="text-slate-900 text-xl font-bold mb-5">{data.receiver.prenom} {data.receiver.nom}</p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        {data.receiver.email}
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        {data.receiver.telephone}
                                    </div>
                                    <div className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        {data.receiver.adresse}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {data.livreur && (
                            <div className="bg-blue-600 border border-blue-700 rounded-2xl p-6 shadow-md text-white">
                                <h3 className="text-blue-100 text-[10px] font-bold uppercase tracking-wider mb-5">Livreur Assigné</h3>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white font-bold text-lg border border-white/30">
                                        {data.livreur.nom[0]}{data.livreur.prenom[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold">{data.livreur.prenom} {data.livreur.nom}</p>
                                        <p className="text-blue-100 text-xs font-mono">{data.livreur.telephone}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

import React from 'react';
import { colis } from '../interfaces/Colis';
import { Link } from 'react-router-dom';

export default function ColisCard({ colis }: { colis: colis }) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'LIVRED': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
            case 'CREATED': return 'bg-blue-50 text-blue-700 border-blue-100';
            case 'IN_STOCK': return 'bg-slate-50 text-slate-700 border-slate-100';
            case 'COLLECTED': return 'bg-purple-50 text-purple-700 border-purple-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'URGENT': return 'text-red-600';
            case 'NORMALE': return 'text-blue-600';
            case 'NON_URGENT': return 'text-slate-500';
            default: return 'text-slate-500';
        }
    };

    return (
        <div className="group bg-white border border-slate-100 rounded-lg p-4 hover:border-blue-200 transition-all duration-200">
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                        #{colis.id?.substring(0, 8) || 'SD-882'}
                    </span>
                    <div className={`flex items-center gap-1 ${getPriorityIcon(colis.priority)}`}>
                        <div className="w-1 h-1 rounded-full bg-currentColor"></div>
                        <span className="text-[9px] font-black uppercase tracking-tight">{colis.priority || 'NORMAL'}</span>
                    </div>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(colis.status)}`}>
                    {colis.status?.replace('_', ' ') || 'STATUS'}
                </span>
            </div>

            <div className="space-y-2.5">
                <div>
                    <h3 className="text-slate-800 font-bold text-xs line-clamp-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                        {colis.description || 'No description provided'}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5 text-slate-400">
                        <svg className="w-3 h-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-wider">{colis.vileDistination || colis.city?.nom || 'City Not Set'}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                    <div className="flex items-center gap-2.5">
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-xs font-bold text-slate-700">{colis.poids || 0}</span>
                            <span className="text-[9px] text-slate-400 font-bold uppercase">kg</span>
                        </div>
                        <div className="w-px h-2.5 bg-slate-100"></div>
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-xs font-bold text-slate-700">{colis.colisProducts?.length || 0}</span>
                            <span className="text-[9px] text-slate-400 font-bold uppercase">pcs</span>
                        </div>
                    </div>

                    <Link to={`/colis/${colis.id}`} className="p-1.5 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded transition-all">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}

import { productModel } from "../interfaces/ProductModel";

export default function ProductComponent(props: {product: productModel}) {
    return (
        <div key={props.product.id} className="p-4 md:p-6 flex items-center justify-between hover:bg-slate-800/10 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                </div>
                <div>
                    <h4 className="text-white font-bold text-sm tracking-tight">{props.product.nom}</h4>
                    <span className="text-slate-500 text-xs italic">{props.product.category}</span>
                </div>
            </div>
            <div className="flex items-center gap-8 text-right">
                <div className="hidden sm:block">
                    <p className="text-slate-500 text-[10px] font-bold uppercase">Quantité</p>
                    <p className="text-white font-mono">x{props.product.quantity}</p>
                </div>
                <div className="hidden sm:block">
                    <p className="text-slate-500 text-[10px] font-bold uppercase">Prix Unitaire</p>
                    <p className="text-white font-mono">{props.product.price} MAD</p>
                </div>
                <div>
                    <p className="text-slate-500 text-[10px] font-bold uppercase">Poids</p>
                    <p className="text-white font-mono">{props.product.poids} kg</p>
                </div>
            </div>
        </div>
    )
}
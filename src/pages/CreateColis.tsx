import React, { useEffect, useState } from 'react';
import {
    User,
    MapPin,
    Plus,
    Trash2,
    ChevronRight,
    Search,
    ShoppingCart,
    Truck,
    X
} from 'lucide-react';

import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { getAllSenders } from '../services/SenderService';
import { SenderModel } from '../interfaces/SenderModel';
import CustomSpinner from '../components/Spinner';

interface Product {
    id?: number;
    nom: string;
    quantity: number;
    price: number;
    poids: number;
    category?: string;
}

export default function CreateColis() {
    const [sender, setSender] = useState();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(sender)
        toast.success("Delivery launched successfully!");
    };
    
    const [receiverMode, setReceiverMode] = useState<'new' | 'existing'>('existing');
    const [senderMode, setSenderMode] = useState<'existing' | 'new'>('existing');
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [productMode, setProductMode] = useState<'select' | 'new'>('select');
    const [priority, setPriority] = useState<'URGENT' | 'NORMALE' | 'NON_URGENT'>('NORMALE');
    const [senders, setSenders] = useState<SenderModel[]>([]);
    const [loading, setLoading] = useState(false);
    
    const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
    
    const [newProduct, setNewProduct] = useState({
        nom: '',
        category: '',
        price: 0,
        poids: 0
    });

    const getSendersList = async () => {
        try {
            setLoading(true)
            const resp: SenderModel[] = await getAllSenders();
            setSenders(resp);
        } catch (err: any) {
            toast.error(err?.error?.message);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        getSendersList();
    }, [])

    const availableProducts: Product[] = [
        { id: 101, nom: 'Premium Wireless Mouse', price: 29.99, poids: 0.2, category: 'Electronics', quantity: 1 },
        { id: 102, nom: 'Mechanical Keyboard', price: 89.99, poids: 1.1, category: 'Electronics', quantity: 1 },
        { id: 103, nom: 'Leather Messenger Bag', price: 120.00, poids: 1.5, category: 'Fashion', quantity: 1 },
    ];

    const handleAddExistingProduct = (product: Product) => {
        const existing = selectedProducts.find(p => p.id === product.id);
        if (existing) {
            setSelectedProducts(selectedProducts.map(p =>
                p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
            ));
        } else {
            setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }]);
        }
        setIsProductModalOpen(false);
    };

    const handleAddNewProduct = () => {
        if (newProduct.nom && newProduct.price > 0) {
            const productToAdd: Product = {
                nom: newProduct.nom,
                category: newProduct.category,
                price: newProduct.price,
                poids: newProduct.poids,
                quantity: 1
            };
            setSelectedProducts([...selectedProducts, productToAdd]);
            setNewProduct({ nom: '', category: '', price: 0, poids: 0 });
            setIsProductModalOpen(false);
        }
    };

    const updateQuantity = (index: number, delta: number) => {
        const updated = [...selectedProducts];
        if (updated[index].quantity + delta >= 1) {
            updated[index].quantity += delta;
            setSelectedProducts(updated);
        }
    };

    const removeProduct = (index: number) => {
        setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
    };

    const totalPrice = selectedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const totalWeight = selectedProducts.reduce((sum, p) => sum + (p.poids * p.quantity), 0);
    const totalItems = selectedProducts.reduce((sum, p) => sum + p.quantity, 0);

    if(loading) {return <CustomSpinner />}

    return (
        <div className="min-h-screen bg-white pt-20 pb-16">
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            Create Shipment
                        </h1>
                        <p className="text-xs text-slate-500 mt-0.5">Fill in the details to launch a new delivery</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/colis" type="button" className="px-4 py-1.5 text-xs bg-white text-slate-600 border border-slate-200 rounded-md font-bold hover:bg-slate-50 transition-colors">
                            Discard
                        </Link>
                        <button type="submit" className="px-6 py-1.5 text-xs bg-blue-600 text-white rounded-md font-bold hover:bg-blue-700 transition-colors">
                            Launch Delivery
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <section className="bg-white rounded-lg border border-slate-100">
                            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-400">
                                        <User size={18} />
                                    </div>
                                    <h2 className="font-bold text-slate-800 text-sm">Sender</h2>
                                </div>
                                <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => setSenderMode('existing')}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${senderMode === 'existing' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                    >
                                        Existing
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSenderMode('new')}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${senderMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                    >
                                        New
                                    </button>
                                </div>
                            </div>

                            <div className="p-5">
                                {senderMode === 'existing' ? (
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <select name='senderSelect' onChange={(e: any) => setSender(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer text-sm font-medium">
                                            <option value="" disabled selected>Search for a sender...</option>
                                            {senders.map(sender => (
                                                <option key={sender.id} value={sender.id}>{sender.prenom} {sender.nom}</option>
                                            ))
                                            }
                                        </select>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="First Name" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Last Name" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="email" placeholder="Email Address" className="col-span-2 w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Phone Number" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Address" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="bg-white rounded-lg border border-slate-100">
                            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-400">
                                        <Truck size={18} />
                                    </div>
                                    <h2 className="font-bold text-slate-800 text-sm">Receiver</h2>
                                </div>
                                <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => setReceiverMode('existing')}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${receiverMode === 'existing' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                    >
                                        Existing
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setReceiverMode('new')}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${receiverMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                    >
                                        New
                                    </button>
                                </div>
                            </div>

                            <div className="p-5">
                                {receiverMode === 'existing' ? (
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <select className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer text-sm font-medium">
                                            <option value="">Search for a receiver...</option>
                                            <option value="1">Sarah Connor</option>
                                            <option value="2">Mike Wazowski</option>
                                        </select>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="First Name" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Last Name" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="email" placeholder="Email Address" className="col-span-2 w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Phone Number" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                        <input type="text" placeholder="Address" className="w-full px-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm" />
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="bg-white rounded-lg border border-slate-100">
                            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-400">
                                        <ShoppingCart size={18} />
                                    </div>
                                    <h2 className="font-bold text-slate-800 text-sm">Package Content</h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setIsProductModalOpen(true); setProductMode('select'); }}
                                    className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-md hover:bg-slate-800 transition-colors"
                                >
                                    <Plus size={14} /> Add Item
                                </button>
                            </div>

                            <div className="p-5">
                                {selectedProducts.length === 0 ? (
                                    <div className="py-10 flex flex-col items-center justify-center text-slate-300 bg-slate-50/50 rounded-lg border border-dashed border-slate-100">
                                        <ShoppingCart size={32} className="mb-2 opacity-20" />
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">Empty Parcel</p>
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="text-left border-b border-slate-50">
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Product</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Qty</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Weight</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Price</th>
                                                    <th className="pb-3 text-right"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                {selectedProducts.map((p, index) => (
                                                    <tr key={index} className="group transition-colors">
                                                        <td className="py-3">
                                                            <p className="font-bold text-slate-800 text-sm">{p.nom}</p>
                                                            {p.category && <span className="text-[9px] text-blue-500 uppercase font-bold tracking-wider">{p.category}</span>}
                                                        </td>
                                                        <td className="py-3 text-center">
                                                            <div className="inline-flex items-center gap-2 px-2 py-0.5 bg-slate-50 border border-slate-100 rounded">
                                                                <button type="button" onClick={() => updateQuantity(index, -1)} className="text-slate-400 hover:text-slate-600 font-bold">-</button>
                                                                <span className="font-bold text-slate-700 text-xs w-3">{p.quantity}</span>
                                                                <button type="button" onClick={() => updateQuantity(index, 1)} className="text-slate-400 hover:text-slate-600 font-bold">+</button>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 text-right text-slate-500 text-xs font-medium">{(p.poids * p.quantity).toFixed(2)}kg</td>
                                                        <td className="py-3 text-right font-bold text-slate-800 text-sm">${(p.price).toFixed(2)}</td>
                                                        <td className="py-3 text-right">
                                                            <button type="button" onClick={() => removeProduct(index)} className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    <div className="space-y-6">
                        <section className="bg-white rounded-lg border border-slate-100 sticky top-24">
                            <div className="p-4 border-b border-slate-50 bg-slate-50/30">
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-400">
                                        <MapPin size={18} />
                                    </div>
                                    <h2 className="font-bold text-slate-800 text-sm">Shipment Details</h2>
                                </div>
                            </div>

                            <div className="p-5 space-y-5">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Destination City</label>
                                    <select className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none appearance-none cursor-pointer text-sm font-medium">
                                        <option value="">Select destination...</option>
                                        <option value="Casablanca">Casablanca</option>
                                        <option value="Rabat">Rabat</option>
                                        <option value="Marrakech">Marrakech</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Priority</label>
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {(['NON_URGENT', 'NORMALE', 'URGENT'] as const).map(p => (
                                            <button
                                                type="button"
                                                key={p}
                                                onClick={() => setPriority(p)}
                                                className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded border transition-all ${priority === p ? 'bg-slate-900 border-slate-900 text-white shadow-sm' : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'}`}
                                            >
                                                {p === 'NON_URGENT' ? 'Low' : p === 'NORMALE' ? 'Norm' : 'High'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Notes</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Fragile..."
                                        className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none resize-none text-sm font-medium"
                                    ></textarea>
                                </div>

                                <div className="pt-4 border-t border-slate-50 space-y-2.5">
                                    <div className="flex justify-between text-slate-400 text-xs font-semibold">
                                        <span>Items</span>
                                        <span className="text-slate-800 font-bold">{totalItems}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 text-xs font-semibold">
                                        <span>Weight</span>
                                        <span className="text-slate-800 font-bold">{totalWeight.toFixed(2)}kg</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                                        <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">Total</span>
                                        <span className="text-xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 uppercase tracking-wider text-xs mt-2">
                                    Launch delivery <ChevronRight size={14} strokeWidth={3} />
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            </form>

            {isProductModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]" onClick={() => setIsProductModalOpen(false)}></div>
                    <div className="relative bg-white border border-slate-100 rounded-lg w-full max-w-md shadow-2xl overflow-hidden">
                        <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-800">Add Item</h3>
                            <button type="button" onClick={() => setIsProductModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={16} />
                            </button>
                        </div>

                        <div className="p-5 space-y-5">
                            <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setProductMode('select')}
                                    className={`flex-1 py-1.5 rounded font-bold text-[10px] uppercase tracking-wider transition-all ${productMode === 'select' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                >
                                    Inventory
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setProductMode('new')}
                                    className={`flex-1 py-1.5 rounded font-bold text-[10px] uppercase tracking-wider transition-all ${productMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}
                                >
                                    Custom Item
                                </button>
                            </div>

                            {productMode === 'select' ? (
                                <div className="space-y-4">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <input type="text" placeholder="Search product..." className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none text-sm" />
                                    </div>
                                    <div className="max-h-[250px] overflow-y-auto space-y-2 pr-1">
                                        {availableProducts.map(p => (
                                            <div key={p.id} onClick={() => handleAddExistingProduct(p)} className="p-3 bg-white border border-slate-100 rounded-lg flex items-center justify-between hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer group">
                                                <div>
                                                    <p className="font-bold text-slate-800 text-sm">{p.nom}</p>
                                                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">{p.category} • {p.poids}kg</p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-blue-600 text-sm">${p.price}</span>
                                                    <Plus size={14} className="text-slate-300 group-hover:text-blue-600" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="space-y-1">
                                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Designation</label>
                                        <input type="text" value={newProduct.nom} onChange={(e) => setNewProduct({ ...newProduct, nom: e.target.value })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none text-sm" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1">
                                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Category</label>
                                            <input type="text" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none text-sm" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Weight (kg)</label>
                                            <input type="number" value={newProduct.poids} onChange={(e) => setNewProduct({ ...newProduct, poids: parseFloat(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-900 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none text-sm" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Price ($)</label>
                                        <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-blue-600 rounded-lg focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 outline-none font-bold text-base" />
                                    </div>
                                    <button type="button" onClick={handleAddNewProduct} disabled={!newProduct.nom || newProduct.price <= 0} className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 uppercase tracking-widest text-[10px] mt-2">
                                        Add to Shipment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

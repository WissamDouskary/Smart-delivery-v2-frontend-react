import React, { useEffect, useState, useMemo } from 'react';
import {
    User,
    MapPin,
    Plus,
    Trash2,
    ChevronRight,
    Search,
    ShoppingCart,
    Truck,
    X,
    Loader2
} from 'lucide-react';

import { toast } from 'sonner';
import { Link, useNavigate } from 'react-router-dom';
import { getAllSenders } from '../services/SenderService';
import { getAllReceivers } from '../services/ReceiverService';
import { getAllProducts } from '../services/ProductService';
import { getAllCities } from '../services/CityService';
import { saveColis } from '../services/ColisService';
import { exportRole } from '../services/JwtService';
import { SenderModel } from '../interfaces/SenderModel';
import { ReceiverModel } from '../interfaces/ReceiverModel';
import { productModel } from '../interfaces/ProductModel';
import { CityModel } from '../interfaces/CityModel';
import { CreateColisModel, NewReceiverModel, NewSenderModel, NewProductModel, ExistingProductModel } from '../interfaces/CreateColisModel';
import CustomSpinner from '../components/Spinner';

export default function CreateColis() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [receiverMode, setReceiverMode] = useState<'existing' | 'new'>('existing');
    const [senderMode, setSenderMode] = useState<'existing' | 'new'>('existing');
    const [productMode, setProductMode] = useState<'select' | 'new'>('select');
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);

    const [description, setDescription] = useState('');
    const [vileDistination, setVileDistination] = useState('');
    const [priority, setPriority] = useState<'URGENT' | 'NORMALE' | 'NON_URGENT'>('NORMALE');
    const [selectedCityId, setSelectedCityId] = useState('');
    const [selectedSenderId, setSelectedSenderId] = useState('');
    const [selectedReceiverId, setSelectedReceiverId] = useState('');

    const [newSender, setNewSender] = useState<NewSenderModel>({ nom: '', prenom: '', email: '', telephone: '', adresse: '' });
    const [newReceiver, setNewReceiver] = useState<NewReceiverModel>({ nom: '', prenom: '', email: '', telephone: '', adresse: '' });
    const [newProductForm, setNewProductForm] = useState({ nom: '', category: '', price: 0, poids: 0 });

    const [senders, setSenders] = useState<SenderModel[]>([]);
    const [receivers, setReceivers] = useState<ReceiverModel[]>([]);
    const [availableProducts, setAvailableProducts] = useState<productModel[]>([]);
    const [cities, setCities] = useState<CityModel[]>([]);
    const [selectedProducts, setSelectedProducts] = useState<any[]>([]);

    const [productSearch, setProductSearch] = useState('');

    const currentRole = exportRole();
    const isSender = currentRole === "ROLE_Sender";

    useEffect(() => {
        const loadInitialData = async () => {
            setLoading(true);

            if (!isSender) {
                try {
                    const s = await getAllSenders();
                    setSenders(s || []);
                } catch (err) {
                    toast.error("Error getting Senders");
                }
            }

            try {
                const r = await getAllReceivers();
                setReceivers(r || []);
            } catch (err) {
                toast.error("Error getting Receivers");
            }

            try {
                const p = await getAllProducts();
                setAvailableProducts(p || []);
            } catch (err) {
                toast.error("Error getting Products");
            }

            try {
                const c = await getAllCities();
                setCities(c || []);
            } catch (err) {
                toast.error("Error getting Cities");
            }

            setLoading(false);
        };

        loadInitialData();
    }, [isSender]);

    const filteredProducts = useMemo(() => {
        return availableProducts.filter(p => p.nom.toLowerCase().includes(productSearch.toLowerCase()));
    }, [availableProducts, productSearch]);

    const handleAddExistingProduct = (product: productModel) => {
        const list = [...selectedProducts];
        const existing = list.find((p) => p.id === product.id);

        if (existing) {
            existing.quantity++;
            setSelectedProducts(list);
        } else {
            setSelectedProducts([...list, { ...product, quantity: 1 }]);
        }
        setIsProductModalOpen(false);
    };

    const handleAddNewProduct = () => {
        if (newProductForm.nom && newProductForm.price > 0) {
            setSelectedProducts([...selectedProducts, { ...newProductForm, quantity: 1 }]);
            setNewProductForm({ nom: '', category: '', price: 0, poids: 0 });
            setIsProductModalOpen(false);
        }
    };

    const updateQuantity = (index: number, delta: number) => {
        const list = [...selectedProducts];
        if (list[index].quantity + delta >= 1) {
            list[index].quantity += delta;
            setSelectedProducts(list);
        }
    };

    const removeProduct = (index: number) => {
        setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
    };

    const totalWeight = selectedProducts.reduce((sum, p) => sum + (p.poids * p.quantity), 0);
    const totalPrice = selectedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const totalItems = selectedProducts.reduce((sum, p) => sum + p.quantity, 0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedCityId || selectedProducts.length === 0) {
            toast.error("Please select a city and add at least one product.");
            return;
        }

        if (isSubmitting) return;

        const productsPayload = selectedProducts.map(p => {
            if (p.id) {
                return { id: p.id, quantity: p.quantity } as ExistingProductModel;
            } else {
                return {
                    nom: p.nom,
                    category: p.category,
                    poids: p.poids,
                    price: p.price,
                    quantity: p.quantity
                } as NewProductModel;
            }
        });

        const senderPayload = !isSender
            ? (senderMode === 'existing' ? { id: selectedSenderId } : newSender)
            : undefined;

        const payload: CreateColisModel = {
            description,
            vileDistination,
            priority,
            city: { id: selectedCityId },
            sender: senderPayload as any,
            receiver: receiverMode === 'existing' ? { id: selectedReceiverId } : newReceiver,
            products: productsPayload
        };

        try {
            setIsSubmitting(true);
            await saveColis(payload);
            toast.success("Shipment created successfully!");
            navigate('/colis');
        } catch (err: any) {
            toast.error("Failed to create shipment");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading && cities.length === 0 && availableProducts.length === 0) return <CustomSpinner />;

    return (
        <div className="min-h-screen bg-white pt-20 pb-16">
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create Shipment</h1>
                        <p className="text-xs text-slate-500 mt-0.5">Fill in the details to launch a new delivery</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/colis" className="px-4 py-1.5 text-xs bg-white text-slate-600 border border-slate-200 rounded-md font-bold hover:bg-slate-50 transition-colors">Discard</Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-1.5 text-xs bg-blue-600 text-white rounded-md font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                            {isSubmitting ? 'Creating...' : 'Launch Delivery'}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        {!isSender && (
                            <section className="bg-white rounded-lg border border-slate-100">
                                <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-3"><User size={18} className="text-slate-400" /><h2 className="font-bold text-slate-800 text-sm">Sender</h2></div>
                                    <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                        <button type="button" onClick={() => setSenderMode('existing')} className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${senderMode === 'existing' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>Existing</button>
                                        <button type="button" onClick={() => setSenderMode('new')} className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${senderMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>New</button>
                                    </div>
                                </div>
                                <div className="p-5">
                                    {senderMode === 'existing' ? (
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                            <select value={selectedSenderId} onChange={(e) => setSelectedSenderId(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg outline-none text-sm font-medium">
                                                <option value="">Select a sender...</option>
                                                {senders.map(s => <option key={s.id} value={s.id}>{s.prenom} {s.nom}</option>)}
                                            </select>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder="First Name" value={newSender.prenom} onChange={e => setNewSender({ ...newSender, prenom: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                            <input type="text" placeholder="Last Name" value={newSender.nom} onChange={e => setNewSender({ ...newSender, nom: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                            <input type="email" placeholder="Email" value={newSender.email} onChange={e => setNewSender({ ...newSender, email: e.target.value })} className="col-span-2 px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                            <input type="text" placeholder="Phone" value={newSender.telephone} onChange={e => setNewSender({ ...newSender, telephone: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                            <input type="text" placeholder="Address" value={newSender.adresse} onChange={e => setNewSender({ ...newSender, adresse: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}

                        <section className="bg-white rounded-lg border border-slate-100">
                            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-3"><Truck size={18} className="text-slate-400" /><h2 className="font-bold text-slate-800 text-sm">Receiver</h2></div>
                                <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                    <button type="button" onClick={() => setReceiverMode('existing')} className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${receiverMode === 'existing' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>Existing</button>
                                    <button type="button" onClick={() => setReceiverMode('new')} className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${receiverMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>New</button>
                                </div>
                            </div>
                            <div className="p-5">
                                {receiverMode === 'existing' ? (
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <select value={selectedReceiverId} onChange={(e) => setSelectedReceiverId(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg outline-none text-sm font-medium">
                                            <option value="">Select a receiver...</option>
                                            {receivers.map(r => <option key={r.id} value={r.id}>{r.prenom} {r.nom}</option>)}
                                        </select>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="First Name" value={newReceiver.prenom} onChange={e => setNewReceiver({ ...newReceiver, prenom: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                        <input type="text" placeholder="Last Name" value={newReceiver.nom} onChange={e => setNewReceiver({ ...newReceiver, nom: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                        <input type="email" placeholder="Email" value={newReceiver.email} onChange={e => setNewReceiver({ ...newReceiver, email: e.target.value })} className="col-span-2 px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                        <input type="text" placeholder="Phone" value={newReceiver.telephone} onChange={e => setNewReceiver({ ...newReceiver, telephone: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                        <input type="text" placeholder="Address" value={newReceiver.adresse} onChange={e => setNewReceiver({ ...newReceiver, adresse: e.target.value })} className="px-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="bg-white rounded-lg border border-slate-100">
                            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-3"><ShoppingCart size={18} className="text-slate-400" /><h2 className="font-bold text-slate-800 text-sm">Package Content</h2></div>
                                <button type="button" onClick={() => { setIsProductModalOpen(true); setProductMode('select'); }} className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase rounded-md hover:bg-slate-800 transition-colors"><Plus size={14} /> Add Item</button>
                            </div>
                            <div className="p-5">
                                {selectedProducts.length === 0 ? (
                                    <div className="py-10 flex flex-col items-center justify-center text-slate-300 bg-slate-50/50 rounded-lg border border-dashed border-slate-100">
                                        <ShoppingCart size={32} className="mb-2 opacity-20" />
                                        <p className="text-xs font-bold text-slate-400 uppercase">Empty Parcel</p>
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="text-left border-b border-slate-50">
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase">Product</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase text-center">Qty</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase text-right">Weight</th>
                                                    <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase text-right">Price</th>
                                                    <th className="pb-3"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                {selectedProducts.map((p, idx) => (
                                                    <tr key={idx}>
                                                        <td className="py-3"><p className="font-bold text-slate-800">{p.nom}</p></td>
                                                        <td className="py-3 text-center">
                                                            <div className="inline-flex items-center gap-2 px-2 py-0.5 bg-slate-50 border border-slate-100 rounded">
                                                                <button type="button" onClick={() => updateQuantity(idx, -1)} className="text-slate-400">-</button>
                                                                <span className="font-bold text-slate-700 w-3">{p.quantity}</span>
                                                                <button type="button" onClick={() => updateQuantity(idx, 1)} className="text-slate-400">+</button>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 text-right text-slate-500">{(p.poids * p.quantity).toFixed(2)}kg</td>
                                                        <td className="py-3 text-right font-bold text-slate-800">${(p.price * p.quantity).toFixed(2)}</td>
                                                        <td className="py-3 text-right">
                                                            <button type="button" onClick={() => removeProduct(idx)} className="text-slate-300 hover:text-red-500"><Trash2 size={14} /></button>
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
                                <div className="flex items-center gap-3"><MapPin size={18} className="text-slate-400" /><h2 className="font-bold text-slate-800 text-sm">Shipment Details</h2></div>
                            </div>
                            <div className="p-5 space-y-5">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Destination City</label>
                                    <select value={selectedCityId} onChange={e => setSelectedCityId(e.target.value)} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-slate-600 rounded-lg text-sm">
                                        <option value="">Select destination...</option>
                                        {cities.map(c => <option key={c.id} value={c.id}>{c.nom} ({c.codePostal})</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address Detail</label>
                                    <input type="text" value={vileDistination} onChange={e => setVileDistination(e.target.value)} placeholder="Specific address..." className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Priority</label>
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {(['NON_URGENT', 'NORMALE', 'URGENT'] as const).map(p => (
                                            <button key={p} type="button" onClick={() => setPriority(p)} className={`py-1.5 text-[9px] font-bold uppercase rounded border ${priority === p ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-100 bg-white text-slate-400'}`}>
                                                {p === 'NON_URGENT' ? 'Low' : p === 'NORMALE' ? 'Norm' : 'High'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Notes</label>
                                    <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} placeholder="Fragile..." className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm resize-none"></textarea>
                                </div>
                                <div className="pt-4 border-t border-slate-50 space-y-2.5">
                                    <div className="flex justify-between text-slate-400 text-xs font-semibold"><span>Items</span><span className="text-slate-800 font-bold">{totalItems}</span></div>
                                    <div className="flex justify-between text-slate-400 text-xs font-semibold"><span>Weight</span><span className="text-slate-800 font-bold">{totalWeight.toFixed(2)}kg</span></div>
                                    <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                                        <span className="font-bold text-slate-800 text-xs uppercase">Total</span>
                                        <span className="text-xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 uppercase tracking-wider text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <ChevronRight size={14} strokeWidth={3} />}
                                    {isSubmitting ? 'Launching...' : 'Launch delivery'}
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
                            <button type="button" onClick={() => setIsProductModalOpen(false)} className="text-slate-400"><X size={16} /></button>
                        </div>
                        <div className="p-5 space-y-5">
                            <div className="flex p-0.5 bg-slate-50/50 rounded-md border border-slate-100">
                                <button type="button" onClick={() => setProductMode('select')} className={`flex-1 py-1.5 rounded font-bold text-[10px] uppercase ${productMode === 'select' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>Inventory</button>
                                <button type="button" onClick={() => setProductMode('new')} className={`flex-1 py-1.5 rounded font-bold text-[10px] uppercase ${productMode === 'new' ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-400'}`}>Custom Item</button>
                            </div>
                            {productMode === 'select' ? (
                                <div className="space-y-4">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                        <input type="text" placeholder="Search product..." value={productSearch} onChange={e => setProductSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" />
                                    </div>
                                    <div className="max-h-[250px] overflow-y-auto space-y-2 pr-1">
                                        {filteredProducts.map(p => (
                                            <div key={p.id} onClick={() => handleAddExistingProduct(p)} className="p-3 bg-white border border-slate-100 rounded-lg flex items-center justify-between hover:border-blue-200 hover:bg-blue-50/30 cursor-pointer group">
                                                <div><p className="font-bold text-slate-800 text-sm">{p.nom}</p><p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">{p.category} • {p.poids}kg</p></div>
                                                <div className="flex items-center gap-3"><span className="font-bold text-blue-600 text-sm">${p.price}</span><Plus size={14} className="text-slate-300 group-hover:text-blue-600" /></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="space-y-1"><label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Designation</label><input type="text" value={newProductForm.nom} onChange={e => setNewProductForm({ ...newProductForm, nom: e.target.value })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" /></div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1"><label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Category</label><input type="text" value={newProductForm.category} onChange={e => setNewProductForm({ ...newProductForm, category: e.target.value })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" /></div>
                                        <div className="space-y-1"><label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Weight (kg)</label><input type="number" value={newProductForm.poids} onChange={e => setNewProductForm({ ...newProductForm, poids: parseFloat(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 rounded-lg text-sm" /></div>
                                    </div>
                                    <div className="space-y-1"><label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1">Price ($)</label><input type="number" value={newProductForm.price} onChange={e => setNewProductForm({ ...newProductForm, price: parseFloat(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-50/50 border border-slate-100 text-blue-600 rounded-lg font-bold text-base" /></div>
                                    <button type="button" onClick={handleAddNewProduct} className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-lg uppercase tracking-widest text-[10px] mt-2">Add to Shipment</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

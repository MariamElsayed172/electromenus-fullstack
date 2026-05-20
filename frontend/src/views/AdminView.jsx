import React, { useState } from 'react';
import { LayoutDashboard, Package, Plus, Edit2, Trash2, ChevronDown, TrendingUp, ShoppingBag, Users } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const STATUS_OPTIONS = [
    { value: 'preparing', enLabel: 'Preparing', arLabel: 'جاري التجهيز', color: '#fbbf24' },
    { value: 'outForDelivery', enLabel: 'Out for Delivery', arLabel: 'في الطريق', color: '#60a5fa' },
    { value: 'delivered', enLabel: 'Delivered', arLabel: 'تم التوصيل', color: '#34d399' },
];

export default function AdminView() {
    const { products, orders, updateOrderStatus, addProduct, updateProduct, deleteProduct, t, lang } = useApp();
    const [tab, setTab] = useState('orders');
    const [editing, setEditing] = useState(null);

    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

    const handleSaveProduct = async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const prod = {
            nameEn: fd.get('nameEn'), nameAr: fd.get('nameAr'),
            price: Number(fd.get('price')), image: fd.get('image'),
            category: fd.get('category'),
        };

        const targetId = editing.id || editing._id;

        if (targetId) await updateProduct(targetId, prod);
        else await addProduct(prod);
        setEditing(null);
    };

    return (
        <div className="max-w-6xl mx-auto animate-fadeUp">
            <h2 className="font-display font-black text-3xl mb-7" style={{ color: 'var(--text-primary)' }}>
                {t.admin}
            </h2>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
                <StatCard icon={<ShoppingBag size={22} />} label={lang === 'en' ? 'Total Orders' : 'إجمالي الطلبات'} value={orders.length} accent="#f59e0b" />
                <StatCard icon={<TrendingUp size={22} />} label={lang === 'en' ? 'Revenue' : 'الإيرادات'} value={`${totalRevenue} ${t.egp}`} accent="#34d399" />
                <StatCard icon={<Users size={22} />} label={lang === 'en' ? 'Delivered' : 'تم التوصيل'} value={deliveredOrders} accent="#60a5fa" />
            </div>

            {/* Tabs */}
            <div className="flex rounded-xl p-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', width: 'fit-content' }}>
                {[
                    { key: 'orders', icon: <LayoutDashboard size={16} />, label: t.orders },
                    { key: 'products', icon: <Package size={16} />, label: t.products },
                ].map(tb => (
                    <button
                        key={tb.key}
                        onClick={() => setTab(tb.key)}
                        className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
                        style={{
                            background: tab === tb.key ? 'linear-gradient(135deg,#f59e0b,#fb923c)' : 'transparent',
                            color: tab === tb.key ? '#0f0e0d' : 'var(--text-muted)',
                        }}
                    >
                        {tb.icon} {tb.label}
                    </button>
                ))}
            </div>

            {/* Orders table */}
            {tab === 'orders' && (
                <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    {['Order ID', lang === 'en' ? 'Date' : 'التاريخ', lang === 'en' ? 'Items' : 'العناصر', lang === 'en' ? 'Total' : 'المجموع', t.status].map(h => (
                                        <th key={h} className="p-4 text-left text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {orders.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                                            {lang === 'en' ? 'No orders yet.' : 'لا توجد طلبات بعد.'}
                                        </td>
                                    </tr>
                                )}
                                {orders.map((o, i) => (
                                    <tr
                                        key={o.id}
                                        style={{ borderBottom: '1px solid var(--border)', animationDelay: `${i * 0.05}s` }}
                                        className="transition-colors"
                                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <td className="p-4 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                                            #{String(o.id).slice(-8).toUpperCase()}
                                        </td>
                                        <td className="p-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                                            {new Date(o.createdAt || o.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US')}
                                        </td>
                                        <td className="p-4 text-sm" style={{ color: 'var(--text-primary)' }}>
                                            {o.items?.length || 0} {t.items}
                                        </td>
                                        <td className="p-4 font-black" style={{ color: 'var(--accent)' }}>
                                            {o.total} {t.egp}
                                        </td>
                                        <td className="p-4">
                                            <div className="relative inline-block">
                                                <select
                                                    value={o.status}
                                                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                                                    className="appearance-none rounded-xl px-3 py-2 text-xs font-bold pr-7 outline-none cursor-pointer transition-all"
                                                    style={{
                                                        background: 'var(--bg-elevated)',
                                                        border: '1px solid var(--border)',
                                                        color: STATUS_OPTIONS.find(s => s.value === o.status)?.color || 'var(--text-muted)',
                                                    }}
                                                >
                                                    {STATUS_OPTIONS.map(s => (
                                                        <option key={s.value} value={s.value}>
                                                            {lang === 'en' ? s.enLabel : s.arLabel}
                                                        </option>
                                                    ))}
                                                </select>
                                                <ChevronDown size={12} className="absolute top-1/2 -translate-y-1/2 pointer-events-none" style={{ right: '8px', color: 'var(--text-muted)' }} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Products tab */}
            {tab === 'products' && (
                editing ? (
                    <ProductForm editing={editing} onSave={handleSaveProduct} onCancel={() => setEditing(null)} t={t} lang={lang} />
                ) : (
                    <div>
                        <div className="flex justify-end mb-4">
                            <button onClick={() => setEditing({})} className="accent-btn px-4 py-2.5 flex items-center gap-2 text-sm">
                                <Plus size={16} /> {t.add}
                            </button>
                        </div>
                        <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                            <table className="w-full">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                        {[lang === 'en' ? 'Product' : 'المنتج', t.price, ''].map(h => (
                                            <th key={h} className="p-4 text-left text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(p => (
                                        <tr
                                            key={p.id}
                                            style={{ borderBottom: '1px solid var(--border)' }}
                                            className="transition-colors"
                                            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={p.image} className="w-10 h-10 rounded-lg object-cover" style={{ border: '1px solid var(--border)' }} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=80&h=80&fit=crop'; }} />
                                                    <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{lang === 'en' ? p.nameEn : p.nameAr}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 font-bold" style={{ color: 'var(--accent)' }}>{p.price} {t.egp}</td>
                                            <td className="p-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => setEditing(p)} className="p-2 rounded-lg transition-all" style={{ color: 'var(--text-muted)' }} onMouseEnter={e => { e.currentTarget.style.color = '#60a5fa'; e.currentTarget.style.background = 'rgba(96,165,250,0.1)'; }} onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}><Edit2 size={15} /></button>
                                                    <button onClick={() => deleteProduct(p.id || p._id)} className="p-2 rounded-lg transition-all" style={{ color: 'var(--text-muted)' }} onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }} onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}><Trash2 size={15} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            )}
        </div>
    );
}

function StatCard({ icon, label, value, accent }) {
    return (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${accent}1a`, color: accent }}>
                {icon}
            </div>
            <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</p>
                <p className="font-black text-xl" style={{ color: 'var(--text-primary)' }}>{value}</p>
            </div>
        </div>
    );
}

const CATEGORY_OPTIONS = [
    { value: 'burgers', enLabel: 'Burgers', arLabel: 'برجر' },
    { value: 'pizza', enLabel: 'Pizza', arLabel: 'بيتزا' },
    { value: 'pasta', enLabel: 'Pasta', arLabel: 'باستا' },
    { value: 'drinks', enLabel: 'Drinks', arLabel: 'مشروبات' },
    { value: 'desserts', enLabel: 'Desserts', arLabel: 'حلويات' },
];

function ProductForm({ editing, onSave, onCancel, t, lang }) {
    return (
        <div className="max-w-lg mx-auto animate-fadeUp">
            <form onSubmit={onSave} className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <h3 className="font-display font-black text-xl mb-5" style={{ color: 'var(--text-primary)' }}>
                    {editing.id ? t.edit : t.add}
                </h3>
                <div className="space-y-4">
                    <FormField label={t.nameEn} name="nameEn" defaultValue={editing.nameEn} dir="ltr" />
                    <FormField label={t.nameAr} name="nameAr" defaultValue={editing.nameAr} dir="rtl" />
                    <FormField label={t.price} name="price" defaultValue={editing.price} type="number" />
                    <FormField label={t.imageUrl} name="image" defaultValue={editing.image} dir="ltr" />
                    <div>
                        <label className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-muted)' }}>
                            {lang === 'en' ? 'Category' : 'الفئة'}
                        </label>
                        <select name="category" defaultValue={editing.category || ''} className="input-field">
                            <option value="">{lang === 'en' ? '— Select —' : '— اختر —'}</option>
                            {CATEGORY_OPTIONS.map(c => (
                                <option key={c.value} value={c.value}>{lang === 'en' ? c.enLabel : c.arLabel}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex gap-3 mt-6">
                    <button type="submit" className="accent-btn flex-1 py-3 text-sm">{t.save}</button>
                    <button type="button" onClick={onCancel} className="ghost-btn flex-1 py-3 text-sm">{t.cancel}</button>
                </div>
            </form>
        </div>
    );
}

function FormField({ label, name, defaultValue, type = 'text', dir }) {
    return (
        <div>
            <label className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-muted)' }}>{label}</label>
            <input name={name} type={type} defaultValue={defaultValue} required className="input-field" dir={dir} />
        </div>
    );
}
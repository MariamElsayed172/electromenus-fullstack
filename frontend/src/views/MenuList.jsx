import React, { useState, useMemo } from 'react';
import { Search, Plus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const CATEGORIES = [
    { key: 'all', enLabel: 'All', arLabel: 'الكل', emoji: '🍽️' },
    { key: 'burgers', enLabel: 'Burgers', arLabel: 'برجر', emoji: '🍔' },
    { key: 'pizza', enLabel: 'Pizza', arLabel: 'بيتزا', emoji: '🍕' },
    { key: 'pasta', enLabel: 'Pasta', arLabel: 'باستا', emoji: '🍜' },
    { key: 'drinks', enLabel: 'Drinks', arLabel: 'مشروبات', emoji: '🥤' },
    { key: 'desserts', enLabel: 'Desserts', arLabel: 'حلويات', emoji: '🍰' },
];

export default function MenuList() {
    const { products, addToCart, t, lang, user, cart } = useApp();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [addedIds, setAddedIds] = useState(new Set());

    // Infer category from product name when the field isn't set in DB
    const inferCategory = (p) => {
        if (p.category) return p.category.toLowerCase();
        const name = (p.nameEn || '').toLowerCase();
        if (name.includes('burger') || name.includes('beef') || name.includes('chicken sand')) return 'burgers';
        if (name.includes('pizza')) return 'pizza';
        if (name.includes('pasta') || name.includes('noodle') || name.includes('spaghetti')) return 'pasta';
        if (name.includes('drink') || name.includes('juice') || name.includes('cola') || name.includes('water') || name.includes('coffee') || name.includes('tea')) return 'drinks';
        if (name.includes('cake') || name.includes('dessert') || name.includes('sweet') || name.includes('ice cream') || name.includes('brownie')) return 'desserts';
        return 'other';
    };

    const filtered = useMemo(() => {
        return products.filter(p => {
            const name = lang === 'en' ? p.nameEn : p.nameAr;
            const matchSearch = name?.toLowerCase().includes(search.toLowerCase());
            const matchCat = category === 'all' || inferCategory(p) === category;
            return matchSearch && matchCat;
        });
    }, [products, search, category, lang]);

    const handleAdd = (p) => {
        if (!user || user.role !== 'user') {
            alert(lang === 'en' ? 'Please login as a user first.' : 'الرجاء تسجيل الدخول كمستخدم أولاً');
            return;
        }
        addToCart(p);
        setAddedIds(prev => new Set([...prev, p.id]));
        setTimeout(() => setAddedIds(prev => { const next = new Set(prev); next.delete(p.id); return next; }), 1500);
    };

    const inCart = (id) => cart.some(i => i.id === id);

    return (
        <div>
            {/* Search + Filter bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                    <Search size={16} className="absolute top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)', left: lang === 'ar' ? 'auto' : '14px', right: lang === 'ar' ? '14px' : 'auto' }} />
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="input-field"
                        style={{ paddingLeft: lang === 'ar' ? '16px' : '40px', paddingRight: lang === 'ar' ? '40px' : '16px' }}
                    />
                </div>
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-7 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
                {CATEGORIES.map(c => {
                    const active = category === c.key;
                    return (
                        <button
                            key={c.key}
                            onClick={() => setCategory(c.key)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap flex-shrink-0 transition-all duration-200"
                            style={{
                                background: active ? 'linear-gradient(135deg,#f59e0b,#fb923c)' : 'var(--bg-card)',
                                color: active ? '#0f0e0d' : 'var(--text-muted)',
                                border: active ? 'none' : '1px solid var(--border)',
                                transform: active ? 'scale(1.04)' : 'scale(1)',
                            }}
                        >
                            <span>{c.emoji}</span>
                            <span>{lang === 'en' ? c.enLabel : c.arLabel}</span>
                        </button>
                    );
                })}
            </div>

            {/* Product grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
                    <div className="text-5xl mb-4">🔍</div>
                    <p className="text-lg font-medium">{lang === 'en' ? 'No items found' : 'لا توجد نتائج'}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map((p, i) => {
                        const added = addedIds.has(p.id);
                        const qty = cart.find(ci => ci.id === p.id)?.qty || 0;

                        return (
                            <div
                                key={p.id}
                                className="card card-stagger animate-fadeUp group overflow-hidden flex flex-col"
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={p.image}
                                        alt={p.nameEn}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop'; }}
                                    />
                                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,14,13,0.7) 0%, transparent 50%)' }} />
                                    {qty > 0 && (
                                        <div
                                            className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black"
                                            style={{ background: 'linear-gradient(135deg,#f59e0b,#fb923c)', color: '#0f0e0d' }}
                                        >
                                            {qty}
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-4 flex flex-col flex-1">
                                    <h3 className="font-semibold text-base leading-tight mb-1" style={{ color: 'var(--text-primary)' }}>
                                        {lang === 'en' ? p.nameEn : p.nameAr}
                                    </h3>
                                    <p className="text-sm mb-4 mt-auto" style={{ color: 'var(--text-muted)' }}>
                                        <span className="font-black text-lg" style={{ color: 'var(--accent)' }}>{p.price}</span>
                                        {' '}<span className="text-xs">{t.egp}</span>
                                    </p>

                                    <button
                                        onClick={() => handleAdd(p)}
                                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                                        style={{
                                            background: added ? 'rgba(52,211,153,0.15)' : 'var(--bg-elevated)',
                                            color: added ? '#34d399' : 'var(--text-primary)',
                                            border: added ? '1px solid rgba(52,211,153,0.3)' : '1px solid var(--border)',
                                        }}
                                        onMouseEnter={e => { if (!added) { e.currentTarget.style.background = 'linear-gradient(135deg,#f59e0b,#fb923c)'; e.currentTarget.style.color = '#0f0e0d'; e.currentTarget.style.border = 'none'; } }}
                                        onMouseLeave={e => { if (!added) { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.border = '1px solid var(--border)'; } }}
                                    >
                                        {added ? <><Check size={16} /> Added!</> : <><Plus size={16} /> {t.addToCart}</>}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
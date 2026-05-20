import React from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function CartView({ setView }) {
    const { cart, removeFromCart, updateQty, cartTotal, t, lang } = useApp();

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fadeUp">
                <div
                    className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                >
                    <ShoppingBag size={40} style={{ color: 'var(--text-muted)' }} />
                </div>
                <h2 className="font-display font-black text-2xl mb-2" style={{ color: 'var(--text-primary)' }}>{t.emptyCart}</h2>
                <p className="mb-6 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'en' ? 'Add some delicious items to get started.' : 'أضف بعض العناصر اللذيذة للبدء.'}
                </p>
                <button onClick={() => setView('menu')} className="accent-btn px-6 py-3">
                    {lang === 'en' ? '← Browse Menu' : 'تصفح القائمة →'}
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto animate-fadeUp">
            <h2 className="font-display font-black text-3xl mb-7" style={{ color: 'var(--text-primary)' }}>
                {t.cart}
                <span className="text-base font-sans font-normal ms-2" style={{ color: 'var(--text-muted)' }}>
                    ({cart.reduce((s, i) => s + i.qty, 0)} {t.items})
                </span>
            </h2>

            {/* Items */}
            <div className="space-y-3 mb-6">
                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 p-4 rounded-2xl animate-slideIn"
                        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    >
                        <img
                            src={item.image}
                            alt={item.nameEn}
                            className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                            style={{ border: '1px solid var(--border)' }}
                            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'; }}
                        />

                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm leading-tight truncate" style={{ color: 'var(--text-primary)' }}>
                                {lang === 'en' ? item.nameEn : item.nameAr}
                            </p>
                            <p className="font-black mt-0.5" style={{ color: 'var(--accent)' }}>
                                {item.price * item.qty} <span className="text-xs font-medium">{t.egp}</span>
                            </p>
                        </div>

                        {/* Qty controls */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateQty(item.id, item.qty - 1)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                                style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248,113,113,0.15)'; e.currentTarget.style.color = '#f87171'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                            >
                                <Minus size={13} />
                            </button>
                            <span className="w-6 text-center font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{item.qty}</span>
                            <button
                                onClick={() => updateQty(item.id, item.qty + 1)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                                style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-glow)'; e.currentTarget.style.color = 'var(--accent)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                            >
                                <Plus size={13} />
                            </button>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 rounded-lg transition-all ms-1"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>

            {/* Order summary */}
            <div className="rounded-2xl p-5 mb-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="flex justify-between text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                    <span>{t.subtotal}</span>
                    <span>{cartTotal} {t.egp}</span>
                </div>
                <div className="flex justify-between text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                    <span>{lang === 'en' ? 'Delivery' : 'التوصيل'}</span>
                    <span style={{ color: '#34d399' }}>{lang === 'en' ? 'Free' : 'مجانًا'}</span>
                </div>
                <div className="divider my-3" />
                <div className="flex justify-between font-black text-xl">
                    <span style={{ color: 'var(--text-primary)' }}>{t.total}</span>
                    <span style={{ color: 'var(--accent)' }}>{cartTotal} {t.egp}</span>
                </div>
            </div>

            <button
                onClick={() => setView('checkout')}
                className="accent-btn w-full py-4 flex items-center justify-center gap-2 text-base"
            >
                {t.checkout} <ArrowRight size={18} />
            </button>
        </div>
    );
}
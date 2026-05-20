import React, { useState } from 'react';
import { Banknote, CreditCard, CheckCircle, Loader } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function CheckoutView({ setView }) {
    const { placeOrder, t, cart, cartTotal, lang } = useApp();
    const [method, setMethod] = useState('cod');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        await placeOrder({ method });
        setLoading(false);
        setSuccess(true);
        setTimeout(() => setView('track'), 2000);
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fadeUp">
                <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                    style={{ background: 'rgba(52,211,153,0.15)', border: '2px solid #34d399' }}
                >
                    <CheckCircle size={40} color="#34d399" />
                </div>
                <h2 className="font-display font-black text-3xl mb-2" style={{ color: 'var(--text-primary)' }}>{t.orderPlaced}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{t.orderPlacedDesc}</p>
                <div className="mt-4 spinner" />
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto animate-fadeUp">
            <h2 className="font-display font-black text-3xl mb-7" style={{ color: 'var(--text-primary)' }}>{t.checkout}</h2>

            <form onSubmit={handlePlaceOrder}>
                {/* Order summary */}
                <div className="rounded-2xl p-5 mb-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'en' ? 'Order Summary' : 'ملخص الطلب'}
                    </p>
                    <div className="space-y-2 mb-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span style={{ color: 'var(--text-muted)' }}>
                                    {lang === 'en' ? item.nameEn : item.nameAr}
                                    <span className="ms-1" style={{ color: 'var(--accent)' }}>×{item.qty}</span>
                                </span>
                                <span style={{ color: 'var(--text-primary)' }}>{item.price * item.qty} {t.egp}</span>
                            </div>
                        ))}
                    </div>
                    <div className="divider mb-4" />
                    <div className="flex justify-between font-black">
                        <span style={{ color: 'var(--text-primary)' }}>{t.total}</span>
                        <span style={{ color: 'var(--accent)' }}>{cartTotal} {t.egp}</span>
                    </div>
                </div>

                {/* Payment method */}
                <div className="rounded-2xl p-5 mb-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>
                        {t.paymentMethod}
                    </p>
                    <div className="space-y-3">
                        {[
                            { value: 'cod', icon: <Banknote size={20} />, label: t.cod },
                            { value: 'online', icon: <CreditCard size={20} />, label: t.payOnline },
                        ].map(opt => {
                            const active = method === opt.value;
                            return (
                                <label
                                    key={opt.value}
                                    className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all"
                                    style={{
                                        background: active ? 'var(--accent-glow)' : 'var(--bg-elevated)',
                                        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                                    }}
                                >
                                    <input
                                        type="radio" name="payment" value={opt.value}
                                        checked={active} onChange={() => setMethod(opt.value)}
                                        className="sr-only"
                                    />
                                    <span style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}>{opt.icon}</span>
                                    <span className="font-semibold" style={{ color: active ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                        {opt.label}
                                    </span>
                                    {active && (
                                        <span className="ms-auto w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'var(--accent)' }}>
                                            <CheckCircle size={12} color="#0f0e0d" />
                                        </span>
                                    )}
                                </label>
                            );
                        })}
                    </div>

                    {method === 'online' && (
                        <div className="mt-4 space-y-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                            <input type="text" placeholder={t.cardNumber} required className="input-field" maxLength={19} />
                            <div className="grid grid-cols-2 gap-3">
                                <input type="text" placeholder={t.expiry} required className="input-field" maxLength={5} />
                                <input type="text" placeholder={t.cvv} required className="input-field" maxLength={4} />
                            </div>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="accent-btn w-full py-4 flex items-center justify-center gap-2 text-base"
                >
                    {loading
                        ? <Loader size={20} className="animate-spin" />
                        : <>{t.placeOrder} — {cartTotal} {t.egp}</>
                    }
                </button>
            </form>
        </div>
    );
}
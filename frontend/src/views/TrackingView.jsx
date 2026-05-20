import React from 'react';
import { Package, ChefHat, Truck, CheckCircle, ClipboardList } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const STEPS = [
    { key: 'preparing', icon: ChefHat, enLabel: 'Preparing', arLabel: 'جاري التجهيز' },
    { key: 'outForDelivery', icon: Truck, enLabel: 'Out for Delivery', arLabel: 'في الطريق' },
    { key: 'delivered', icon: CheckCircle, enLabel: 'Delivered', arLabel: 'تم التوصيل' },
];

function StatusStepper({ status, lang }) {
    const currentIdx = STEPS.findIndex(s => s.key === status);
    return (
        <div className="flex items-center gap-0 mt-4">
            {STEPS.map((step, i) => {
                const done = i <= currentIdx;
                const current = i === currentIdx;
                const Icon = step.icon;
                return (
                    <React.Fragment key={step.key}>
                        <div className="flex flex-col items-center">
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                                style={{
                                    background: done ? 'linear-gradient(135deg,#f59e0b,#fb923c)' : 'var(--bg-elevated)',
                                    border: current ? '2px solid var(--accent)' : '2px solid var(--border)',
                                    boxShadow: current ? '0 0 12px var(--accent-glow)' : 'none',
                                }}
                            >
                                <Icon size={16} color={done ? '#0f0e0d' : 'var(--text-muted)'} />
                            </div>
                            <span className="text-[10px] font-semibold mt-1 text-center w-16" style={{ color: done ? 'var(--accent)' : 'var(--text-muted)' }}>
                                {lang === 'en' ? step.enLabel : step.arLabel}
                            </span>
                        </div>
                        {i < STEPS.length - 1 && (
                            <div
                                className="flex-1 h-0.5 mb-5 mx-1 transition-all"
                                style={{ background: i < currentIdx ? 'linear-gradient(90deg,#f59e0b,#fb923c)' : 'var(--border)' }}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}

export default function TrackingView({ setView }) {
    const { orders, t, lang } = useApp();

    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fadeUp">
                <div className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <ClipboardList size={40} style={{ color: 'var(--text-muted)' }} />
                </div>
                <h2 className="font-display font-black text-2xl mb-2" style={{ color: 'var(--text-primary)' }}>{t.noOrders}</h2>
                <p className="text-sm max-w-xs" style={{ color: 'var(--text-muted)' }}>{t.noOrdersDesc}</p>
                <button onClick={() => setView('menu')} className="accent-btn mt-6 px-6 py-3">
                    {lang === 'en' ? '← Browse Menu' : 'تصفح القائمة →'}
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto animate-fadeUp">
            <h2 className="font-display font-black text-3xl mb-7" style={{ color: 'var(--text-primary)' }}>{t.track}</h2>
            <div className="space-y-4">
                {orders.map((order, i) => (
                    <div
                        key={order.id}
                        className="rounded-2xl p-5 animate-fadeUp"
                        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', animationDelay: `${i * 0.08}s` }}
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4 mb-1">
                            <div>
                                <p className="font-mono text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                                    #{String(order.id).slice(-8).toUpperCase()}
                                </p>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                    {new Date(order.createdAt || order.date).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-xl" style={{ color: 'var(--accent)' }}>{order.total} {t.egp}</p>
                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                    {order.items?.length} {t.items} •{' '}
                                    {order.payment?.method === 'cod' ? t.cod : t.payOnline}
                                </p>
                            </div>
                        </div>

                        {/* Stepper */}
                        <StatusStepper status={order.status} lang={lang} />
                    </div>
                ))}
            </div>
        </div>
    );
}
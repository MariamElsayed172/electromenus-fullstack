import React from 'react';
import { useApp } from '../context/AppContext.jsx';

export default function Hero({ setView }) {
    const { t, user, lang } = useApp();

    return (
        <div className="relative overflow-hidden rounded-3xl mb-10" style={{ minHeight: 260 }}>
            {/* Background gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(135deg, #1a0e00 0%, #2d1a00 40%, #1a1200 100%)',
                }}
            />
            {/* Radial glow */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(245,158,11,0.18) 0%, transparent 70%)',
                }}
            />
            {/* Grid lines */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
                }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-12">
                <div className="text-center md:text-left">
                    {user && (
                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--accent)' }}>
                            👋 {t.welcomeBack}, {user.name?.split(' ')[0]}
                        </p>
                    )}
                    <h1 className="font-display font-black text-4xl md:text-5xl leading-tight mb-3" style={{ color: 'var(--text-primary)' }}>
                        {lang === 'en'
                            ? <>Crafted with <span className="shimmer-text">passion</span>,<br />delivered with care.</>
                            : <><span className="shimmer-text">شغف</span> في الطهي،<br />سرعة في التوصيل.</>
                        }
                    </h1>
                    <p className="text-base mb-6" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'en' ? 'Order fresh food, track in real-time.' : 'اطلب طعامًا طازجًا وتابع طلبك لحظة بلحظة.'}
                    </p>
                    {!user && (
                        <button onClick={() => setView('login')} className="accent-btn px-6 py-3 text-sm">
                            {lang === 'en' ? 'Get Started →' : '← ابدأ الآن'}
                        </button>
                    )}
                </div>

                {/* Floating food emoji decoration */}
                <div className="hidden md:flex items-center justify-center relative w-48 h-48 flex-shrink-0">
                    <div className="text-7xl" style={{ filter: 'drop-shadow(0 0 32px rgba(245,158,11,0.4))' }}>🍔</div>
                    <div className="absolute top-4 right-4 text-3xl" style={{ animation: 'fadeUp 1s ease 0.2s both', opacity: 0 }}>🍕</div>
                    <div className="absolute bottom-4 left-2 text-3xl" style={{ animation: 'fadeUp 1s ease 0.4s both', opacity: 0 }}>🍜</div>
                </div>
            </div>
        </div>
    );
}
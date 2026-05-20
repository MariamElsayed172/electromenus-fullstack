import React, { useState, useEffect } from 'react';
import { ShoppingBag, LogOut, Globe, ChefHat, LayoutDashboard, ClipboardList, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function Navbar({ setView, currentView }) {
    const { user, logout, lang, setLang, t, cartCount } = useApp();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const nav = (v) => { setView(v); setMobileOpen(false); };

    return (
        <>
            <nav
                className="sticky top-0 z-50 transition-all duration-300"
                style={{
                    background: scrolled ? 'rgba(15,14,13,0.95)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
                }}
            >
                <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => nav('menu')}
                        className="flex items-center gap-2.5 group"
                    >
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f59e0b,#fb923c)' }}>
                            <ChefHat size={20} color="#0f0e0d" strokeWidth={2.5} />
                        </div>
                        <span className="font-display font-black text-xl tracking-tight" style={{ color: 'var(--text-primary)' }}>
                            Electro<span style={{ color: 'var(--accent)' }}>Menus</span>
                        </span>
                    </button>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Language toggle */}
                        <button
                            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-glow)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                        >
                            <Globe size={16} />
                            <span>{lang === 'en' ? 'عربي' : 'English'}</span>
                        </button>

                        {!user ? (
                            <button onClick={() => nav('login')} className="accent-btn px-5 py-2 text-sm">
                                {t.login}
                            </button>
                        ) : (
                            <div className="flex items-center gap-1">
                                <span className="hidden sm:flex items-center gap-1.5 text-sm px-2" style={{ color: 'var(--text-muted)' }}>
                                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
                                        {user.name?.charAt(0).toUpperCase()}
                                    </span>
                                    <span>{user.name?.split(' ')[0]}</span>
                                </span>

                                {user.role === 'admin' ? (
                                    <NavBtn active={currentView === 'admin'} onClick={() => nav('admin')} icon={<LayoutDashboard size={16} />} label={t.admin} />
                                ) : (
                                    <>
                                        <NavBtn active={currentView === 'track'} onClick={() => nav('track')} icon={<ClipboardList size={16} />} label={t.track} />
                                        <button
                                            onClick={() => nav('cart')}
                                            className="relative ml-1 p-2.5 rounded-xl transition-all"
                                            style={{ background: currentView === 'cart' ? 'var(--accent-glow)' : 'var(--bg-elevated)', color: currentView === 'cart' ? 'var(--accent)' : 'var(--text-muted)' }}
                                        >
                                            <ShoppingBag size={19} />
                                            {cartCount > 0 && (
                                                <span
                                                    className="cart-pulse absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center"
                                                    style={{ background: 'linear-gradient(135deg,#f59e0b,#fb923c)', color: '#0f0e0d' }}
                                                >
                                                    {cartCount}
                                                </span>
                                            )}
                                        </button>
                                    </>
                                )}

                                <button
                                    onClick={() => { logout(); nav('menu'); }}
                                    className="ml-1 p-2.5 rounded-xl transition-all"
                                    style={{ color: 'var(--text-muted)' }}
                                    onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                                    title={t.logout}
                                >
                                    <LogOut size={17} />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden p-2 rounded-lg"
                        style={{ color: 'var(--text-muted)' }}
                        onClick={() => setMobileOpen(o => !o)}
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div
                    className="md:hidden fixed inset-0 z-40 flex flex-col pt-16 animate-fadeIn"
                    style={{ background: 'rgba(15,14,13,0.98)', backdropFilter: 'blur(20px)' }}
                >
                    <div className="flex flex-col gap-2 p-5">
                        <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="flex items-center gap-3 p-4 rounded-xl text-left" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
                            <Globe size={18} style={{ color: 'var(--accent)' }} />
                            {lang === 'en' ? 'عربي' : 'English'}
                        </button>
                        {!user ? (
                            <button onClick={() => nav('login')} className="accent-btn p-4 text-center">{t.login}</button>
                        ) : (
                            <>
                                {user.role === 'admin'
                                    ? <MobileNavBtn onClick={() => nav('admin')} icon={<LayoutDashboard size={18} />} label={t.admin} />
                                    : <>
                                        <MobileNavBtn onClick={() => nav('track')} icon={<ClipboardList size={18} />} label={t.track} />
                                        <MobileNavBtn onClick={() => nav('cart')} icon={<ShoppingBag size={18} />} label={`${t.cart}${cartCount > 0 ? ` (${cartCount})` : ''}`} />
                                    </>
                                }
                                <button onClick={() => { logout(); nav('menu'); }} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}>
                                    <LogOut size={18} /> {t.logout}
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

function NavBtn({ active, onClick, icon, label }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
                background: active ? 'var(--accent-glow)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--text-muted)',
            }}
            onMouseEnter={e => { if (!active) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-elevated)'; } }}
            onMouseLeave={e => { if (!active) { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; } }}
        >
            {icon} {label}
        </button>
    );
}

function MobileNavBtn({ onClick, icon, label }) {
    return (
        <button onClick={onClick} className="flex items-center gap-3 p-4 rounded-xl text-left" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--accent)' }}>{icon}</span>
            {label}
        </button>
    );
}
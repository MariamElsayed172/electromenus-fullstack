import React, { useState } from 'react';
import { ChefHat, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function LoginView({ setView }) {
    const { login, signup, t, lang } = useApp();
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setLoading(true);
        const fd = new FormData(e.target);
        const email = fd.get('email'), password = fd.get('password');

        if (isLogin) {
            const res = await login(email, password);
            if (res.success) setView(res.role === 'admin' ? 'admin' : 'menu');
            else setError(t.invalidCreds);
        } else {
            const name = fd.get('name');
            const res = await signup(name, email, password);
            if (res.success) setView('menu');
            else setError(t[res.message] || t.invalidCreds);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md animate-fadeUp">

                {/* Card */}
                <div
                    className="rounded-3xl p-8 relative overflow-hidden"
                    style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
                    }}
                >
                    {/* Top glow */}
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 rounded-full"
                        style={{ background: 'linear-gradient(90deg,transparent,var(--accent),transparent)' }}
                    />

                    {/* Logo */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg,#f59e0b,#fb923c)' }}>
                            <ChefHat size={28} color="#0f0e0d" strokeWidth={2.5} />
                        </div>
                        <h1 className="font-display font-black text-2xl" style={{ color: 'var(--text-primary)' }}>
                            {isLogin ? t.login : t.signup}
                        </h1>
                        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                            {isLogin
                                ? (lang === 'en' ? 'Welcome back to ElectroEats' : 'أهلاً بعودتك إلى إليكترو إيتس')
                                : (lang === 'en' ? 'Create your account' : 'أنشئ حسابك الجديد')}
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-5 p-3 rounded-xl text-sm font-medium text-center" style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '1px solid rgba(248,113,113,0.2)' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <InputField icon={<User size={16} />} name="name" type="text" placeholder={t.name} required lang={lang} />
                        )}
                        <InputField icon={<Mail size={16} />} name="email" type="email" placeholder={t.email} required lang={lang} dir="ltr" />
                        <InputField icon={<Lock size={16} />} name="password" type="password" placeholder={t.password} required lang={lang} dir="ltr" />

                        <button
                            type="submit"
                            disabled={loading}
                            className="accent-btn w-full py-3.5 flex items-center justify-center gap-2 text-base mt-2"
                        >
                            {loading
                                ? <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                                : <>{isLogin ? t.login : t.signup} <ArrowRight size={16} /></>
                            }
                        </button>
                    </form>

                    {/* Switch mode */}
                    <div className="mt-5 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                        {isLogin ? t.dontHaveAccount : t.alreadyHaveAccount}{' '}
                        <button
                            onClick={() => { setIsLogin(!isLogin); setError(''); }}
                            className="font-bold transition-colors"
                            style={{ color: 'var(--accent)' }}
                        >
                            {isLogin ? t.signup : t.login}
                        </button>
                    </div>

                    {/* Demo credentials */}
                    {isLogin && (
                        <div className="mt-6 rounded-xl p-4 text-xs" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                            <p className="font-bold mb-2" style={{ color: 'var(--text-muted)' }}>
                                {lang === 'en' ? '🔑 Demo Accounts' : '🔑 حسابات تجريبية'}
                            </p>
                            <div className="space-y-1" style={{ color: 'var(--text-muted)' }}>
                                <DemoRow label="Admin" email="admin@electro.pi" pass="admin" onUse={e => { document.querySelector('[name=email]').value = 'admin@electro.pi'; document.querySelector('[name=password]').value = 'admin'; }} />
                                <DemoRow label="User" email="user@electro.pi" pass="user" onUse={e => { document.querySelector('[name=email]').value = 'user@electro.pi'; document.querySelector('[name=password]').value = 'user'; }} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function InputField({ icon, name, type, placeholder, required, lang, dir }) {
    const isRtl = lang === 'ar';
    return (
        <div className="relative">
            <span
                className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                    [isRtl ? 'right' : 'left']: '14px',
                    color: 'var(--text-muted)',
                }}
            >
                {icon}
            </span>
            <input
                name={name} type={type} placeholder={placeholder} required={required}
                dir={dir || (isRtl ? 'rtl' : 'ltr')}
                className="input-field"
                style={{ paddingLeft: isRtl ? '16px' : '42px', paddingRight: isRtl ? '42px' : '16px' }}
            />
        </div>
    );
}

function DemoRow({ label, email, pass }) {
    return (
        <div className="flex items-center gap-2">
            <span className="font-semibold w-10" style={{ color: 'var(--accent)' }}>{label}:</span>
            <code className="px-1.5 py-0.5 rounded text-[11px]" style={{ background: 'var(--bg-base)' }}>{email}</code>
            <span>/</span>
            <code className="px-1.5 py-0.5 rounded text-[11px]" style={{ background: 'var(--bg-base)' }}>{pass}</code>
        </div>
    );
}
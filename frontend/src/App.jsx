import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MenuList from './views/MenuList.jsx';
import LoginView from './views/LoginView.jsx';
import CartView from './views/CartView.jsx';
import CheckoutView from './views/CheckoutView.jsx';
import TrackingView from './views/TrackingView.jsx';
import AdminView from './views/AdminView.jsx';

function InnerApp() {
  const [view, setView] = useState('menu');
  const { user } = useApp();

  useEffect(() => {
    if (view === 'admin' && user?.role !== 'admin') setView('menu');
    if (['cart', 'track', 'checkout'].includes(view) && user?.role !== 'user') setView('login');
  }, [view, user]);

  return (
    <>
      <Navbar setView={setView} currentView={view} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'menu' && <><Hero setView={setView} /><MenuList /></>}
        {view === 'login' && <LoginView setView={setView} />}
        {view === 'cart' && <CartView setView={setView} />}
        {view === 'checkout' && <CheckoutView setView={setView} />}
        {view === 'track' && <TrackingView setView={setView} />}
        {view === 'admin' && <AdminView />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <InnerApp />
    </AppProvider>
  );
}
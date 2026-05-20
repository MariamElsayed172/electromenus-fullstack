import React, { createContext, useContext, useState, useEffect } from 'react';

const dict = {
    en: {
        title: "ElectroEats", menu: "Menu", cart: "Cart", login: "Login", logout: "Logout",
        admin: "Dashboard", track: "My Orders", addToCart: "Add to Cart", price: "Price", egp: "EGP",
        checkout: "Checkout", total: "Total", payOnline: "Pay Online", cod: "Cash on Delivery",
        placeOrder: "Place Order", status: "Status", orders: "Orders", products: "Products",
        add: "Add Product", edit: "Edit", delete: "Delete", save: "Save", cancel: "Cancel",
        emptyCart: "Your cart is empty.", nameEn: "Name (English)", nameAr: "Name (Arabic)",
        imageUrl: "Image URL", preparing: "Preparing", outForDelivery: "Out for Delivery",
        delivered: "Delivered", paymentMethod: "Payment Method", cardNumber: "Card Number",
        expiry: "Expiry Date", cvv: "CVV", email: "Email", password: "Password",
        name: "Full Name", signup: "Sign Up", dontHaveAccount: "Don't have an account?",
        alreadyHaveAccount: "Already have an account?", invalidCreds: "Invalid email or password",
        emailExists: "Email already registered", allItems: "All", orderDate: "Order Date",
        items: "items", paymentVia: "via", searchPlaceholder: "Search menu...",
        welcomeBack: "Welcome back", noOrders: "No orders yet",
        noOrdersDesc: "Your order history will appear here once you place your first order.",
        orderPlaced: "Order Placed!", orderPlacedDesc: "We're preparing your food right now.",
        quantity: "Qty", itemTotal: "Item Total", subtotal: "Subtotal",
        category: "Category", categoryAll: "All", burgers: "Burgers", pizza: "Pizza",
        pasta: "Pasta", drinks: "Drinks", desserts: "Desserts",
    },
    ar: {
        title: "إليكترو إيتس", menu: "القائمة", cart: "السلة", login: "تسجيل الدخول",
        logout: "خروج", admin: "لوحة التحكم", track: "طلباتي", addToCart: "أضف للسلة",
        price: "السعر", egp: "جنيه", checkout: "إتمام الطلب", total: "المجموع",
        payOnline: "دفع إلكتروني", cod: "الدفع عند الاستلام", placeOrder: "تأكيد الطلب",
        status: "الحالة", orders: "الطلبات", products: "المنتجات", add: "إضافة منتج",
        edit: "تعديل", delete: "حذف", save: "حفظ", cancel: "إلغاء",
        emptyCart: "السلة فارغة.", nameEn: "الاسم (إنجليزي)", nameAr: "الاسم (عربي)",
        imageUrl: "رابط الصورة", preparing: "جاري التجهيز", outForDelivery: "في الطريق",
        delivered: "تم التوصيل", paymentMethod: "طريقة الدفع", cardNumber: "رقم البطاقة",
        expiry: "تاريخ الانتهاء", cvv: "الرقم السري", email: "البريد الإلكتروني",
        password: "كلمة المرور", name: "الاسم الكامل", signup: "إنشاء حساب",
        dontHaveAccount: "ليس لديك حساب؟", alreadyHaveAccount: "لديك حساب بالفعل؟",
        invalidCreds: "البريد أو كلمة المرور غير صحيحة", emailExists: "هذا البريد مسجل بالفعل",
        allItems: "الكل", orderDate: "تاريخ الطلب", items: "عناصر", paymentVia: "عبر",
        searchPlaceholder: "ابحث في القائمة...", welcomeBack: "أهلاً بعودتك",
        noOrders: "لا توجد طلبات بعد",
        noOrdersDesc: "سيظهر سجل طلباتك هنا بمجرد تقديم طلبك الأول.",
        orderPlaced: "تم تقديم الطلب!", orderPlacedDesc: "نحن نجهز طعامك الآن.",
        quantity: "الكمية", itemTotal: "إجمالي العنصر", subtotal: "المجموع الفرعي",
        category: "الفئة", categoryAll: "الكل", burgers: "برجر", pizza: "بيتزا",
        pasta: "باستا", drinks: "مشروبات", desserts: "حلويات",
    }
};

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

const API_URL = 'http://localhost:5000/api';

export function AppProvider({ children }) {
    const [lang, setLang] = useState('en');
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('electroUser');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);

    const t = dict[lang];
    const isRtl = lang === 'ar';

    useEffect(() => {
        fetch(`${API_URL}/products`)
            .then(r => r.json()).then(setProducts).catch(console.error);
    }, []);

    useEffect(() => {
        if (user?.token) {
            fetch(`${API_URL}/orders`, { headers: { Authorization: `Bearer ${user.token}` } })
                .then(r => r.json()).then(setOrders).catch(console.error);
        } else {
            setOrders([]);
        }
    }, [user]);

    const login = async (email, password) => {
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (data.success) {
                const userData = { role: data.role, name: data.name, token: data.token };
                setUser(userData);
                // 2. Save to LocalStorage on successful login
                localStorage.setItem('electroUser', JSON.stringify(userData));
            }
            return data;
        } catch (err) {
            return { success: false, message: 'Server Error' };
        }
    };

    const signup = async (name, email, password) => {
        try {
            const res = await fetch(`${API_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();
            if (data.success) {
                const userData = { role: data.role, name: data.name, token: data.token };
                setUser(userData);
                // 3. Save to LocalStorage on successful signup
                localStorage.setItem('electroUser', JSON.stringify(userData));
            }
            return data;
        } catch (err) {
            return { success: false, message: 'Server Error' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('electroUser');
    };

    // Cart helpers — support quantity
    const addToCart = (product) => {
        setCart(prev => {
            const idx = prev.findIndex(i => i.id === product.id);
            if (idx >= 0) {
                const updated = [...prev];
                updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
                return updated;
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };
    const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
    const updateQty = (id, qty) => {
        if (qty < 1) return removeFromCart(id);
        setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
    };
    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    const placeOrder = async (paymentDetails) => {
        const orderData = { items: cart, payment: paymentDetails, total: cartTotal };
        const res = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
            body: JSON.stringify(orderData)
        });
        const newOrder = await res.json();
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
        return newOrder;
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
            body: JSON.stringify({ status: newStatus })
        });
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    };

    const addProduct = async (prod) => {
        const res = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(prod)
        });

        if (res.ok) {
            const newProd = await res.json();
            setProducts(prev => [...prev, newProd]);
        } else {
            alert("Not authorized to add products.");
        }
    };

    const updateProduct = async (id, updatedProd) => {
        const res = await fetch(`${API_URL}/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(updatedProd)
        });

        if (res.ok) {
            const savedProd = await res.json();
            setProducts(prev => prev.map(p => p.id === id ? savedProd : p));
        }
    };

    const deleteProduct = async (id) => {
        const res = await fetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${user?.token}` }
        });

        if (res.ok) {
            setProducts(prev => prev.filter(p => p.id !== id));
        } else {
            alert("Not authorized to delete products.");
        }
    };

    return (
        <AppContext.Provider value={{
            lang, setLang, t, isRtl,
            user, login, signup, logout,
            products, addProduct, updateProduct, deleteProduct,
            cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
            orders, placeOrder, updateOrderStatus,
        }}>
            <div
                dir={isRtl ? 'rtl' : 'ltr'}
                className={`min-h-screen ${isRtl ? 'font-arabic' : 'font-sans'}`}
                style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}
            >
                {children}
            </div>
        </AppContext.Provider>
    );
}
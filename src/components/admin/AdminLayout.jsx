import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Dynamic Navigation Config Source
    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard' },
        { name: 'Add Product', path: '/admin/addproduct' },
        { name: 'User', path: '/admin/user' },
        { name: 'Inventory Manager', path: '/admin/inventorymanager' },
        { name: 'Orders', path: '/admin/orders' },
    ];

    return (
        <div className="flex min-h-screen bg-white font-sans overflow-x-hidden">

            {/* --- GLOBAL APP TOAST CONTAINER --- */}
            {/* Target space for portal extensions like dynamic notification toasts */}
            <div id="admin-toast-portal" className="fixed bottom-0 right-0 z-50 pointer-events-none" />

            {/* --- FIXED TOP NAVIGATION BAR --- */}
            <header className="fixed top-0 left-0 right-0 w-full bg-white border-b border-gray-100 px-6 sm:px-8 flex items-center justify-between z-30 h-16">
                <div className="flex items-center gap-4">
                    <h1 className="text-[13px] font-bold tracking-[0.3em] uppercase text-gray-900">
                        Zentryx Hub
                    </h1>
                    <span className="hidden sm:inline-block text-[8px] tracking-widest uppercase bg-gray-50 text-gray-400 px-2 py-0.5 font-medium rounded-sm">
                        ADMIN
                    </span>
                </div>

                {/* Menu Trigger Button */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="text-gray-500 hover:text-black focus:outline-none p-2 transition-colors cursor-pointer"
                    aria-label="Open Management Console Navigation"
                >
                    <FontAwesomeIcon icon={faBars} className="text-[15px]" />
                </button>
            </header>

            {/* --- BACKDROP OVERLAY FOR DRAWER --- */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40 transition-all duration-300 animate-in fade-in"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* --- SLIDE-IN DRAWER NAVIGATION CONSOLE --- */}
            <aside className={`
                fixed inset-y-0 right-0 z-50 w-72 bg-white border-l border-gray-100 p-8 flex flex-col justify-between
                transform transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
                ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <div>
                    {/* Drawer Controller Node */}
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
                            Control Node
                        </h2>
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="text-gray-400 hover:text-black transition-colors cursor-pointer p-1"
                        >
                            <FontAwesomeIcon icon={faXmark} className="text-[16px]" />
                        </button>
                    </div>

                    {/* Nav Target Hub */}
                    <nav className="flex flex-col gap-6 text-[11px] uppercase tracking-[0.2em] text-gray-500">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`transition-all duration-300 border-b pb-1 w-fit block relative hover:text-black ${isActive
                                        ? 'text-black font-bold border-black'
                                        : 'border-transparent'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer Section Inside Drawer */}
                <div className="border-t border-gray-100 pt-4 mt-auto">
                    <p className="text-[8px] tracking-widest text-gray-400 uppercase">
                        Authorized Ops Area
                    </p>
                </div>
            </aside>

            {/* --- MAIN OPERATIONAL DYNAMIC CONTAINER --- */}
            {/* The pt-16 boundary ensures children never overflow or jump beneath the fixed top header */}
            <main className="flex-1 w-full min-w-0 bg-gray-50/30 pt-16 min-h-screen">
                <div className="px-4 sm:px-8 py-8 md:py-10 max-w-[1600px] mx-auto w-full transition-all duration-300">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default AdminLayout;
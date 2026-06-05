import React, { useEffect, useState } from 'react';
import { supabase } from '../../service/supabaseClient';

const ListUsers = () => {
    // --- MASTER STATE ARCHITECTURE ---
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // --- CONTROL INTERFACES STATE ---
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');

    // --- MODAL & ACTION MANAGERS ---
    const [selectedUser, setSelectedUser] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // --- PREMIUM FALLBACK MOCK DATA ---
    const fallbackUsers = [
        { id: "USR-001", name: "Rahat Kabir", email: "rahat@zentryx.com", phone: "+880 1711-223344", address: "Banani, Dhaka", role: "Admin", created_at: "2026-01-15" },
        { id: "USR-002", name: "Anika Rahman", email: "anika.r@gmail.com", phone: "+880 1912-556677", address: "Gulshan, Dhaka", role: "Customer", created_at: "2026-03-22" },
        { id: "USR-003", name: "Asif Iqbal", email: "asif.iqbal@outlook.com", phone: "+880 1515-889900", address: "Agrabad, Chattogram", role: "Customer", created_at: "2026-04-02" },
        { id: "USR-004", name: "Zayan Ahmed", email: "zayan.dev@zentryx.com", phone: "—", address: "Sylhet Sadar, Sylhet", role: "Manager", created_at: "2026-05-10" },
        { id: "USR-005", name: "Nusrat Jahan", email: "nusrat.j@yahoo.com", phone: "+880 1311-445566", address: "Dhanmondi, Dhaka", role: "Customer", created_at: "2026-05-28" }
    ];

    // --- RE-FETCH TRIGGER ---
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            if (!isRefreshing) setLoading(true);

            if (supabase) {
                const { data, error } = await supabase
                    .from('users')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (!error && data && data.length > 0) {
                    setUsers(data);
                    return;
                }
                if (error) console.warn("Supabase Fetch Warning, failing over to mock engine:", error.message);
            }

            setTimeout(() => {
                setUsers(fallbackUsers);
                setLoading(false);
            }, 500);

        } catch (err) {
            console.error("Unexpected pipeline execution fault:", err);
            setUsers(fallbackUsers);
        } finally {
            if (!supabase) setLoading(false);
            setIsRefreshing(false);
        }
    };

    const handleManualSync = () => {
        setIsRefreshing(true);
        fetchUsers();
    };

    const handleOpenEdit = (user) => {
        setSelectedUser({ ...user });
        setIsEditModalOpen(true);
    };

    // --- MUTATION ENGINE (Saves Role & Profile Data) ---
    const handleUpdateUser = async (e) => {
        e.preventDefault();
        if (!selectedUser || !selectedUser.id) return;

        try {
            setIsSubmitting(true);

            // 1. Database Persistence Execution Layer
            if (supabase) {
                const { data, error } = await supabase
                    .from('users')
                    .update({
                        name: selectedUser.name,
                        phone: selectedUser.phone,
                        address: selectedUser.address,
                        role: selectedUser.role // Selected role (Admin/Manager/Customer) is saved here
                    })
                    .eq('id', selectedUser.id)
                    .select();

                if (error) throw new Error(error.message);
                console.log("Database update success:", data);
            }

            // 2. Client-Side State Sync
            setUsers((prevUsers) =>
                prevUsers.map((u) => (u.id === selectedUser.id ? { ...selectedUser } : u))
            );

            setIsEditModalOpen(false);
            setSelectedUser(null);
            alert("User role updated successfully!");

        } catch (err) {
            console.error("Mutation failure:", err);
            alert(`Failed to save: ${err.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm("ARE YOU SURE YOU WANT TO TERMINATE THIS ACCOUNT SEGMENT?")) return;
        try {
            if (supabase) {
                const { error } = await supabase.from('users').delete().eq('id', id);
                if (error) throw error;
            }
            setUsers(prev => prev.filter(u => u.id !== id));
        } catch (err) {
            console.error("Account destruction pipeline fault:", err);
        }
    };

    // --- CLIENT-SIDE SEARCH & FILTER ENGINE ---
    const filteredUsers = users.filter(user => {
        const matchesSearch =
            (user.name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (user.email?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (user.id?.toLowerCase() || '').includes(searchQuery.toLowerCase());

        const matchesRole = roleFilter === 'ALL' || String(user.role).toUpperCase() === roleFilter.toUpperCase();

        return matchesSearch && matchesRole;
    });

    return (
        <div className="w-full font-sans bg-white px-4 sm:px-8 py-6 space-y-8">

            {/* --- HEADER IDENTITY CONTROL --- */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-6">
                <div>
                    <h2 className="text-[14px] font-bold uppercase tracking-[0.3em] text-gray-950 mb-1">Users Console</h2>
                    <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em]">Manage registered profiles & privileges</p>
                </div>
                <button
                    onClick={handleManualSync}
                    disabled={isRefreshing}
                    className="border border-gray-200 bg-white hover:border-black text-[9px] font-bold uppercase tracking-widest px-4 py-2.5 transition-all duration-300 cursor-pointer disabled:opacity-50 self-start sm:self-auto"
                >
                    {isRefreshing ? 'Syncing...' : 'Sync Directory'}
                </button>
            </div>

            {/* --- TOOLBAR CONTROLS FILTER BAR --- */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/40 p-4 border border-gray-100 rounded-sm">
                <div className="w-full md:w-72 relative">
                    <input
                        type="text"
                        placeholder="SEARCH NAME, EMAIL, ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full border border-gray-200 bg-white px-3 py-2 text-[10px] uppercase tracking-wider focus:outline-hidden focus:border-black transition-all rounded-xs"
                    />
                </div>

                <div className="flex gap-2 bg-white border border-gray-200 p-1 rounded-sm text-[8px] font-bold uppercase tracking-wider self-end md:self-auto">
                    {['ALL', 'ADMIN', 'MANAGER', 'CUSTOMER'].map((role) => (
                        <button
                            key={role}
                            onClick={() => setRoleFilter(role)}
                            className={`px-3 py-1 transition-all cursor-pointer ${roleFilter === role ? 'bg-black text-white' : 'text-gray-400 hover:text-black'}`}
                        >
                            {role}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- USERS TABLE RENDER SYSTEM --- */}
            <div className="w-full overflow-x-auto border border-gray-100 rounded-sm">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="text-[9px] text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100 bg-gray-50/30">
                            <th className="p-4 sm:px-6 font-bold">Account ID / Name</th>
                            <th className="p-4 font-bold">Email Interface</th>
                            <th className="p-4 font-bold">Phone Connection</th>
                            <th className="p-4 font-bold">Spatial Address</th>
                            <th className="p-4 font-bold">Clearance Privilege</th>
                            <th className="p-4 font-bold text-right sm:px-6">Operations</th>
                        </tr>
                    </thead>
                    <tbody className="text-[11px] uppercase tracking-[0.1em] text-gray-800">
                        {loading ? (
                            [...Array(3)].map((_, idx) => (
                                <tr key={idx} className="border-b border-gray-50">
                                    <td colSpan="6" className="p-5"><div className="h-5 bg-gray-50/80 animate-pulse rounded-sm" /></td>
                                </tr>
                            ))
                        ) : filteredUsers.length > 0 ? (
                            filteredUsers.map((item) => (
                                <tr key={item.id} className="group hover:bg-gray-50/40 transition-all border-b border-gray-50">
                                    <td className="p-4 sm:px-6">
                                        <p className="font-bold text-black">{item.name || "N/A"}</p>
                                        <p className="text-[8px] text-gray-400 font-mono mt-0.5 tracking-normal">{item.id}</p>
                                    </td>
                                    <td className="p-4 text-gray-500 tracking-normal lowercase">{item.email}</td>
                                    <td className="p-4 text-gray-400 tracking-normal">{item.phone || "—"}</td>
                                    <td className="p-4 text-gray-500 max-w-[180px] truncate normal-case">{item.address || "—"}</td>
                                    <td className="p-4">
                                        <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs ${item.role === 'Admin' ? 'bg-red-50 text-red-700' :
                                                item.role === 'Manager' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {item.role || 'Customer'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right sm:px-6 space-x-3">
                                        <button
                                            onClick={() => handleOpenEdit(item)}
                                            className="text-gray-400 hover:text-black transition-all underline decoration-1 underline-offset-4 cursor-pointer text-[10px] font-bold"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteUser(item.id)}
                                            className="text-gray-300 hover:text-red-600 transition-all cursor-pointer text-[10px] font-bold"
                                        >
                                            Void
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="py-12 text-center text-gray-400 uppercase tracking-[0.2em] font-medium">
                                    Zero matching account nodes isolated in frame
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* --- EDIT MODAL OVERLAY --- */}
            {isEditModalOpen && selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs p-4">
                    <div className="w-full max-w-md bg-white border border-gray-100 rounded-sm shadow-xl p-6 space-y-6">
                        <div>
                            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-black">Alter Privileges</h3>
                            <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-1">Configuring matrix variables for {selectedUser.email}</p>
                        </div>

                        <form onSubmit={handleUpdateUser} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Identity Tag (Name)</label>
                                <input
                                    type="text"
                                    value={selectedUser.name || ''}
                                    onChange={e => setSelectedUser({ ...selectedUser, name: e.target.value })}
                                    className="w-full border border-gray-200 bg-white px-3 py-2 text-[11px] uppercase tracking-wider focus:outline-hidden focus:border-black rounded-xs"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Phone Vector</label>
                                    <input
                                        type="text"
                                        value={selectedUser.phone || ''}
                                        onChange={e => setSelectedUser({ ...selectedUser, phone: e.target.value })}
                                        className="w-full border border-gray-200 bg-white px-3 py-2 text-[11px] focus:outline-hidden focus:border-black rounded-xs"
                                    />
                                </div>
                                <div className="space-y-1">
                                    {/* --- ROLE MANAGEMENT DROP DOWN --- */}
                                    <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Clearance Node (Role)</label>
                                    <select
                                        value={selectedUser.role || 'Customer'}
                                        onChange={e => setSelectedUser({ ...selectedUser, role: e.target.value })}
                                        className="w-full border border-gray-200 bg-white px-3 py-2 text-[11px] focus:outline-hidden focus:border-black rounded-xs cursor-pointer text-black"
                                    >
                                        <option value="Customer">Customer</option>
                                        <option value="Manager">Manager</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Physical Core Address</label>
                                <input
                                    type="text"
                                    value={selectedUser.address || ''}
                                    onChange={e => setSelectedUser({ ...selectedUser, address: e.target.value })}
                                    className="w-full border border-gray-200 bg-white px-3 py-2 text-[11px] focus:outline-hidden focus:border-black rounded-xs"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-gray-50 text-[9px] font-bold uppercase tracking-widest">
                                <button
                                    type="button"
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="px-4 py-2 text-gray-400 hover:text-black transition-all cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-5 py-2 bg-black text-white hover:bg-gray-900 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Processing...' : 'Commit Data'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListUsers;
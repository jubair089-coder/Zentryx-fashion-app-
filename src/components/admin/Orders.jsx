import React, { useState } from 'react';

const AdminOrderSection = () => {
    const [activeTab, setActiveTab] = useState("orders overview");
    const tabs = ["orders overview", "order", "order status", "order history"];

    // --- MASTER ORDERS ARCHITECTURE ---
    const [orders, setOrders] = useState([
        {
            id: "#ZNT-8510",
            date: "June 05, 2026",
            customer: { name: "Rahat Kabir", email: "rahat@example.com", phone: "+880 1712-XXXXXX" },
            items: [
                { name: "Oversized Heavyweight Hoodie", size: "L", qty: 1, price: 55.00 },
                { name: "Premium Cotton Cargo", size: "32", qty: 1, price: 30.00 }
            ],
            total: 85.00,
            paymentStatus: "Paid",
            currentStatus: "Pending",
            method: "Stripe",
            shippingAddress: "12/A Park Street, Block C, Kolkata, WB"
        },
        {
            id: "#ZNT-8492",
            date: "June 04, 2026",
            customer: { name: "Anika Rahman", email: "anika@example.com", phone: "+880 1911-XXXXXX" },
            items: [{ name: "Essential Crewneck", size: "M", qty: 2, price: 45.00 }],
            total: 90.00,
            paymentStatus: "Paid",
            currentStatus: "Processing",
            method: "bKash",
            shippingAddress: "House 45, Road 11, Dhanmondi, Dhaka"
        },
        {
            id: "#ZNT-8311",
            date: "June 03, 2026",
            customer: { name: "Asif Iqbal", email: "asif@example.com", phone: "+880 1515-XXXXXX" },
            items: [{ name: "Luxury Boxy Tee", size: "XL", qty: 1, price: 35.00 }],
            total: 35.00,
            paymentStatus: "Pending",
            currentStatus: "Pending",
            method: "COD",
            shippingAddress: "Sector 4, Uttara, Dhaka"
        }
    ]);

    const [selectedOrder, setSelectedOrder] = useState(orders[0]);
    const [actionHistory, setActionHistory] = useState([]);

    // --- STATE HISTORICAL SNAPSHOT REPOSITORY ---
    const saveToHistory = (message) => {
        setActionHistory([...actionHistory, {
            ordersSnapshot: JSON.parse(JSON.stringify(orders)), // Deep Clone Array
            selectedOrderSnapshot: { ...selectedOrder },
            logMessage: message
        }]);
    };

    // --- UNDO CONTROLLER ROUTINE ---
    const handleUndo = () => {
        if (actionHistory.length === 0) return;

        const previousState = actionHistory[actionHistory.length - 1];
        setOrders(previousState.ordersSnapshot);

        // Sync active workspace context back to its snapshot state safely
        const currentActiveInSnapshot = previousState.ordersSnapshot.find(o => o.id === selectedOrder.id);
        if (currentActiveInSnapshot) {
            setSelectedOrder(currentActiveInSnapshot);
        } else {
            setSelectedOrder(previousState.selectedOrderSnapshot);
        }

        // Drop the last index of historical array
        setActionHistory(actionHistory.slice(0, -1));
    };

    // --- PIPELINE COMPONENT HANDLERS ---
    const handleAcceptOrder = (orderId) => {
        saveToHistory(`Accepted order ${orderId}`);

        const updatedOrders = orders.map(order =>
            order.id === orderId ? { ...order, currentStatus: "Processing" } : order
        );
        setOrders(updatedOrders);

        const targetOrder = updatedOrders.find(o => o.id === orderId);
        if (targetOrder && selectedOrder.id === orderId) {
            setSelectedOrder(targetOrder);
        }
    };

    const handleDeclineOrder = (orderId) => {
        if (window.confirm(`Are you sure you want to decline order ${orderId}?`)) {
            saveToHistory(`Declined order ${orderId}`);

            const updatedOrders = orders.map(order =>
                order.id === orderId ? { ...order, currentStatus: "Declined" } : order
            );
            setOrders(updatedOrders);

            const targetOrder = updatedOrders.find(o => o.id === orderId);
            if (targetOrder && selectedOrder.id === orderId) {
                setSelectedOrder(targetOrder);
            }
        }
    };

    const handleStatusChange = (orderId, newStatus) => {
        saveToHistory(`Changed ${orderId} status to ${newStatus}`);

        const updatedOrders = orders.map(order =>
            order.id === orderId ? { ...order, currentStatus: newStatus } : order
        );
        setOrders(updatedOrders);

        const targetOrder = updatedOrders.find(o => o.id === orderId);
        if (targetOrder && selectedOrder.id === orderId) {
            setSelectedOrder(targetOrder);
        }
    };

    // --- METRIC EVALUATION COMPILER ---
    const validOrders = orders.filter(o => o.currentStatus !== "Declined");
    const totalRevenue = validOrders.reduce((sum, order) => sum + order.total, 0);
    const newOrdersCount = orders.filter(o => o.currentStatus === "Pending").length;
    const activeQueueCount = orders.filter(o => o.currentStatus === "Processing" || o.currentStatus === "Shipped").length;

    // --- FILTERED CONTEXT ARRAYS ---
    const activePipelineOrders = orders.filter(o => o.currentStatus !== "Pending" && o.currentStatus !== "Delivered" && o.currentStatus !== "Declined");
    const archivedHistoryOrders = orders.filter(o => o.currentStatus === "Delivered" || o.currentStatus === "Declined");

    return (
        <div className="w-full bg-white font-sans px-4 sm:px-8 py-6 relative text-gray-900 min-h-screen">

            {/* --- GLOBAL TOAST SYSTEM --- */}
            {actionHistory.length > 0 && (
                <div className="fixed bottom-6 right-6 z-50 bg-black text-white border border-gray-800 p-4 shadow-xl flex items-center gap-6 animate-in slide-in-from-bottom-5 rounded-sm">
                    <div className="text-[10px] uppercase tracking-widest">
                        <span className="text-gray-400">Action logged:</span> <span className="font-bold">{actionHistory[actionHistory.length - 1].logMessage}</span>
                    </div>
                    <button
                        onClick={handleUndo}
                        className="bg-white text-black text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 hover:bg-gray-200 transition-all rounded-sm"
                    >
                        Undo Action
                    </button>
                </div>
            )}

            {/* --- WORKSPACE CORE HEADER --- */}
            <div className="mb-8 border-b border-gray-100 pb-5">
                <h2 className="text-[16px] font-bold uppercase tracking-[0.3em] text-black">Zentryx Hub</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Fulfillment & Operations Control</p>
            </div>

            {/* --- NAVIGATION TAB SUB-MENU --- */}
            <div className="border-b border-gray-100 mb-10">
                <ul className="flex justify-start gap-8 overflow-x-auto no-scrollbar py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                    {tabs.map((tab) => (
                        <li
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative cursor-pointer py-2 transition-all duration-300 whitespace-nowrap shrink-0 hover:text-black ${activeTab === tab ? "text-black font-bold" : ""}`}
                        >
                            {tab}
                            {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black"></div>}
                        </li>
                    ))}
                </ul>
            </div>

            {/* --- RUNTIME PIPELINE LAYER --- */}
            <div className="min-h-[400px] pb-12">

                {/* TAB ONE: OVERVIEW ANALYTICS */}
                {activeTab === "orders overview" && (
                    <div className="animate-in fade-in duration-300 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="border border-gray-100 p-6 bg-white">
                                <p className="text-[9px] text-gray-400 uppercase tracking-[0.15em] font-medium">Gross Revenue</p>
                                <p className="text-2xl font-light text-black tracking-tight mt-3">${totalRevenue.toFixed(2)}</p>
                            </div>
                            <div className="border border-gray-100 p-6 bg-white">
                                <p className="text-[9px] text-gray-400 uppercase tracking-[0.15em] font-medium">New Requests</p>
                                <div className="flex justify-between items-baseline mt-3">
                                    <p className="text-2xl font-light text-black tracking-tight">{newOrdersCount} Orders</p>
                                    {newOrdersCount > 0 && <span className="text-[8px] font-bold uppercase text-white bg-amber-600 px-1.5 py-0.5 rounded-sm animate-pulse">Action Req.</span>}
                                </div>
                            </div>
                            <div className="border border-gray-100 p-6 bg-white">
                                <p className="text-[9px] text-gray-400 uppercase tracking-[0.15em] font-medium">In Logistics Pipeline</p>
                                <p className="text-2xl font-light text-black tracking-tight mt-3">{activeQueueCount} Orders</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB TWO: WORKFLOW TERMINAL CONTROL */}
                {activeTab === "order" && (
                    <div className="animate-in fade-in duration-300 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Selector Stack */}
                        <div className="lg:col-span-1 border border-gray-100 bg-white h-fit rounded-sm">
                            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-black">Incoming Stream</p>
                            </div>
                            <div className="divide-y divide-gray-50 max-h-[450px] overflow-y-auto no-scrollbar">
                                {orders.map((order) => {
                                    const isCurrent = selectedOrder.id === order.id;
                                    return (
                                        <div
                                            key={order.id}
                                            onClick={() => setSelectedOrder(order)}
                                            className={`p-4 cursor-pointer transition-all hover:bg-gray-50/50 flex flex-col gap-1 ${isCurrent ? "bg-gray-50 border-l-2 border-black" : ""}`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="text-[11px] font-bold text-black">{order.id}</span>
                                                <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm ${order.currentStatus === 'Pending' ? 'bg-amber-50 text-amber-700' :
                                                        order.currentStatus === 'Declined' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {order.currentStatus}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center mt-1">
                                                <p className="text-[11px] text-gray-600 font-medium capitalize">{order.customer.name}</p>
                                                <p className="text-[11px] font-semibold text-black">${order.total.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Node Dynamic Controller Profiler */}
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 h-fit" key={selectedOrder.id}>
                            <div className="md:col-span-2 space-y-6">
                                {selectedOrder.currentStatus === "Pending" && (
                                    <div className="border border-amber-200 bg-amber-50/40 p-5 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all">
                                        <div>
                                            <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-900">Order Awaiting Verification</h4>
                                            <p className="text-[10px] text-amber-700 uppercase tracking-wide mt-0.5">Review items before operational execution.</p>
                                        </div>
                                        <div className="flex gap-2 w-full sm:w-auto">
                                            <button onClick={() => handleAcceptOrder(selectedOrder.id)} className="flex-1 sm:flex-none bg-black text-white text-[9px] font-bold uppercase tracking-widest px-4 py-2 hover:bg-gray-800 transition-all">Accept</button>
                                            <button onClick={() => handleDeclineOrder(selectedOrder.id)} className="flex-1 sm:flex-none border border-red-200 text-red-600 text-[9px] font-bold uppercase tracking-widest px-4 py-2 hover:bg-red-50 transition-all">Decline</button>
                                        </div>
                                    </div>
                                )}

                                {selectedOrder.currentStatus === "Declined" && (
                                    <div className="border border-red-200 bg-red-50/30 p-4 text-[10px] font-bold text-red-700 uppercase tracking-widest text-center">✕ Operational status: DECLINED node.</div>
                                )}

                                {selectedOrder.currentStatus !== "Pending" && selectedOrder.currentStatus !== "Declined" && (
                                    <div className="border border-green-200 bg-green-50/30 p-4 text-[10px] font-bold text-green-700 uppercase tracking-widest text-center">✓ Node deployed in "{selectedOrder.currentStatus}" pipeline channel.</div>
                                )}

                                <div className="border border-gray-100 p-6 space-y-3 bg-white">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-2">Customer Profile</h3>
                                    <div className="text-[11px] uppercase tracking-wide space-y-1 text-gray-700">
                                        <p><span className="text-gray-400">Full Name:</span> <span className="text-black font-semibold">{selectedOrder.customer.name}</span></p>
                                        <p><span className="text-gray-400">Email:</span> {selectedOrder.customer.email}</p>
                                        <p><span className="text-gray-400">Contact:</span> {selectedOrder.customer.phone}</p>
                                        <p><span className="text-gray-400">Shipping Vector:</span> <span className="text-gray-600 normal-case">{selectedOrder.shippingAddress}</span></p>
                                    </div>
                                </div>

                                <div className="border border-gray-100 p-6 space-y-4 bg-white">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-2">Order Manifest Units</h3>
                                    {selectedOrder.items.map((item, index) => (
                                        <div key={index} className="flex justify-between items-center text-[11px] uppercase tracking-wider pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                                            <div>
                                                <p className="font-semibold text-black">{item.name}</p>
                                                <p className="text-[9px] text-gray-400 mt-0.5">Size: {item.size} | Qty: {item.qty}</p>
                                            </div>
                                            <p className="font-medium text-black">${(item.price * item.qty).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="border border-gray-100 p-6 bg-white space-y-6 h-fit">
                                <div>
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-3 mb-3">Billing Ledger</h3>
                                    <div className="text-[10px] uppercase tracking-widest space-y-2 text-gray-500">
                                        <div className="flex justify-between"><span>Gateway</span><span className="text-black">{selectedOrder.method}</span></div>
                                        <div className="flex justify-between"><span>Status</span><span className="text-black font-bold uppercase">{selectedOrder.currentStatus}</span></div>
                                        <div className="flex justify-between border-t border-gray-100 pt-3 text-[11px] font-bold text-black"><span>Total Net</span><span>${selectedOrder.total.toFixed(2)}</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB THREE: SHIPMENTS LIVE PIPELINE TRACKING */}
                {activeTab === "order status" && (
                    <div className="animate-in fade-in duration-300 border border-gray-100 bg-white rounded-sm">
                        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-black">Active Shipments Pipeline</p>
                        </div>
                        <div className="overflow-x-auto">
                            {activePipelineOrders.length > 0 ? (
                                <table className="w-full text-left border-collapse min-w-[500px]">
                                    <thead>
                                        <tr className="border-b border-gray-100 text-[9px] font-bold uppercase tracking-widest text-gray-400 bg-white">
                                            <th className="p-4">Order ID</th>
                                            <th className="p-4">Customer Segment</th>
                                            <th className="p-4">Total Net</th>
                                            <th className="p-4 text-right">Pipeline Execution State</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-[11px] uppercase tracking-wide text-gray-700 divide-y divide-gray-50">
                                        {activePipelineOrders.map((order) => (
                                            <tr key={order.id} className="hover:bg-gray-50/30 transition-all">
                                                <td className="p-4 font-bold text-black">{order.id}</td>
                                                <td className="p-4 text-gray-500">{order.customer.name}</td>
                                                <td className="p-4 font-medium text-black">${order.total.toFixed(2)}</td>
                                                <td className="p-4 text-right">
                                                    <select
                                                        value={order.currentStatus}
                                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                        className="border border-gray-200 bg-white text-[10px] font-bold tracking-wider px-2 py-1 uppercase rounded-sm focus:outline-none focus:border-black cursor-pointer"
                                                    >
                                                        <option value="Processing">Processing</option>
                                                        <option value="Shipped">Shipped</option>
                                                        <option value="Delivered">Delivered</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="py-12 text-center text-[10px] text-gray-400 uppercase tracking-[0.2em]">
                                    No active entities found inside logistics pipeline stack.
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* TAB FOUR: ARCHIVED STATS HISTORY */}
                {activeTab === "order history" && (
                    <div className="animate-in fade-in duration-300 space-y-4">
                        <div className="mb-2">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Archived Lifecycle Immutable Records</p>
                        </div>
                        {archivedHistoryOrders.length > 0 ? (
                            archivedHistoryOrders.map((archive) => (
                                <div key={archive.id} className="border border-gray-100 p-5 bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] uppercase tracking-wider rounded-sm transition-all hover:border-gray-200">
                                    <div>
                                        <span className="font-bold text-black">{archive.id}</span>
                                        <p className="text-gray-400 text-[10px] mt-1">Client Node: <span className="text-gray-600">{archive.customer.name}</span></p>
                                    </div>
                                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm ${archive.currentStatus === 'Delivered' ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
                                        {archive.currentStatus}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="border border-dashed border-gray-200 py-12 text-center text-[10px] text-gray-400 uppercase tracking-[0.2em]">
                                Empty archive channel. No terminal nodes executed.
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
};

export default AdminOrderSection;
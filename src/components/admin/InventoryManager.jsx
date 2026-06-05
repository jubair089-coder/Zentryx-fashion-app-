import React, { useState } from 'react';

const InventoryManager = () => {
    // --- MASTER DATA ARCHITECTURE ---
    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Essential Crewneck",
            subtitle: "Premium heavyweight cotton blend", // Product Subtitle
            category: "Mens",
            regularPrice: "60.00",
            salePrice: "45.00",
            stock: 15,
            image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&q=80"
        }
    ]);

    // --- ACTIVE CONTEXT STATES ---
    const [product, setProduct] = useState({ name: "", subtitle: "", regularPrice: "", salePrice: "", category: "Mens", stock: "", image: "" });
    const [isEditing, setIsEditing] = useState(null);

    // --- FALLBACK ASSET ENGINE ---
    const placeholderImage = "https://via.placeholder.com/150?text=No+Image";

    // --- CORE MUTATION ENGINE ---
    const handleAddOrUpdate = () => {
        // Strict Validation
        if (!product.name.trim() || !product.regularPrice || !product.stock) {
            alert("Please accurately populate Name, Regular Price, and Stock parameters.");
            return;
        }

        const finalImage = product.image.trim() === "" ? placeholderImage : product.image;

        if (isEditing) {
            setProducts(products.map(p => p.id === isEditing ? { ...product, image: finalImage, id: isEditing } : p));
            setIsEditing(null);
        } else {
            setProducts([...products, { ...product, image: finalImage, id: Date.now() }]);
        }

        // Flush IO buffer back to structural defaults
        setProduct({ name: "", subtitle: "", regularPrice: "", salePrice: "", category: "Mens", stock: "", image: "" });
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you absolutely sure you want to drop this catalog item?")) {
            setProducts(products.filter(item => item.id !== id));
            if (isEditing === id) {
                setIsEditing(null);
                setProduct({ name: "", subtitle: "", regularPrice: "", salePrice: "", category: "Mens", stock: "", image: "" });
            }
        }
    };

    const handleEdit = (item) => {
        setIsEditing(item.id);
        setProduct({ ...item, subtitle: item.subtitle || "" }); // Graceful fallback for subtitle
    };

    const handleCancelEdit = () => {
        setIsEditing(null);
        setProduct({ name: "", subtitle: "", regularPrice: "", salePrice: "", category: "Mens", stock: "", image: "" });
    };

    return (
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 px-6 sm:px-10 font-sans bg-white min-h-screen text-gray-900">

            {/* --- LEFT SEGMENT: PRODUCT CATALOG INTERFACE --- */}
            <div className="w-full lg:w-2/3 overflow-x-auto">
                <h2 className="text-[12px] font-bold uppercase tracking-[0.3em] mb-4 text-black border-b border-gray-100 pb-3">
                    Product Inventory Matrix
                </h2>
                <table className="w-full text-left border-collapse min-w-[650px]">
                    <thead>
                        <tr className="text-[9px] text-gray-400 uppercase tracking-widest border-b border-gray-100">
                            <th className="pb-4 font-semibold w-16">Node</th>
                            <th className="pb-4 font-semibold">Ident Tag / Details</th>
                            <th className="pb-4 font-semibold">Category</th>
                            <th className="pb-4 font-semibold">Price Matrix</th>
                            <th className="pb-4 font-semibold">Stock Unit</th>
                            <th className="pb-4 font-semibold text-right">Operations</th>
                        </tr>
                    </thead>
                    <tbody className="text-[10px] uppercase tracking-wider divide-y divide-gray-50">
                        {products.length > 0 ? (
                            products.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-3">
                                        <img
                                            src={item.image}
                                            className="w-10 h-10 object-cover rounded-2xs border border-gray-100"
                                            alt={item.name}
                                            onError={(e) => { e.target.src = placeholderImage; }}
                                        />
                                    </td>
                                    <td className="py-3 max-w-[200px]">
                                        {/* Product Main Title */}
                                        <p className="font-medium text-black truncate">{item.name}</p>
                                        {/* Render Subtitle immediately below name with muted colors */}
                                        {item.subtitle && (
                                            <p className="text-[8px] text-gray-400 normal-case tracking-normal mt-0.5 truncate font-normal">
                                                {item.subtitle}
                                            </p>
                                        )}
                                    </td>
                                    <td className="py-3 text-gray-400 font-normal">{item.category}</td>
                                    <td className="py-3 font-mono">
                                        {item.salePrice && item.salePrice.trim() !== "" ? (
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-300 line-through">${Number(item.regularPrice).toFixed(2)}</span>
                                                <span className="text-red-600 font-bold">${Number(item.salePrice).toFixed(2)}</span>
                                            </div>
                                        ) : (
                                            <span className="text-gray-600">${Number(item.regularPrice).toFixed(2)}</span>
                                        )}
                                    </td>
                                    <td className="py-3 font-mono">
                                        <span className={`px-1.5 py-0.5 rounded-2xs font-bold ${item.stock <= 5 ? 'bg-red-50 text-red-600' : 'text-gray-900'}`}>
                                            {item.stock}
                                        </span>
                                    </td>
                                    <td className="py-3 text-right">
                                        <div className="inline-flex items-center gap-4 justify-end w-full">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="text-gray-400 hover:text-black font-bold underline decoration-1 underline-offset-4 tracking-widest uppercase text-[9px] transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="text-gray-300 hover:text-red-600 text-[12px] p-1 transition-colors"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="py-12 text-center text-gray-400 tracking-[0.2em]">
                                    Empty stack—No product units deployed in memory.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* --- RIGHT SEGMENT: INPUT & CONTROL PIPELINE --- */}
            <div className="w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l border-gray-100 pt-10 lg:pt-0 lg:pl-10">
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-3">
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.3em] text-black">
                        {isEditing ? "Modify Entity" : "Deploy New Node"}
                    </h2>
                    {isEditing && (
                        <button
                            onClick={handleCancelEdit}
                            className="text-[8px] font-bold tracking-widest uppercase text-gray-400 hover:text-black"
                        >
                            Abort Edit
                        </button>
                    )}
                </div>

                <div className="flex flex-col gap-5">
                    <div className="space-y-1">
                        <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Product Title</label>
                        <input className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] uppercase tracking-wider focus:border-black transition-colors" placeholder="e.g., Heavyweight Hoodie" value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} />
                    </div>

                    {/* Product Subtitle Form Field */}
                    <div className="space-y-1">
                        <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Product Subtitle / Brief Description</label>
                        <input className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] focus:border-black transition-colors" placeholder="e.g., 100% organic cotton, relaxed fit (Optional)" value={product.subtitle} onChange={(e) => setProduct({ ...product, subtitle: e.target.value })} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Regular Price / Old ($)</label>
                            <input type="number" step="0.01" className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] font-mono focus:border-black transition-colors" placeholder="60.00" value={product.regularPrice} onChange={(e) => setProduct({ ...product, regularPrice: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Sale Price / New ($)</label>
                            <input type="number" step="0.01" className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] font-mono focus:border-black transition-colors" placeholder="45.00" value={product.salePrice} onChange={(e) => setProduct({ ...product, salePrice: e.target.value })} />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Stock Velocity</label>
                        <input type="number" className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] font-mono focus:border-black transition-colors" placeholder="0" value={product.stock} onChange={(e) => setProduct({ ...product, stock: parseInt(e.target.value) || "" })} />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Asset Vector (Image URL)</label>
                        <input className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] focus:border-black transition-colors" placeholder="https://source.unsplash.com/..." value={product.image} onChange={(e) => setProduct({ ...product, image: e.target.value })} />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[8px] font-bold tracking-widest uppercase text-gray-400">Target Segment (Category)</label>
                        <select className="w-full border-b border-gray-200 py-1.5 outline-none text-[10px] uppercase tracking-wider bg-white cursor-pointer focus:border-black transition-colors" value={product.category} onChange={(e) => setProduct({ ...product, category: e.target.value })}>
                            <option value="Mens">Mens</option>
                            <option value="Womens">Womens</option>
                            <option value="Kids">Kids</option>
                        </select>
                    </div>

                    <button onClick={handleAddOrUpdate} className="bg-black hover:bg-gray-900 text-white py-3.5 text-[9px] uppercase font-bold tracking-[0.2em] transition-colors shadow-xs mt-2">
                        {isEditing ? "Update Core Asset" : "Append to Catalog"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default InventoryManager;
import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const CartItems = () => {
    const context = useContext(ShopContext);

    if (!context) return <div className="text-center py-20">Loading Cart...</div>;

    const { allProducts, cartItems, addToCart, removeFromCart, getTotalCartAmount, clearProductFromCart } = context;

    const totalAmount = typeof getTotalCartAmount === 'function' ? getTotalCartAmount() : 0;

    //
    const isCartEmpty = !allProducts || allProducts.every(e => !cartItems[e.id] || cartItems[e.id] <= 0);

    if (isCartEmpty) {
        return (
            <div className="max-w-[1200px] mx-auto px-4 py-20 text-center">
                <h1 className="text-[19px] font-normal uppercase tracking-[0.4em] text-black mb-4">Your Cart is Empty</h1>
                <Link to="/" className="inline-block border border-black text-black px-6 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 pt-10 pb-20">
            <div className="mb-10">
                <h1 className="text-[19px] font-normal uppercase tracking-[0.4em] text-black mb-2">Shopping Cart</h1>
                <p className="text-[11px] text-gray-600 uppercase tracking-[0.3em]">Review your selections</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 xl:gap-20">
                {/* Product List */}
                <div className="w-full lg:w-2/3">
                    <div className="hidden md:flex justify-between pb-6 border-b border-gray-100 text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-600">
                        <p className="w-1/2">Product</p>
                        <p className="w-1/6 text-center">Price</p>
                        <p className="w-1/6 text-center">Qty</p>
                        <p className="w-1/6 text-right">Total</p>
                    </div>

                    <div className="flex flex-col">
                        {allProducts && allProducts.map((e) => {
                            if (cartItems[e.id] > 0) {
                                return (
                                    <div key={e.id} className="group flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-b border-gray-100 relative gap-4 md:gap-0">

                                        {/* Product Details */}
                                        <div className="flex items-center gap-6 w-full md:w-1/2">
                                            <img src={e.image} alt={e.name} className="w-16 h-20 object-cover bg-gray-50" />
                                            <div>
                                                <h3 className="text-[11px] font-light uppercase tracking-[0.1em] text-black leading-relaxed">{e.name}</h3>
                                                <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] mt-1">Premium Quality</p>
                                                {/* Mobile Price Display */}
                                                <p className="md:hidden text-[11px] text-gray-600 mt-1">${e.new_price?.toFixed(2)}</p>
                                            </div>
                                        </div>

                                        {/* Desktop Price */}
                                        <p className="hidden md:block w-1/6 text-center text-[11px] font-light text-gray-500">${e.new_price?.toFixed(2)}</p>

                                        {/* Quantity Counter */}
                                        <div className="w-full md:w-1/6 flex justify-between md:justify-center items-center mt-2 md:mt-0">
                                            <span className="md:hidden text-[10px] uppercase tracking-[0.1em] text-gray-400">Quantity:</span>
                                            <div className="flex items-center border border-gray-200 bg-white">
                                                <button onClick={() => removeFromCart(e.id)} className="w-8 h-8 hover:bg-black hover:text-white transition-all flex items-center justify-center">
                                                    <FontAwesomeIcon icon={faMinus} className="text-[8px]" />
                                                </button>
                                                <span className="w-10 text-center text-[11px] font-light">{cartItems[e.id]}</span>
                                                <button onClick={() => addToCart(e.id)} className="w-8 h-8 hover:bg-black hover:text-white transition-all flex items-center justify-center">
                                                    <FontAwesomeIcon icon={faPlus} className="text-[8px]" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Total Price */}
                                        <div className="w-full md:w-1/6 flex justify-between md:justify-end items-center">
                                            <span className="md:hidden text-[10px] uppercase tracking-[0.1em] text-gray-400">Total:</span>
                                            <p className="font-light text-[11px] text-black">${(e.new_price * cartItems[e.id]).toFixed(2)}</p>
                                        </div>

                                        {/* Cross Button */}
                                        <button
                                            onClick={() => {

                                                if (clearProductFromCart) {
                                                    clearProductFromCart(e.id);
                                                } else {
                                                    removeFromCart(e.id);
                                                }
                                            }}
                                            className="absolute top-6 right-0 md:static p-2 text-gray-300 hover:text-black transition-colors"
                                            title="Remove Item"
                                        >
                                            <FontAwesomeIcon icon={faXmark} className="text-[14px]" />
                                        </button>
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </div>
                </div>


                {/* Order Summary Card */}
                <div className="w-full lg:w-1/3">

                    <div className="sticky border border-gray-100 px-8 mt-[-50px] sm:p-10 bg-white sticky top-24 shadow-[0_20px_5px_rgba(0,0,0,0.05)] transition-all">

                        {/* Header*/}
                        <div className="mb-10 text-center">
                            <h2 className="text-[14px] font-light uppercase tracking-[0.5em] text-gray-900 mb-2">Summary</h2>
                            <p className="text-[9px] text-gray-400 uppercase tracking-[0.3em]">Finalize Your Order</p>
                        </div>

                        <div className="flex flex-col gap-5">
                            {/* Subtotal */}
                            <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                                <p className="text-[10px] uppercase font-light text-gray-500 tracking-[0.2em]">Subtotal</p>
                                <p className="text-[12px] font-medium text-black">${totalAmount.toFixed(2)}</p>
                            </div>

                            {/* Shipping */}
                            <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                                <p className="text-[10px] uppercase font-light text-gray-500 tracking-[0.2em]">Shipping</p>
                                <p className="text-[10px] uppercase font-medium text-emerald-600 tracking-[0.1em]">Free</p>
                            </div>

                            {/* Total */}
                            <div className="flex justify-between items-center pt-2 mb-6">
                                <p className="text-[11px] uppercase font-light text-black tracking-[0.3em]">Total</p>
                                <p className="text-[16px] font-light text-black">${totalAmount.toFixed(2)}</p>
                            </div>

                            {/* Checkout Button*/}
                            <Link
                                to="/checkout"
                                className="w-full bg-black text-white py-4 text-[10px] font-light tracking-[0.4em] uppercase text-center hover:bg-gray-800 transition-all duration-500 cursor-pointer active:scale-95 shadow-lg"
                            >
                                Proceed to Checkout
                            </Link>

                            {/* Footer text */}
                            <p className="text-center text-gray-400 text-[8px] uppercase tracking-[0.15em] mt-2">
                                Taxes calculated at checkout
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartItems;
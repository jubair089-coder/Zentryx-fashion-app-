import React, { useState, useEffect } from 'react'
import Item from './Item'

function RelatedProduct() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        //  Data fatching from Fake Store API
        // ?limit=4 jate fake api store theke 4 te product ase
        fetch('https://fakestoreapi.com/products?limit=8')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching products:", error);
                setLoading(false);
            });
    }, []);

    // Loading
    if (loading) {
        return (
            <div className="text-center py-20 text-gray-400 tracking-widest uppercase text-xs">
                Loading Related Product...
            </div>
        );
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 pt-5">
            {/* Section Title */}
            <h2 className='text-[16px] uppercase text-center font-light tracking-[0.4em] text-black mb-3'>
                Related Products
            </h2>

            {/* Devider */}
            <div className='w-[60px] h-[1px] bg-black m-auto mb-5'></div>

            {/* See More */}
            <h2 className='text-[14px] text-right font-light capitalize tracking-[0.1em] text-gray-500 mb-2 cursor-pointer hover:text-black transition-colors'>
                See More
            </h2>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.map((item) => (
                    <Item
                        key={item.id}
                        id={item.id}
                        image={item.image}
                        name={item.title}
                        category={item.category}
                        new_price={item.price}
                        old_price={(item.price * 1.2).toFixed(2)}
                        rating={item.rating?.rate}
                    />
                ))}
            </div>
        </div>
    )
}

export default RelatedProduct;
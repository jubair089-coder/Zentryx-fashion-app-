import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faHeart } from '@fortawesome/free-solid-svg-icons'

function Item(props) {
    return (
        <div className="group relative w-full bg-white hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden mb-6">

            {/* Wishlist Button */}
            <button className="absolute top-3 right-3 z-10 bg-transparent border border-gray-200 py-[4px] px-[6px]  rounded-[50%] text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors">
                <FontAwesomeIcon icon={faHeart} size="sm" />
            </button>


            {/* Product Image Section */}
            <div className="relative overflow-hidden bg-gray-50 flex items-center justify-center h-48 md:h-64 p-8">
                <Link to={`/Product/${props.id}`} className="w-full h-full flex items-center justify-center">
                    <img
                        loading="lazy"
                        className="max-w-full max-h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
                        src={props.image}
                        alt={props.name}
                    />
                </Link>
            </div>

            {/* Content Section */}
            <div className="px-3 py-4">
                {/* Category & Rating Row */}
                <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center text-[9px] font-semibold uppercase tracking-[0.15em] text-gray-500">
                        {props.category || "Collection"}
                        <span className="mx-2 text-gray-300 text-[10px]">|</span>
                        <span className="text-gray-400 font-medium">In Stock</span>
                    </span>

                    <div className="flex items-center gap-1 bg-amber-50 text-amber-600 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-100/50">
                        <FontAwesomeIcon icon={faStar} className="text-[9px]" />
                        <span>{props.rating || "4.5"}</span>
                    </div>
                </div>

                {/* Product Title */}
                <Link to={`/Product/${props.id}`}>
                    <h1 className="text-[13px] font-medium uppercase tracking-wider text-gray-700 line-clamp-1 hover:text-black transition-colors">
                        {props.name}
                    </h1>
                </Link>

                {/* Subtitle/Short Description */}
                <p className="text-gray-400 text-[11px] font-light mt-1 italic">
                    Premium Quality Selection
                </p>

                {/* Price Section */}
                <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <span className="text-[15px] font-bold text-black">
                            ${props.new_price}
                        </span>
                        {props.old_price && (
                            <span className="text-[11px] text-gray-300 line-through font-light">
                                ${props.old_price}
                            </span>
                        )}
                    </div>

                    {/* Minimalist 'Add' or 'View' Indicator  */}
                    <span className="text-[10px] font-bold uppercase tracking-tighter border-b border-black pb-0.5 cursor-pointer">
                        View
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Item;
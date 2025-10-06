import React from "react";
import {  Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import Men from "./pages/Men.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
<Route path="/product/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </>
  );
}

import React from 'react'
import data from "../siteDate/data.json"
import { Link } from 'react-router-dom'


export default function MenGrid() {
    const tshirts = data.tshirts

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5'>
        {tshirts.map((item) => (
            <Link to={`/product/${item.id}`} key={item.id}>
                <div key={item.id} className='shadow-md rounded-md overflow-hidden'>
                <img src={item.image} alt={item.title} className='w-full h-72 object-cover' />

                {/* Brand & Title */}
                <div className='mt-2 p-2'>
                    <h1 className='font-bold text-sm'>{item.brand}</h1>
                    <p className="text-xs text-gray-600">{item.title}</p>
                    <span className='font-bold text-sm mt-1'>Rs. {item.price}</span>

                </div>
              

               

            </div>
            </Link>
        ))}
      
    </div>
  )
}

import React from 'react'
import { useParams } from 'react-router-dom'
import data from "../siteDate/data.json"


export default function ProductDetail() {
    const { id } = useParams();
    const product = data.tshirts.find((item) => item.id === parseInt(id));

    if(!product) {
        return <h1 className='text-center mt-20 text-xl'>Product not found</h1>
    }

  return (
    <div className='max-w-5xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 p-5'>
        {/* left image  */}
        <div>
            <img src={product.image} alt={product.title} className='w-full h-[450px] object-cover rounded-lg shadow-md' />
        </div>

        {/* right details  */}
        <div className='flex flex-col justify-center sapace-y-4'>
            <h1 className='text-2xl font-bold'>{product.brand}</h1>
            <p>{product.title}</p>

            <div>
                Rs. {product.price}{ " " }
                <span className='text-gray-500 line-through ml-2'>Rs. 999</span>{" "}
                <span className='text-orange-500 font-semibold ml-1'>(70% off)</span>
            </div>

            {/* Size options */}
            <div className='mt-4'>
                <h3 className='font-semibold mb-2'>Select Size</h3>
                <div className='flex gap-2'>
                    {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <button key={size} className='border px-4 py-2 rounded-md hover:border-black'>{size}</button>
                    ))}

                </div>
            </div>

            {/* Buttons */}
            <div className='mt-6 flex gap-4'>
                <button className='bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-md font-semibold'>Add to Cart </button>
                <button className="border border-gray-400 px-6 py-3 rounded-md font-semibold hover:border-black">
                WISHLIST ❤️
                </button>
            </div>

        </div>
    </div>
  )
}
 "tshirts": [
       {
        "id": 1,
        "image": "/assets/t-shirts/t1.webp",
        "brand": "ADIDAS",
        "title": "India Cricket T20 Fan Jersey",
        "price": 299
       },
       {
        "id": 2,
        "image": "/assets/t-shirts/t2.webp",
        "brand": "BENNY BROOKS",
        "title": "Printed Oversized T-shirt",
        "price": 314
       }

    ]
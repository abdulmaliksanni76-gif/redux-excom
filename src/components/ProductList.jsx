import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../redux/features/CartSlice'

const ProductList = () => {
    const products = useSelector(state => state.products.items)
    

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        {products.map(p => (
            <Link to={`/product/${p.id}`} key={p.id} className="border p-4 rounded-2xl shadow">
                <img src={p.image} alt='' className="w-full h-40 object-contain mb-2" />
                <h2 className="tetx-lg font-semibold">{p.name}</h2>
                <p>${p.price}</p>
                <button>
                    Hello
                </button>
            </Link>
        ))}
    </div>
  )
}

export default ProductList
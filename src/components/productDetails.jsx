import React from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/features/CartSlice'

const productDetails = () => {

    const {id} = useParams()
    const dispatch = useDispatch()

    const product = useSelector(state => state.products.items.find(p => p.id === Number(id)))
    if (!product) return <p>Product not found</p>
  return (
    <div className='max-w-3x1 mx-auto border p-6 rounded-2x1 shadow'>
        <img src={product.image} alt="" className="w-full h-64 object-cover mb-4" />
        <h2 className="text-2x1 font-bold mb-2">{product.name}</h2>
        <p className='text-lg mb-4'>${product.price}</p>
        <button onClick={() => dispatch(addToCart(product))} className='bg-blue-500 text-white px-4 py-2 rounded-xl'>Add to Cart</button>
    </div>
  )
}

export default productDetails
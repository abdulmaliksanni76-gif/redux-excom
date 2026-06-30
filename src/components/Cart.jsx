import React from 'react'
import { useDispatch } from 'react-redux';
import { removeFromCart } from '../redux/features/CartSlice'; // add this

 const Cart = ({ cart }) => {
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="border p-4 rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-2">Cart</h2>
      {cart.length === 0 && <p>No items</p>}
      {cart.map(item => (
        <div key={item.id} className="flex justify-between items-center mb-2">
          <span>{item.name} x {item.quantity}</span>
          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}
      <hr className="my-2" />
 <p className="font-semibold">Total: ${total}</p>
    </div>
  );
}
export default Cart
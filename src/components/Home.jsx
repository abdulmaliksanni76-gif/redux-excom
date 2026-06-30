import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import Cart from './Cart'

function App() {
  const cart = useSelector(state => state.cart.items);

  return (
    <>
      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Dummy Store</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <ProductList />
          </div>
          <Cart cart={cart} />
        </div>
      </div>
    </>
  )
}

export default App

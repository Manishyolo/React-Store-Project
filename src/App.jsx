import React from 'react'
import Allproducts from './components/Allproducts'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from './components/ProductDetails'

const App = () => {
  return (
    <div>
    
       
      <Routes>
             <Route path="/products" element={<Allproducts />} />
      <Route path="/products/:productId" element={<ProductDetails />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        
        </Routes> 
    </div>
  )
}

export default App
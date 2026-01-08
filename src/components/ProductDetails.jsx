import React, { useEffect, useState } from 'react'
import { getSelectedProduct } from '../api/Productapi';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {

    const {productId} = useParams()

    const [selectedProduct,setselectedProduct] = useState({});
    
    const getData = async()=>{
     const {data} = await getSelectedProduct(productId)
        setselectedProduct(data)
        

    }
 useEffect(()=>{
     getData()
 },[])

 console.log(selectedProduct);
 
  return (
    <div className='w-full h-screen p-[2vw] flex gap-[4vw]'>
        <div className="img-container w-[30vw] h-[40vw] rounded-[1vw] overflow-hidden ">
          <img className='w-full h-full object-cover' src={selectedProduct.image} alt="" />
        </div>
        <div className="info-container w-[40vw] h-[40vw] flex flex-col gap-[2vw]">
         <h2 className='text-[2vw]'>{selectedProduct.category}</h2>
         <h1 className='text-[3vw] font-medium'>{selectedProduct.title}</h1>
         <p className='text-[1.4vw] font-medium'>{selectedProduct.description}</p>
         <h2 className='text-[1.9vw] text-[#6274A5]'>$ {selectedProduct.price} USD</h2>
        </div>
    </div>
  )
}

export default ProductDetails
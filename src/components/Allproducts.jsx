import React, { useContext } from 'react'
import { Productcontext } from '../context/ProductContext'
import { Link } from 'react-router-dom';

const Allproducts = () => {

   const AllProducts = useContext(Productcontext);

   console.log(AllProducts);
   
  return (
    <div className='w-full h-fit p-[2vw]'>
      <h1 className='text-[2vw] '>Featured Products</h1>
       <div className='w-full h-fit flex flex-wrap gap-[2.5vw]'>
        {
             AllProducts.map(({id,category,price,title,image},idx)=>{

              return (
                  <Link to={`/products/${id}`} key={idx}>
              <div className='w-[20vw] mt-[1vw] h-fit p-[1vw] rounded-[1.5vw] bg-[#E6E6F2]'>
                 <div className="img-container overflow-hidden w-full h-[20vw] rounded-[1.5vw] ">
                    <img className='w-full h-full object-cover' src={image} alt="" />
                  </div>
                 <h2 className='text-[black] mt-[.5vw] font-medium text-[1.2vw]'>{category}</h2>
                    <h1 className='text-[black] mt-[.5vw] font-medium text-[1.8vw]'>{title}</h1>
                    <h2 className='text-[#6274A5] mt-[.5vw] font-medium text-[1.5vw]'>$ {price} USD</h2>
              </div>
              
            </Link>
              )

             })
        }
          
          
       </div>

    </div>
  )
}

export default Allproducts
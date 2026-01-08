import axios from 'axios';

export const getAllProducts = async ()=>{
        const data = await axios.get('https://fakestoreapi.com/products');
       
        
        return data;
}

export const getSelectedProduct = async (id)=>{
        const data = await axios.get(`https://fakestoreapi.com/products/${id}`);
        return data;
}
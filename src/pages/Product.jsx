import React, { useEffect, useState } from 'react'
import axios from  "axios";
const Product = () => {


    const[Products,SetProducts]= useState([]);

    useEffect(()=>{
        fetch('http://localhost:7000/products')
        .then(response=>response.json())
        .then((data)=>{SetProducts(data)})

        .catch(error=>console.log(error))
    },[])

    const addtoCart = async (product)=>{
        try{
            await axios.post("http://localhost:7000/Cart",product);
            alert("product added to cart");
        } catch(error){
            console.log(error);
        }
    }
  return (
    <div>

        {Products.length>0?(
        <div className='container'>
            <div className='row'>
                {Products.map((product)=>
                    (<div key={product.id} className='col-md-3 col-lg-3'>
                        <div  >
                            <img src={product.Productsource} alt=""  style={{width:"200px",height:"250px"}} />
                            
                        </div>
                        <div>
                            <span >{product.Productsname}</span>
                            <h4>{product.Price}</h4> 
                            <span style={{textDecoration:"line-through"}}>{product.originalprice}</span>
                            <h5 style={{color:"green"}}>{product.Offer}</h5>
                            <button className='btn btn-warning mt-2 mb-4' onClick={()=>addtoCart(product)}>Add to Cart</button>
                        </div>


                </div>)
            
            )}
                
            </div>



        </div>)
        :(<div>No Products found</div>)}
    </div>
  )
}

export default Product
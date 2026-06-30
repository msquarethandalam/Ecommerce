import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Navigation from '../Navigation';
const Cart = () => {


  const[cart,setcart] = useState([]);
  useEffect(()=>{getCart();},[])


  const getCart = async ()=>{
    const res = await axios.get("http://localhost:7000/Cart");
    setcart(res.data);
  }
  return (
  <>
  <Navigation></Navigation>
  <div className="container " >
      
  {cart.map((item) => (
    <div className="row w-100 mb-4 align-items-center" key={item.id} style={{border:"2px solid lightblue ", borderRadius:"10px"}}>
    
    
      <div className="col-4">
        <img
          src={item.Productsource}
          alt={item.Productsname}
          style={{ width: "200px", height: "200px", objectFit: "contain" }}
        />
      </div>

     
      <div className="col-8">
        <h3 >{item.Productsname}</h3>
        <h3 style={{textDecoration:"line-through",color:"gray"}}>{item.originalprice}</h3>
        <h5>{item.Price}</h5>
        <h6 style={{color:"#34A334"}}>{item.Offer}</h6>

        <div style={{display:"flex" }}>
          <h5 style={{marginRight:"10px"}}><i class="bi bi-save-fill"></i>Save for later</h5>
          <h5 style={{marginRight:"10px"}}><i class="bi bi-bag"></i>Buy now</h5>
          <h5><i class="bi bi-trash3-fill"></i>Remove</h5>

        </div>
      </div>

    </div>
  ))}
</div>
  </>
    
//     <div className="container">
//   {cart.map((item) => (
//     <div className="row align-items-center mb-5" key={item.id}>
      
//       {/* LEFT: Image */}
//       <div className="col-md-4 text-center">
//         <img
//           src={item.Productsource}
//           alt={item.Productsname}
//           className="img-fluid"
//           style={{ maxHeight: "200px", objectFit: "contain" }}
//         />
//       </div>

//       {/* RIGHT: Text */}
//       <div className="col-md-8">
//         <h2>{item.Productsname}</h2>
//         <h4>₹{item.Price}</h4>
//         <h5>{item.Description}</h5>
//       </div>

//     </div>
//   ))}
// </div>

//     <div className="container">
//   {cart.map((item) => (
//     <div className="row align-items-center mb-4" key={item.id}>
      
//       {/* Left: Image */}
//       <div className="col-md-4 ">
//         <img
//           src={item.Productsource}
//           alt={item.Productsname}
//           className="img-fluid"
//           style={{ width: "250px", height: "250px" }}
//         />
//       </div>

//       {/* Right: Text */}
//       <div className="col-md-8">
//         <h3>{item.Productsname}</h3>
//         <h5>{item.Price}</h5>
//         <h6>{item.Description}</h6>
//       </div>

//     </div>
//   ))}
// </div>
    // <div className='container'>

    //   <div className="row  align-items-center">
    //     <div className='col-md-6 col-xl-1 col-lg-1'>
    //       {cart.map((item)=>
          
    //       <div key={item.id}>

    //         <img src={item.Productsource} style={{width:"250px",height:"250px"}} alt="" />

    //         <div className='col-md-6 col-xl-1 col-lg-1'>
    //         <h3>{item.Productsname}</h3>
    //      <h5>{item.Price}</h5>
    //     </div>
    //       </div>)}
      
    //     </div>

        
    //   </div>
    // </div>
    // <div className='container'>
    //   <div className='row'>
    //     <div className='col-lg-1'>
    //       {cart.map((item)=>
    //   (<div key={item.id}>

    //     <div></div>

    //     <img src={item.Productsource} style={{width:"250px",height:"250px"}} alt="" />
    //   <h3>{item.Productsname}</h3>
    //   <h5>{item.Price}</h5>

        
      
    // </div>))}


    //     </div>
    //   </div>
    

    



    // </div>
  )
}

export default Cart
import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <div>

     

        <div className='Nav-page'>
          <div className='container' style={{display:"flex",alignItems:"center"}} >
            <input type='text' placeholder='🔍 Search for Products,Brands and More' style={{margin:"40px",height:"45px", border:"3px solid #2A92E8",borderRadius:"10px",width:"850px" }}></input>
            <i className="bi bi-person-circle" style={{margin:"10px"}} ></i>
            <span>Login</span>
            <i className="bi bi-arrow-down" style={{margin:"10px"}}></i>
            <span>More</span>
            <i className="bi bi-arrow-down" style={{margin:"10px"}}></i>
            <i className="bi bi-cart-plus"></i>
            {/* <span style={{margin:"10px"}} >Cart</span> */}
            <Link to="/cart"  style={{margin:"10px" , textDecoration:"none", color:"black"}}>Cart</Link>
          </div>
            
            


        </div>
    </div>
  )
}

export default Navigation
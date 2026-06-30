import React from 'react'

import Navigation from './Navigation'
import Product from './pages/Product'

const Layout = () => {
  return (
    <div>

        <div>

        <div>
            <Navigation />
          
        </div>
        <div>
          <Product></Product>
        </div>

        </div>
    </div>
  )
}

export default Layout
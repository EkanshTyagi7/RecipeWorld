import React from 'react'
import './Header.css'

function Header() {
  return (
    <div className='headerBlock'>
        <h2 className='brandName'>RecipeWorld</h2>
        <div className='links'>
            <a href="/">Home</a>
            <a href="/">Categories</a>
            <a href="/">Contact</a>
        </div>
      
    </div>
  )
}

export default Header

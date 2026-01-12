import React from 'react'
import Header from '../Header/Header'
import Footer from '../Footer/footer'
import { Outlet } from 'react-router-dom'
function Layout() {
  return (
    <div>
      <Header/>
      <Outlet/> <br /> <br /> <br />
      <Footer/>
    </div>
  )
}

export default Layout

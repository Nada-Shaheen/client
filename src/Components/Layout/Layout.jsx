// import React from 'react'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import ScrollToTop from '../ScrollToTop/ScrollToTop'


export default function Layout() {
  

  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet></Outlet>
      <Footer />
    </>
  )
}

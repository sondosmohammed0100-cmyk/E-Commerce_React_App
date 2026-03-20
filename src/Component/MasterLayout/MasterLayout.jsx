import React from 'react'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'

export default function MasterLayout() {
  return (
      <>
      <Header />
      <NavBar />
      <div className='container-fluid'>
          <div className='row'>
              
              <div className='col-md-9'><Outlet/></div>
          </div>     
      </div>
       
      <Footer />
      </>
        )
      }

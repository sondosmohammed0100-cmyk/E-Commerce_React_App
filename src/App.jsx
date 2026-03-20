import { useState } from 'react'

import './App.css'

import Home from './Component/Home/Home'
import TrackOrder from './Component/TrackOrder/TrackOrder'
import Customer from './Component/Customer/Customer'
import Compare from './Component/Compare/Compare'
import Help from './Component/Help/Help'
import MasterLayout from './Component/MasterLayout/MasterLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NotFound from './Component/NotFound/NotFound'



function App() {
  const routes = createBrowserRouter([
    {
      path: '/',
      element: <MasterLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "trackorder", element: <TrackOrder /> },
        { path: "customer", element: <Customer /> },
        { path: "compare", element: <Compare /> },
        {
          path: "help", element: <Help/>
         
        }



      ]
    }
  ])

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )

}
export default App

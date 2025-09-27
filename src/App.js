import React from 'react'
import Navbar from './Components/Nav/Nav'

import { router } from './routes'
import { RouterProvider } from "react-router-dom";


function App() {
  
 
  return (
    <div>
          <Navbar />
         
          <RouterProvider router={router}/>
 
      
      
    </div>
  )
}

export default App

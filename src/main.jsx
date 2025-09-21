import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import { router } from './Router/router';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='bg-[#121212] full-screen'>
     <RouterProvider router={router} />,
    </div>
  </StrictMode>,
)

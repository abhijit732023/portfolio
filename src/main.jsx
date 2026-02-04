import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {Home,Add_project,} from './file_path.js'
import {createBrowserRouter,RouterProvider,} from 'react-router-dom'
const router=createBrowserRouter([
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'/add',
    element:<Add_project/>
  },

  
],{
  basename:"port"
})
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}>
    <StrictMode>
  </StrictMode>,
  </RouterProvider>
)

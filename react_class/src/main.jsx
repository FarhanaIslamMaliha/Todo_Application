import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import './Index.css'
import firebaseConfig from "./firebaseConfig.js"
import {createBrowserRouter,RouterProvider,} from "react-router";
import About from './pages/About.jsx'

const Layout = () =>{
  return <Layout/>
}


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/about",
    element: <About/>,
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

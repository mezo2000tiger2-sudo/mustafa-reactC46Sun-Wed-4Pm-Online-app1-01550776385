import { useState } from 'react'
import './App.css'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Main from './layout/Main-layout/Main.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Portofolio from './pages/Portofolio/Portofolio.jsx';
import Contact from './pages/Contact/Contact.jsx';


const router = createBrowserRouter([
  {path: '/', element: <Main/>, children:[
    {path: '/Home', element: <Home/>},
    {path: '/About', element: <About/>},
    {path: '/portfolio', element: <Portofolio/>},
    {path: '/contact', element: <Contact/>},
    {index:true, element: <Home/>}
  ]},
  {path: '*', element: <h1>404 Not Found</h1>}
])

function App() {

  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App

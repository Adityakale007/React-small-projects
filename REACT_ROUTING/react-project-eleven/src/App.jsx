import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './components/Home';
import About from './components/ABOUT';
import Dashboard from './components/DASHBOARD';
import Navbar from './components/Navbar';
import ParaComp from './components/ParaComp';
import Cources from './components/Cources';
import Tests from './components/tests';
import Reports from './components/Reports';
import NotFound from './components/NotFound';


const router = createBrowserRouter(
  [
    {
      path:"/",
      element: 
        <div>
          <Navbar />
          <Home />
        </div>
    },

    {
      path:"/about",
      element: 
        <div>
          <Navbar />
          <About />
        </div>
    },

    {
      path:"/dashboard",
      element: 
        <div>
          <Navbar />
          <Dashboard />
        </div>,

        children:
        [
          {
            path: "cources",
            element:<Cources />
          },
          {
            path: "tests",
            element:<Tests />
          },
          {
            path: "reports",
            element:<Reports />
          },
        ]
    },

    {
      path:"/student/:id",
      element:
        <div>
          <Navbar />
          <ParaComp />
        </div>
    },

    {
      path:'*',
      element:<NotFound />
    }
  ]
);


function App() {

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App

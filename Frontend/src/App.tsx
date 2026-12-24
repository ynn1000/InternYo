import {Login} from './pages/login'
import {Register} from './pages/register'
import {Home} from './pages/home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {path:'/home', element: <Home />},
  {path: '/auth/register', element: <Register />},
  {path: '/auth/login', element: <Login/>},

])

export function App() {
  return <RouterProvider router={router}/>
} 
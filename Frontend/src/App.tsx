import {Login} from './pages/login'
import {Register} from './pages/register'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Candidaturas } from './components/Candidaturas/Candidaturas'
import { HomeLayout } from './components/HomeLayout/HomeLayout'

const router = createBrowserRouter([
  {path:'/home', element: <HomeLayout />,
    children:[
      {index: true, element: <Navigate to="candidaturas" replace />},
      {path: "candidaturas", element: <Candidaturas/>}
    ],
  },
  {path: '/auth/register', element: <Register />},
  {path: '/auth/login', element: <Login/>},

])

export function App() {
  return <RouterProvider router={router}/>
} 
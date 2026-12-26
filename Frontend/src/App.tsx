import {Login} from './pages/login'
import {Register} from './pages/register'
import {Home} from './pages/home'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Candidaturas } from './components/Candidaturas/Candidaturas'

const router = createBrowserRouter([
  {path:'/home', element: <Home />,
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
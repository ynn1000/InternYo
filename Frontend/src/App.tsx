import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Candidaturas } from './components/Candidaturas/Candidaturas'
import { HomeLayout } from './components/HomeLayout/HomeLayout'

const router = createBrowserRouter([
  {path: '/', element: <Navigate to="/auth/login" replace />},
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
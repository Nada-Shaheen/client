import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from "./Components/Layout/Layout"
import Home from "./Components/Home/Home"
import Aboutus from './Components/Aboutus/Aboutus'
import Projects from './Components/Projects/Projects'
import Contactus from './Components/Contactus/Contactus'
import Userflow from './Components/Userflow/Userflow'
// import Makedeal from './Components/Makedeal/Makedeal'
import Profile from './Components/Profile/Profile'
import Mydeals from './Components/Mydeals/Mydeals'
import Auth from './Components/Auth/Auth'
import { UserContext } from './Context/UserContext'
import { useContext, useEffect } from 'react'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import NotFound from './Components/NotFound/NotFound'
import Categories from './Components/Categories/Categories'
import Cprojects from './Components/Cprojects/Cprojects'
import Users from './Components/Users/Users'




export default function App() {
    let { setUserToken } = useContext(UserContext)
    useEffect(() => {
        if (localStorage.getItem(`userToken`) !== null) {
            setUserToken(localStorage.getItem(`userToken`))
        }
    }, [])

    let router = createBrowserRouter(
        [
            {
                path: "/", element: <Layout />, children: [
                    { index: true, element: <Home /> },
                    { path: 'aboutus', element: <Aboutus /> },
                    { path: '/serviceandprojects/:service', element: <Projects /> },
                    { path: 'contactus', element: <Contactus /> },
                    {
                        path: 'username', element: <ProtectedRoute><Userflow /></ProtectedRoute> , children: [
                            // {index:true,element:<Makedeal />}, 
                            // { index: true, element: <ProtectedRoute><Makedeal /></ProtectedRoute> },
                            { index:true, element:<ProtectedRoute> <Categories /> </ProtectedRoute>},
                            { path: 'profile', element: <ProtectedRoute><Profile /></ProtectedRoute>  },
                            { path: 'mydeals', element:<ProtectedRoute> <Mydeals /> </ProtectedRoute>},
                            { path: 'projects', element:<ProtectedRoute> <Cprojects /> </ProtectedRoute>},
                            { path: 'users', element:<ProtectedRoute> <Users /> </ProtectedRoute>},
                        ]
                    },
                    { path: 'login', element: <Auth /> },
                    {path: '*', element: <NotFound />}

                ]
            }
        ]
    )

    return (
        <RouterProvider router={router}></RouterProvider>
    )
}


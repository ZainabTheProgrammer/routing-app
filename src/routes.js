import{ createBrowserRouter} from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
export const router= createBrowserRouter([
    {
        path:'/Login',
        element:<Login/>
    },
    {
        path: '/Register',
        element:<Register/>
    }

])


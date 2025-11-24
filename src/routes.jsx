
import  {createBrowserRouter} from 'react-router-dom'     // ---> con esto estariamos creando las rutas 
import Home from '../Pages/Home'
import ListUsers from '../Pages/ListUsers'

const router = createBrowserRouter([


    {
        path: '/',                              //---> ruta principal - va encima del navegador 
        element: <Home/>
    },

    {
        path: 'Lista-de-usuarios',              //---> segunda ruta 
        element: <ListUsers/>,
    }
])

export default router


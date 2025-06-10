import { createBrowserRouter } from "react-router";
import Home from "./Components/Home/Home";
import Body from "./Components/Home/Body";
import Marathons from "./Components/Marathons";
import Dashboard from "./Components/Dashboard";
import SignIn from "./Components/SignIn";
import Signup from "./Components/Signup";


const router = createBrowserRouter([
    {
        path : '/',
        element : <Home/>,
        children : [
            {
                index : true,
                element : <Body/>,
                loader : ()=> fetch('http://localhost:3000/events')
            },
            {
                path : 'marathons',
                element : <Marathons/>,
                loader : ()=> fetch('http://localhost:3000/allevents')
            },
            {
                path : 'dashboard',
                element : <Dashboard/>
            },
            {
                path : '/signin',
                element : <SignIn/>
            },
            {
                path : '/signup',
                element : <Signup/>
            }
        ]
    }
])

export default router ;
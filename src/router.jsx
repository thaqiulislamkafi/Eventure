import { createBrowserRouter } from "react-router";
import Home from "./Components/Home/Home";
import Body from "./Components/Home/Body";
import Marathons from "./Components/Marathons";
import Dashboard from "./Components/Dashboard/Dashboard";
import SignIn from "./Components/SignIn";
import Signup from "./Components/Signup";
import MyMarathons from "./Components/Dashboard/MyMarathons";
import PrivateRoute from "./Components/Provider/PrivateRoute";
import AddMarathon from "./Components/Dashboard/AddMarathon";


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
                path : '/signin',
                element : <SignIn/>
            },
            {
                path : '/signup',
                element : <Signup/>
            },
            {
                path : 'dashboard',
                element : <PrivateRoute><Dashboard/></PrivateRoute>,
                children : [
                    {
                        index :true,
                        element : <MyMarathons/>
                    },
                    {
                        path : 'dashboard/addMarathon',
                        element : <AddMarathon/>
                    }
                ]
            }
        ]
    }
])

export default router ;
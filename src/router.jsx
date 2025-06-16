import { createBrowserRouter } from "react-router";
import Home from "./Components/Home/Home";
import Body from "./Components/Home/Body";
import Marathons from "./Components/Marathons";
import Dashboard from "./Components/Dashboard/Dashboard";
import SignIn from "./Components/SignIn";
import Signup from "./Components/Signup";
import MyMarathons from "./Components/Dashboard/MyMarathons";
import PrivateRoute, { Loading } from "./Components/Provider/PrivateRoute";
import AddMarathon from "./Components/Dashboard/AddMarathon";
import EventDetails from "./EventDetails";
import MarathonRegistration from "./MarathonRegistration";
import MyApply from "./Components/Dashboard/MyApply";
import Error from "./Components/Error";


const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
        errorElement : <Error/>,
        children: [
            {
                index: true,
                element: <Body />,
                hydrateFallbackElement: <Loading />,
                loader: () => fetch('http://localhost:3000/events')
            },
            {
                path: 'marathons',
                element: <Marathons />,
                hydrateFallbackElement: <Loading />,

                loader: () => fetch('http://localhost:3000/allevents')
            },
            {
                path: 'signin',
                element: <SignIn />,
                hydrateFallbackElement: <Loading />

            },
            {
                path: 'signup',
                element: <Signup />,
                hydrateFallbackElement: <Loading />,

            },
            {
                path : 'marathonRegistration/:id',
                element : <PrivateRoute><MarathonRegistration/></PrivateRoute> ,
                hydrateFallbackElement : <Loading/>,
                loader : ({params})=> fetch(`http://localhost:3000/marathon/${params.id}`)
            },
            {
                path : 'eventdetails/:id',
                element : <PrivateRoute><EventDetails/></PrivateRoute>,
                loader : ({params})=> fetch(`http://localhost:3000/marathon/${params.id}`)
            },
            {
                path: 'dashboard',
                element: <PrivateRoute><Dashboard /></PrivateRoute>,
                hydrateFallbackElement: <Loading />,

                children: [
                    {
                        index: true,
                        element: <MyMarathons />
                    },
                    {
                        path: 'dashboard/addMarathon',
                        element: <AddMarathon />
                    },
                    {
                        path : 'dashboard/myapply',
                        element : <MyApply/>,
                    
                    }
                ]
            }
        ]

    },
    {
        path : '*',
        element : <Error/>
    }
])

export default router;
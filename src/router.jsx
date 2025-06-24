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
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: <Body />,
                hydrateFallbackElement: <Loading />,
                loader: () => fetch('http://localhost:3000/events')
            },
            {
                path: 'marathons',
                element: <PrivateRoute><Marathons /></PrivateRoute>,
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
                path: 'marathonRegistration/:id',
                element: <PrivateRoute><MarathonRegistration /></PrivateRoute>,
                hydrateFallbackElement: <Loading />,
                loader: ({ params }) => fetch(`http://localhost:3000/marathon/${params.id}`),
                errorElement : <Error/>
            },
            {
                path: 'eventdetails/:id',
                element: <PrivateRoute><EventDetails /></PrivateRoute>,
                loader: ({ params }) => fetch(`http://localhost:3000/marathon/${params.id}`),
                errorElement: <Error />
            },
            {
                path: 'dashboard',
                element: <PrivateRoute><Dashboard /></PrivateRoute>,
                hydrateFallbackElement: <Loading />,
        
                children: [
                    {
                        // index: true,
                        path : 'myMarathons',
                        element: <MyMarathons />
                    },
                    {
                        path: 'addMarathon',
                        element: <AddMarathon />
                    },
                    {
                        path: 'myapply',
                        element: <MyApply />,
        
                    }
                ]
            },

        ]

    },
    
    {
        path: '*',
        element: <Error />
    }
])

export default router;
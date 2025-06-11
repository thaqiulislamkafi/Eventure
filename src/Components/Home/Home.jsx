import React, { use } from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { Loading } from '../Provider/PrivateRoute';

const Home = () => {

    const {loading} = use(AuthContext)

    if(loading)
        return <Loading/>
        
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default Home;
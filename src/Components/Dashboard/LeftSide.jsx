import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { NavLink } from 'react-router';

const LeftSide = () => {

    const {user} = use(AuthContext)

    return (
        <div>
            
            <p className='p-3'>DashBoard</p>

            <div className='flex items-center gap-3 p-3 my-2'>
                <div className='w-8 rounded-lg'><img className='rounded-lg' src={user?.photoURL} alt="" /></div>
                <div className='text-xs'> 
                    <p>{user?.displayName}</p>
                    <p>{user?.email}</p>
                </div>
            </div>
            <div className="divider"></div>
            <p className='text-sm p-3'>Pages</p>
            <div>
                <div><NavLink to={'/dashboard'} className='btn btn-ghost w-full'>My Marathons</NavLink></div>

                <div><NavLink to={'dashboard/addMarathon'} className='btn btn-ghost w-full'>Add Marathon</NavLink></div>

                <div><NavLink to={'dashboard/myapply'} className='btn btn-ghost w-full'>My Apply</NavLink></div>
            </div>
        </div>
    );
};

export default LeftSide;
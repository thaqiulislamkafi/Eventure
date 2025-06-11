import React from 'react';
import LeftSide from './LeftSide';
import { Outlet } from 'react-router';

const Dashboard = () => {
    return (
        <div>
            <div className='sora-font w-[85.94vw] mx-auto grid lg:grid-cols-12 gap-5 '>
                <aside className='col-span-3 bg-gray-50'>
                    <LeftSide/>
                </aside>
                <aside className='col-span-9 bg-gray-50'>
                    <Outlet></Outlet>
                </aside>
            </div>
        </div>
    );
};

export default Dashboard;
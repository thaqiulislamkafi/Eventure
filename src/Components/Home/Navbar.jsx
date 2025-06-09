import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="navbar Navbar-three-colomn sora-font w-[85.94vw] mx-auto">
                <div className="navbar-start">
                    <div className="lg:hidden drawer ">
                        <input id="my-drawer" type="checkbox" className="drawer-toggle" />
                        <div className="drawer-content">
                            {/* Page content here */}
                            <label htmlFor="my-drawer" className="btn  btn-ghost btn-circle">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
                            </label>

                        </div>
                        <div className=" drawer-side z-50 ">
                            <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay "></label>
                            <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4 max-w-1/2">
                                {/* Sidebar content here */}
                                <li><a>Sidebar Item 1</a></li>
                                <li><a>Sidebar Item 2</a></li>
                            </ul>
                        </div>
                    </div>
                    <a className="btn btn-ghost text-xl">Eventure</a>
                </div>
                <div className=" navbar-center hidden lg:flex">
                    <ul className="Nav-mid menu menu-horizontal px-1">
                        <li><NavLink to={'/'}>Home</NavLink></li>
                        <li><NavLink to={'/marathons'}>Marathons</NavLink> </li>
                        <li><NavLink to={'/dashboard'}>Dashboard</NavLink></li>
                    </ul>
                </div>
                <div className="flex items-center gap-5">
                    <Link to={'/signin'} className="btn btn-sm px-4 rounded-3xl">Sign In</Link>
                    <Link to={'/signup'} className="btn btn-sm px-4 rounded-3xl md:flex hidden">Register</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
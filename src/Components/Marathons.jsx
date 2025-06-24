import React from 'react';
import { useLoaderData } from 'react-router';
import { Event } from './Home/Body';
import { Helmet } from 'react-helmet-async';

const Marathons = () => {

    const allevents = useLoaderData();

    return (
        <div>
            
            <Helmet>
                <title>Marathons</title>
            </Helmet>
            
            <div className='w-[85.94vw] mx-auto my-30'>
                <p className='text-4xl text-center poppins font-bold my-10'>All Events</p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>

                    {
                        allevents.map(event => <Event key={event._id} event={event}></Event>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Marathons;
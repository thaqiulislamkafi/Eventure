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
                <p className='text-4xl text-center poppins font-bold mt-10'>All Events</p>
                <p className='text-lg text-center poppins my-4 mb-16'>Explore a complete timeline of events, starting from the most recent ones. This page includes both upcoming and already held events to keep you informed and inspired.
                </p>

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
import React from 'react';
import Banner from './Banner';
import { Link, useLoaderData } from 'react-router';

const Body = () => {

    const events = useLoaderData();

    return (
        <div>
            <Banner />
            <div className='w-[85.94vw] mx-auto my-30'>
                <p className='text-4xl text-center poppins font-bold my-10'>Events</p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>

                    {
                        events.map(event => <Event key={event._id} event={event}></Event>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Body;

export const Event = ({ event }) => {

    return (
        <>
            <div className=''>
                <div className=' shadow-sm p-5 flex flex-col gap-6 rounded-xl sora-font'>
                    <div className='bg-gray-100 md:p-4 rounded-xl w-full h-auto'><img className='rounded-xl h-48 w-full' src={event.thumbnail} alt="" /></div>
                    <div className='text-start'>
                        <div className='flex gap-3 font-medium'>
                            <p className='text-[#23BE0A] text-xs px-3 py-2 bg-[#22be0a1e] rounded-2xl'># Available </p>
                            <p className='text-[#176AE5] text-xs px-3 py-2 bg-[#1769e51c] rounded-2xl'># {event.category}</p>
                        </div>
                        <p className='font-bold my-2 text-xl'>{event.name}</p>
                        <p className='text-gray-700 my-1 text-sm'>Location : {event.location}</p>
                        <div className='flex items-center justify-between'>
                            <p className='text-gray-700 my-1 text-sm font-medium'> Event Start  : {event.event_start}</p>
                            {/* <p className='text-gray-700 my-1 text-sm font-medium'> Date : {event.date}</p> */}
                        </div>
                        <p className='text-gray-700 my-1 text-sm '>Total Registration  : <span className='text-[#23BE0A] font-bold'>{event.count}</span></p>

                        <div>
                            <Link to={`/eventdetails/${event._id}`}>
                                <button className='btn rounded-4xl  my-2 btn-sm'>View more</button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';

const MyMarathons = () => {

    const {user} = use(AuthContext) ;

    const [marathons, setMarathons] = useState() ;

    useEffect(()=>{

        fetch(`http://localhost:3000/postedEvents?email=${user?.email}`)
        .then(res => res.json())
        .then(data => setMarathons(data))

    },[])

    return (
        <div>
            <div className='my-10'>
                <p className='text-center text-2xl font-bold my-3'>My Marathons</p>

                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th></th>
                                <th>Marathon Name</th>
                                <th>Location</th>
                                <th>Deadline</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}

                            {
                                marathons?.map((marathon,index) => <Marathon index={index} marathon={marathon} ></Marathon>)
                            }
                            

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyMarathons;

const Marathon = ({index,marathon}) => {

    return (
        <>
            <tr>
                <th>{index+1}</th>
                <td>{marathon?.name}</td>
                <td>{marathon?.location}</td>
                <td>{marathon?.deadline_date}</td>
            </tr>


        </>
    );
};
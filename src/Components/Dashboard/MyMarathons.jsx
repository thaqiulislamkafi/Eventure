import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { MdEdit } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import { Link } from 'react-router';
import axios from 'axios';
import Swal from 'sweetalert2';
const MyMarathons = () => {

    const { user } = use(AuthContext);

    const [marathons, setMarathons] = useState();

    useEffect(() => {

        fetch(`http://localhost:3000/postedEvents?email=${user?.email}`)
            .then(res => res.json())
            .then(data => setMarathons(data))

    }, [])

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
                                <th>Edit/View</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}

                            {
                                marathons?.map((marathon, index) => <Marathon index={index} marathon={marathon} marathons={marathons} setMarathons={setMarathons} ></Marathon>)
                            }


                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyMarathons;

const Marathon = ({ index, marathon, marathons, setMarathons }) => {

    const handleDelete = () => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                axios.delete(`http://localhost:3000/marathon/${marathon._id}`)
                    .then(res => {
                        
                            const newMarathons = marathons.filter(data => data._id != marathon._id);
                            setMarathons(newMarathons);

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                    
                    })
                    .catch(error=>console.log(error))


            }
        });


    }

    return (
        <>
            <tr>
                <th>{index + 1}</th>
                <td>{marathon?.name}</td>
                <td>{marathon?.location}</td>
                <td>{marathon?.deadline_date}</td>
                <td className='flex gap-2'>
                    <button className='btn btn-xs'><MdEdit /></button>

                    <button onClick={handleDelete} className='btn btn-xs'><AiFillDelete /></button>
                </td>
            </tr>


        </>
    );
};
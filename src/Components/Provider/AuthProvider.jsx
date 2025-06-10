import { onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../Firebase/authentication';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null) ;
    const [loading, setLoading] = useState(true);

    useEffect(()=>{

        const unSubcribe = onAuthStateChanged(auth, (user)=> {
            setUser(user) ;
            setLoading(false);
            console.log("barbar print");
        })

        return unSubcribe ;
    },[user])

    const AuthData = {
        user,
        setUser,
        loading,
        setLoading
    }

    return <AuthContext value={AuthData}>{children}</AuthContext>
};

export default AuthProvider;
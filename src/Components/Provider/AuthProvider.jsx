import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null) ;
    const [loading, setLoading] = useState(true);

    const AuthData = {
        user,
        setUser,
        loading,
        setLoading
    }

    return <AuthContext value={AuthData}>{children}</AuthContext>
};

export default AuthProvider;
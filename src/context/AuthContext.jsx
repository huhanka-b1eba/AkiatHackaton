import React, {createContext, useState} from 'react';

export const AuthContext = createContext(null);

    const [isAuth, setIsAuth] = useState(false);

const AuthProvider = () => {
    return (
        <AuthContext.Provider value={{
            isAuth,
            setIsAuth
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
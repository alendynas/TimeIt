import { createContext, useContext, useState } from 'react';

import {
    loginUser,
    registerUser,
    logoutUser,
    getCurrentUser,
    getToken,
} from '../services/authService';


const AuthContext = createContext(null);

const DEMO_AUTH_KEY = "timeit.demoSignedIn";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        const demoSignedIn = sessionStorage.getItem(DEMO_AUTH_KEY) === "true";

        return Boolean(getToken()) || demoSignedIn;
    });

    function loginDemo(userData = null) {
        sessionStorage.setItem(DEMO_AUTH_KEY, "true");
        setIsLoggedIn(true);
        setUser(userData);
    }

    async function login(credentials) {
        const response = await loginUser(credentials);
        const userData = response?.user || null;
        sessionStorage.removeItem(DEMO_AUTH_KEY);
        setIsLoggedIn(true);
        setUser(userData);
        return response;
    }

    async function register(userData) {
        const response = await registerUser(userData);
        const registeredUser = response?.user || null;
        
        if (getToken()) {
            sessionStorage.removeItem(DEMO_AUTH_KEY);
            setIsLoggedIn(true);
            setUser(registeredUser);
        }

        return response;
    }

    async function refreshUser() {
        if (!getToken()) {
            return null;
        }

        const currentUser = await getCurrentUser();
        setUser(currentUser);

        return currentUser;
    }

    async function logout() {
        try {
            if (getToken()) {
                await logoutUser();
            }
        } finally {
            sessionStorage.removeItem(DEMO_AUTH_KEY);
            setIsLoggedIn(false);
            setUser(null);
        }
    }

    const value = {
        user,
        isLoggedIn,
        login,
        loginDemo,
        register,
        refreshUser,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth has to be used within an AuthProvider");
    
    }
    return context;
}
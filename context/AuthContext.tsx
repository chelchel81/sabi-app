import React, { createContext, useState, useCallback, ReactNode } from 'react';
import { User } from '../types/index';
import { currentUser as mockUser } from '../constants/mockData';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (phone: string, password: string) => Promise<void>;
    register: (name: string, phone: string, email: string, password: string) => Promise<void>;
    verifyOTP: (otp: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (data: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    login: async () => { },
    register: async () => { },
    verifyOTP: async () => false,
    logout: () => { },
    updateProfile: () => { },
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const login = useCallback(async (_phone: string, _password: string) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setUser(mockUser);
        setIsAuthenticated(true);
        setIsLoading(false);
    }, []);

    const register = useCallback(async (_name: string, _phone: string, _email: string, _password: string) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
    }, []);

    const verifyOTP = useCallback(async (_otp: string) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser(mockUser);
        setIsAuthenticated(true);
        setIsLoading(false);
        return true;
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        setIsAuthenticated(false);
    }, []);

    const updateProfile = useCallback((data: Partial<User>) => {
        setUser((prev: User | null) => prev ? { ...prev, ...data } : null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, verifyOTP, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '@/types';
import { hashPassword, verifyPassword, generateId, isValidEmail, isValidPassword } from '@/utils/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'cricket_bat_users';
const CURRENT_USER_KEY = 'cricket_bat_current_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const loadUser = () => {
            try {
                const storedUser = localStorage.getItem(CURRENT_USER_KEY);
                if (storedUser) {
                    const parsedUser = JSON.parse(storedUser);
                    setUser(parsedUser);
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.error('Error loading user:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadUser();
    }, []);

    // Save user to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(CURRENT_USER_KEY);
        }
    }, [user]);

    const register = async (name: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
        try {
            // Validation
            if (!name.trim()) {
                return { success: false, message: 'Name is required' };
            }

            if (!isValidEmail(email)) {
                return { success: false, message: 'Invalid email format' };
            }

            if (!isValidPassword(password)) {
                return { success: false, message: 'Password must be at least 8 characters with letters and numbers' };
            }

            // Check if user already exists
            const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
            const users: User[] = usersJson ? JSON.parse(usersJson) : [];

            const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                return { success: false, message: 'Email already registered' };
            }

            // Create new user
            const passwordHash = await hashPassword(password);
            const newUser: User = {
                id: generateId(),
                name: name.trim(),
                email: email.toLowerCase().trim(),
                passwordHash,
            };

            // Save to users array
            users.push(newUser);
            localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

            return { success: true, message: 'Registration successful! Please login.' };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Registration failed. Please try again.' };
        }
    };

    const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
        try {
            // Validation
            if (!email || !password) {
                return { success: false, message: 'Email and password are required' };
            }

            // Get users from localStorage
            const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
            const users: User[] = usersJson ? JSON.parse(usersJson) : [];

            // Find user
            const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
            if (!foundUser) {
                return { success: false, message: 'Invalid email or password' };
            }

            // Verify password
            const isValid = await verifyPassword(password, foundUser.passwordHash);
            if (!isValid) {
                return { success: false, message: 'Invalid email or password' };
            }

            // Set user as logged in
            setUser(foundUser);
            setIsAuthenticated(true);

            return { success: true, message: 'Login successful!' };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Login failed. Please try again.' };
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem(CURRENT_USER_KEY);
    };

    const updateProfileImage = (base64Image: string) => {
        if (user) {
            const updatedUser = { ...user, profileImage: base64Image };
            setUser(updatedUser);
            // localStorage update for current user is handled by useEffect

            // Also update the user in the users array in localStorage
            const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
            if (usersJson) {
                const users = JSON.parse(usersJson);
                const updatedUsers = users.map((u: User) =>
                    u.email === user.email ? updatedUser : u
                );
                localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
            }
        }
    };

    if (isLoading) {
        return null; // or a loading spinner
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, register, login, logout, updateProfileImage }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

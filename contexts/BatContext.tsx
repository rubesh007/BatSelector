'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Bat, BatContextType } from '@/types';

const BatContext = createContext<BatContextType | undefined>(undefined);

const COMPARE_STORAGE_KEY = 'cricket_bat_compare';
const MAX_COMPARE_BATS = 2;

export function BatProvider({ children }: { children: React.ReactNode }) {
    const [selectedBats, setSelectedBats] = useState<Bat[]>([]);

    // Load selected bats from localStorage on mount
    useEffect(() => {
        try {
            const storedBats = localStorage.getItem(COMPARE_STORAGE_KEY);
            if (storedBats) {
                const parsedBats = JSON.parse(storedBats);
                setSelectedBats(parsedBats);
            }
        } catch (error) {
            console.error('Error loading selected bats:', error);
        }
    }, []);

    // Save selected bats to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(selectedBats));
    }, [selectedBats]);

    const addToCompare = (bat: Bat): boolean => {
        // Check if already in compare list
        if (selectedBats.some(b => b.id === bat.id)) {
            return false;
        }

        // Check if max limit reached
        if (selectedBats.length >= MAX_COMPARE_BATS) {
            return false;
        }

        setSelectedBats(prev => [...prev, bat]);
        return true;
    };

    const removeFromCompare = (batId: string) => {
        setSelectedBats(prev => prev.filter(bat => bat.id !== batId));
    };

    const clearCompare = () => {
        setSelectedBats([]);
    };

    const isInCompare = (batId: string): boolean => {
        return selectedBats.some(bat => bat.id === batId);
    };

    return (
        <BatContext.Provider
            value={{
                selectedBats,
                addToCompare,
                removeFromCompare,
                clearCompare,
                isInCompare
            }}
        >
            {children}
        </BatContext.Provider>
    );
}

export function useBat() {
    const context = useContext(BatContext);
    if (context === undefined) {
        throw new Error('useBat must be used within a BatProvider');
    }
    return context;
}

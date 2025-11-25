'use client';

import { useState, useMemo } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import BatCard from '@/components/BatCard';
import { BatGridSkeleton } from '@/components/LoadingSkeleton';
import batsData from '@/data/bats.json';
import { Bat } from '@/types';

const allBats = batsData as Bat[];

export default function BatsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [priceRange, setPriceRange] = useState('All');
    const [loading, setLoading] = useState(false);

    // Filter bats based on search and filters
    const filteredBats = useMemo(() => {
        let filtered = allBats;

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(bat =>
                bat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                bat.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                bat.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Type filter
        if (typeFilter !== 'All') {
            filtered = filtered.filter(bat => bat.type === typeFilter);
        }

        // Price range filter
        if (priceRange !== 'All') {
            const [min, max] = priceRange.split('-').map(Number);
            filtered = filtered.filter(bat => {
                if (max) {
                    return bat.price >= min && bat.price <= max;
                } else {
                    return bat.price >= min;
                }
            });
        }

        return filtered;
    }, [searchQuery, typeFilter, priceRange]);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 animate-fade-in">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Browse Cricket Bats
                        </h1>
                        <p className="text-lg text-gray-600">
                            Explore our collection of {allBats.length} premium cricket bats
                        </p>
                    </div>

                    {/* Filters */}
                    <div className="card mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Search */}
                            <div>
                                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                                    Search
                                </label>
                                <input
                                    id="search"
                                    type="text"
                                    className="input-field"
                                    placeholder="Search by name or type..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Type Filter */}
                            <div>
                                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                                    Bat Type
                                </label>
                                <select
                                    id="type"
                                    className="input-field"
                                    value={typeFilter}
                                    onChange={(e) => setTypeFilter(e.target.value)}
                                >
                                    <option value="All">All Types</option>
                                    <option value="English Willow">English Willow</option>
                                    <option value="Kashmir Willow">Kashmir Willow</option>
                                    <option value="Tennis Ball">Tennis Ball</option>
                                    <option value="Youth">Youth</option>
                                    <option value="Junior">Junior</option>
                                </select>
                            </div>

                            {/* Price Range */}
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                                    Price Range
                                </label>
                                <select
                                    id="price"
                                    className="input-field"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                >
                                    <option value="All">All Prices</option>
                                    <option value="0-2000">Under ₹2,000</option>
                                    <option value="2000-5000">₹2,000 - ₹5,000</option>
                                    <option value="5000-10000">₹5,000 - ₹10,000</option>
                                    <option value="10000-20000">₹10,000 - ₹20,000</option>
                                    <option value="20000-99999">Above ₹20,000</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                                Showing {filteredBats.length} of {allBats.length} bats
                            </p>
                            {(searchQuery || typeFilter !== 'All' || priceRange !== 'All') && (
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setTypeFilter('All');
                                        setPriceRange('All');
                                    }}
                                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                                >
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Bats Grid */}
                    {loading ? (
                        <BatGridSkeleton />
                    ) : filteredBats.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                            {filteredBats.map(bat => (
                                <BatCard key={bat.id} bat={bat} />
                            ))}
                        </div>
                    ) : (
                        <div className="card text-center py-12">
                            <p className="text-gray-600 text-lg">No bats found matching your criteria</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setTypeFilter('All');
                                    setPriceRange('All');
                                }}
                                className="mt-4 btn-primary"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}

'use client';

import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import ComparisonTable from '@/components/ComparisonTable';
import { useBat } from '@/contexts/BatContext';

export default function ComparePage() {
    const { selectedBats, clearCompare } = useBat();

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 animate-fade-in">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Compare Cricket Bats
                        </h1>
                        <p className="text-lg text-gray-600">
                            {selectedBats.length === 0
                                ? 'Select up to 2 bats to compare them side-by-side'
                                : `Comparing ${selectedBats.length} bat${selectedBats.length > 1 ? 's' : ''}`}
                        </p>
                    </div>

                    {selectedBats.length > 0 && (
                        <div className="mb-6 flex justify-end">
                            <button
                                onClick={clearCompare}
                                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
                            >
                                Clear Comparison
                            </button>
                        </div>
                    )}

                    <div className="animate-fade-in">
                        <ComparisonTable bats={selectedBats} />
                    </div>

                    {selectedBats.length === 0 && (
                        <div className="text-center mt-8">
                            <Link href="/bats" className="btn-primary inline-block">
                                Browse Bats
                            </Link>
                        </div>
                    )}

                    {selectedBats.length === 1 && (
                        <div className="card mt-8 bg-yellow-50 border border-yellow-200">
                            <p className="text-yellow-800 text-center">
                                Add one more bat to see a side-by-side comparison
                            </p>
                            <div className="text-center mt-4">
                                <Link href="/bats" className="btn-primary inline-block">
                                    Add Another Bat
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}

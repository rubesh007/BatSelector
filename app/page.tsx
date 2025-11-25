'use client';

import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage() {
    const { user } = useAuth();

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-cricket-green to-primary-800 text-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center animate-fade-in">
                            <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                                Welcome, {user?.name}! 🏏
                            </h1>
                            <p className="text-xl md:text-2xl text-primary-100 mb-8">
                                Find Your Perfect Cricket Bat
                            </p>
                            <p className="text-lg text-primary-200 max-w-2xl mx-auto">
                                Get personalized recommendations based on your height, age, and skill level.
                                Compare bats side-by-side and make an informed decision.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Get Recommendation */}
                        <Link href="/recommend" className="group">
                            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-5xl mb-4">🎯</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    Get Recommendation
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Answer a few questions about your height, age, and experience level to get personalized bat recommendations.
                                </p>
                                <div className="text-primary-600 font-medium group-hover:underline">
                                    Start Now →
                                </div>
                            </div>
                        </Link>

                        {/* Browse Bats */}
                        <Link href="/bats" className="group">
                            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-5xl mb-4">🏏</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    Browse All Bats
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Explore our comprehensive collection of cricket bats including English willow, Kashmir willow, and junior bats.
                                </p>
                                <div className="text-primary-600 font-medium group-hover:underline">
                                    View Collection →
                                </div>
                            </div>
                        </Link>

                        {/* Compare Bats */}
                        <Link href="/compare" className="group">
                            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-5xl mb-4">⚖️</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    Compare Bats
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Select up to 2 bats and compare them side-by-side to see detailed specifications and differences.
                                </p>
                                <div className="text-primary-600 font-medium group-hover:underline">
                                    Compare Now →
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Info Section */}
                <div className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                            Why Choose the Right Bat?
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex items-start space-x-4">
                                <div className="text-3xl">✅</div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Better Performance</h3>
                                    <p className="text-gray-600">
                                        The right bat improves your timing, power, and overall batting performance.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="text-3xl">✅</div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Injury Prevention</h3>
                                    <p className="text-gray-600">
                                        Using a bat suited to your height and strength reduces the risk of injuries.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="text-3xl">✅</div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Skill Development</h3>
                                    <p className="text-gray-600">
                                        Proper equipment helps you develop correct technique and build confidence.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="text-3xl">✅</div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Value for Money</h3>
                                    <p className="text-gray-600">
                                        Make an informed decision and invest in a bat that truly suits your needs.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}

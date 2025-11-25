'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import BatCard from '@/components/BatCard';
import { getBatRecommendations, feetToCm } from '@/utils/recommendations';
import batsData from '@/data/bats.json';
import { Bat } from '@/types';

const allBats = batsData as Bat[];

export default function RecommendPage() {
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ft'>('cm');
    const [heightCm, setHeightCm] = useState('');
    const [heightFeet, setHeightFeet] = useState('');
    const [heightInches, setHeightInches] = useState('');
    const [ageGroup, setAgeGroup] = useState('');
    const [experienceLevel, setExperienceLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Professional'>('Beginner');
    const [recommendation, setRecommendation] = useState<any>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Calculate height in cm
        let height = 0;
        if (heightUnit === 'cm') {
            height = parseFloat(heightCm);
        } else {
            const feet = parseFloat(heightFeet) || 0;
            const inches = parseFloat(heightInches) || 0;
            height = feetToCm(feet, inches);
        }

        if (!height || !ageGroup || !experienceLevel) {
            alert('Please fill in all fields');
            return;
        }

        const result = getBatRecommendations(
            { height, ageGroup, experienceLevel },
            allBats
        );

        setRecommendation(result);
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 animate-fade-in">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Get Your Bat Recommendation
                        </h1>
                        <p className="text-lg text-gray-600">
                            Tell us about yourself and we'll recommend the perfect bat for you
                        </p>
                    </div>

                    {/* Form */}
                    <div className="max-w-2xl mx-auto mb-12">
                        <form onSubmit={handleSubmit} className="card space-y-6">
                            {/* Height Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Your Height
                                </label>
                                <div className="flex gap-4 mb-2">
                                    <button
                                        type="button"
                                        onClick={() => setHeightUnit('cm')}
                                        className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${heightUnit === 'cm'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                    >
                                        Centimeters
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setHeightUnit('ft')}
                                        className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${heightUnit === 'ft'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                    >
                                        Feet & Inches
                                    </button>
                                </div>

                                {heightUnit === 'cm' ? (
                                    <input
                                        type="number"
                                        className="input-field"
                                        placeholder="e.g., 170"
                                        value={heightCm}
                                        onChange={(e) => setHeightCm(e.target.value)}
                                        min="100"
                                        max="250"
                                    />
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <input
                                                type="number"
                                                className="input-field"
                                                placeholder="Feet"
                                                value={heightFeet}
                                                onChange={(e) => setHeightFeet(e.target.value)}
                                                min="3"
                                                max="8"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                type="number"
                                                className="input-field"
                                                placeholder="Inches"
                                                value={heightInches}
                                                onChange={(e) => setHeightInches(e.target.value)}
                                                min="0"
                                                max="11"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Age Group */}
                            <div>
                                <label htmlFor="ageGroup" className="block text-sm font-medium text-gray-700 mb-2">
                                    Age Group
                                </label>
                                <select
                                    id="ageGroup"
                                    className="input-field"
                                    value={ageGroup}
                                    onChange={(e) => setAgeGroup(e.target.value)}
                                    required
                                >
                                    <option value="">Select age group</option>
                                    <option value="5-8 years">5-8 years</option>
                                    <option value="9-11 years">9-11 years</option>
                                    <option value="12-14 years">12-14 years</option>
                                    <option value="15-17 years">15-17 years</option>
                                    <option value="18+ years">18+ years</option>
                                </select>
                            </div>

                            {/* Experience Level */}
                            <div>
                                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                                    Experience Level
                                </label>
                                <select
                                    id="experience"
                                    className="input-field"
                                    value={experienceLevel}
                                    onChange={(e) => setExperienceLevel(e.target.value as any)}
                                    required
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                    <option value="Professional">Professional</option>
                                </select>
                            </div>

                            <button type="submit" className="w-full btn-primary">
                                Get Recommendation
                            </button>
                        </form>
                    </div>

                    {/* Recommendation Results */}
                    {recommendation && (
                        <div className="animate-slide-up">
                            <div className="card max-w-4xl mx-auto mb-8 bg-gradient-to-r from-primary-50 to-cricket-willow/20">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                    Your Recommendation: {recommendation.handleType === 'SH' ? 'Short Handle (SH)' : 'Long Handle (LH)'}
                                </h2>
                                <p className="text-gray-700">{recommendation.explanation}</p>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                    Recommended Bats ({recommendation.recommendedBats.length})
                                </h3>
                                {recommendation.recommendedBats.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {recommendation.recommendedBats.map((bat: Bat) => (
                                            <BatCard key={bat.id} bat={bat} />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="card text-center">
                                        <p className="text-gray-600">
                                            No bats found matching your criteria. Try adjusting your filters or browse all bats.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}

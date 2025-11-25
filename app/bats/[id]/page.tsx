'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useBat } from '@/contexts/BatContext';
import batsData from '@/data/bats.json';
import { Bat } from '@/types';

const allBats = batsData as Bat[];

export default function BatDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { addToCompare, removeFromCompare, isInCompare, selectedBats } = useBat();

    const bat = allBats.find(b => b.id === id);

    if (!bat) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-gray-50 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="card text-center py-12">
                            <h1 className="text-2xl font-bold text-gray-900 mb-4">Bat Not Found</h1>
                            <p className="text-gray-600 mb-6">The bat you're looking for doesn't exist.</p>
                            <Link href="/bats" className="btn-primary inline-block">
                                Browse All Bats
                            </Link>
                        </div>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    const inCompare = isInCompare(bat.id);

    const handleCompareClick = () => {
        if (inCompare) {
            removeFromCompare(bat.id);
        } else {
            const added = addToCompare(bat);
            if (!added && selectedBats.length >= 2) {
                alert('You can only compare 2 bats at a time. Please remove one first.');
            }
        }
    };

    // Related bats (same type, excluding current)
    const relatedBats = allBats
        .filter(b => b.type === bat.type && b.id !== bat.id)
        .slice(0, 3);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    <button
                        onClick={() => router.back()}
                        className="mb-6 text-primary-600 hover:text-primary-700 font-medium flex items-center"
                    >
                        ← Back
                    </button>

                    {/* Bat Details */}
                    <div className="card mb-8 animate-fade-in">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Image */}
                            {/* Image */}
                            <div className="relative h-96 rounded-lg overflow-hidden">
                                {/* Dynamic Background */}
                                {/* Background */}
                                {/* Background */}
                                <div className="absolute inset-0 z-0 bg-white"></div>

                                {/* Main Image */}
                                <div className="relative z-10 h-full w-full">
                                    <Image
                                        src={bat.image}
                                        alt={bat.name}
                                        fill
                                        className="object-contain mix-blend-multiply"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        priority
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = '/images/placeholder-bat.png';
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Info */}
                            <div>
                                <div className="mb-4">
                                    <span className="inline-block bg-primary-100 text-primary-800 text-sm px-3 py-1 rounded-full font-medium">
                                        {bat.type}
                                    </span>
                                </div>

                                <h1 className="text-3xl font-bold text-gray-900 mb-4">{bat.name}</h1>

                                <div className="text-4xl font-bold text-primary-600 mb-6">
                                    ₹{bat.price.toLocaleString()}
                                </div>

                                <p className="text-gray-700 mb-6">{bat.description}</p>

                                {/* Actions */}
                                <div className="flex gap-4 mb-8">
                                    <button
                                        onClick={handleCompareClick}
                                        className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${inCompare
                                            ? 'bg-red-600 hover:bg-red-700 text-white'
                                            : 'bg-primary-600 hover:bg-primary-700 text-white'
                                            }`}
                                    >
                                        {inCompare ? 'Remove from Compare' : 'Add to Compare'}
                                    </button>
                                    {selectedBats.length === 2 && (
                                        <Link href="/compare" className="btn-secondary flex-1 text-center">
                                            View Comparison
                                        </Link>
                                    )}
                                </div>

                                {/* Specifications */}
                                <div className="border-t pt-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Specifications</h2>
                                    <div className="space-y-3">
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Weight:</span>
                                            <span className="text-gray-900">{bat.weight}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Sweet Spot:</span>
                                            <span className="text-gray-900">{bat.sweetSpot}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Edge Thickness:</span>
                                            <span className="text-gray-900">{bat.edgeThickness}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Spine Height:</span>
                                            <span className="text-gray-900">{bat.spineHeight}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Balance:</span>
                                            <span className="text-gray-900">{bat.balance}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Handle Type:</span>
                                            <span className="text-gray-900">{bat.handleType}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Recommended Age:</span>
                                            <span className="text-gray-900">{bat.recommendedAge}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="font-medium text-gray-700">Skill Level:</span>
                                            <span className="text-gray-900">{bat.recommendedSkill}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Bats */}
                    {relatedBats.length > 0 && (
                        <div className="animate-slide-up">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Bats</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {relatedBats.map(relatedBat => (
                                    <Link
                                        key={relatedBat.id}
                                        href={`/bats/${relatedBat.id}`}
                                        className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                                    >
                                        <div className="relative h-80 rounded-lg mb-4 overflow-hidden">
                                            {/* Dynamic Background */}
                                            {/* Background */}
                                            {/* Background */}
                                            <div className="absolute inset-0 z-0 bg-white"></div>

                                            {/* Main Image */}
                                            <div className="relative z-10 h-full w-full">
                                                <Image
                                                    src={relatedBat.image}
                                                    alt={relatedBat.name}
                                                    fill
                                                    className="object-contain mix-blend-multiply"
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                />
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-gray-900 mb-2">{relatedBat.name}</h3>
                                        <p className="text-2xl font-bold text-primary-600">
                                            ₹{relatedBat.price.toLocaleString()}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}

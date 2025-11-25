'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bat } from '@/types';
import { useBat } from '@/contexts/BatContext';

interface BatCardProps {
    bat: Bat;
}

export default function BatCard({ bat }: BatCardProps) {
    const { addToCompare, removeFromCompare, isInCompare, selectedBats } = useBat();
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

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Image */}
            {/* Image */}
            <div className="relative h-80 overflow-hidden group">
                {/* Dynamic Background */}
                {/* Background */}
                <div className="absolute inset-0 z-0 bg-white"></div>

                {/* Main Image */}
                <div className="relative z-10 h-full w-full">
                    <Image
                        src={bat.image}
                        alt={bat.name}
                        fill
                        className="object-contain mix-blend-multiply"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        onError={(e) => {
                            // Fallback to placeholder if image fails to load
                            e.currentTarget.src = '/placeholder-bat.png';
                        }}
                    />
                </div>

                <div className="absolute top-2 right-2 z-20">
                    <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                        {bat.type}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                    {bat.name}
                </h3>

                <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <div className="flex justify-between">
                        <span>Weight:</span>
                        <span className="font-medium">{bat.weight}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Handle:</span>
                        <span className="font-medium">{bat.handleType}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Skill Level:</span>
                        <span className="font-medium">{bat.recommendedSkill}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-primary-600">
                        ₹{bat.price.toLocaleString()}
                    </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                    <Link
                        href={`/bats/${bat.id}`}
                        className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center py-2 px-4 rounded-md transition-colors text-sm font-medium"
                    >
                        View Details
                    </Link>
                    <button
                        onClick={handleCompareClick}
                        className={`px-4 py-2 rounded-md transition-colors text-sm font-medium ${inCompare
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                            }`}
                        title={inCompare ? 'Remove from compare' : 'Add to compare'}
                    >
                        {inCompare ? '✓' : '+'}
                    </button>
                </div>
            </div>
        </div>
    );
}

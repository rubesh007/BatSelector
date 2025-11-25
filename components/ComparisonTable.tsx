'use client';

import Image from 'next/image';
import { Bat } from '@/types';

interface ComparisonTableProps {
    bats: Bat[];
}

export default function ComparisonTable({ bats }: ComparisonTableProps) {
    if (bats.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No bats selected for comparison</p>
                <p className="text-gray-400 mt-2">Add bats from the Browse Bats page</p>
            </div>
        );
    }

    const specs = [
        { label: 'Type', key: 'type' },
        { label: 'Weight', key: 'weight' },
        { label: 'Sweet Spot', key: 'sweetSpot' },
        { label: 'Edge Thickness', key: 'edgeThickness' },
        { label: 'Spine Height', key: 'spineHeight' },
        { label: 'Balance', key: 'balance' },
        { label: 'Handle Type', key: 'handleType' },
        { label: 'Recommended Age', key: 'recommendedAge' },
        { label: 'Skill Level', key: 'recommendedSkill' },
        { label: 'Price', key: 'price' },
    ];

    // Helper to check if values are different
    const isDifferent = (key: string) => {
        if (bats.length < 2) return false;
        const values = bats.map(bat => bat[key as keyof Bat]);
        return values[0] !== values[1];
    };

    return (
        <div className="overflow-x-auto">
            {/* Mobile: Stacked view */}
            <div className="md:hidden space-y-6">
                {bats.map((bat, index) => (
                    <div key={bat.id} className="bg-white rounded-lg shadow-md p-4">
                        <div className="relative h-64 bg-white rounded-lg mb-4">
                            <Image
                                src={bat.image}
                                alt={bat.name}
                                fill
                                className="object-contain p-4 mix-blend-multiply"
                                sizes="100vw"
                            />
                        </div>
                        <h3 className="text-xl font-bold mb-4">{bat.name}</h3>
                        <div className="space-y-2">
                            {specs.map(spec => (
                                <div key={spec.key} className="flex justify-between py-2 border-b">
                                    <span className="font-medium text-gray-600">{spec.label}:</span>
                                    <span className="text-gray-900">
                                        {spec.key === 'price'
                                            ? `₹${(bat[spec.key as keyof Bat] as number).toLocaleString()}`
                                            : bat[spec.key as keyof Bat] as string
                                        }
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop: Side-by-side table */}
            <div className="hidden md:block">
                <table className="w-full bg-white rounded-lg shadow-md overflow-hidden table-fixed">
                    <thead>
                        <tr className="bg-gradient-to-r from-cricket-green to-primary-800 text-white">
                            <th className="py-4 px-6 text-left font-semibold w-1/4">Specification</th>
                            {bats.map(bat => (
                                <th key={bat.id} className="py-4 px-6 text-center font-semibold align-top">
                                    {bat.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {/* Images */}
                        <tr className="border-b">
                            <td className="py-4 px-6 font-medium text-gray-700">Image</td>
                            {bats.map(bat => (
                                <td key={bat.id} className="py-4 px-6">
                                    <div className="relative h-64 bg-white rounded-lg">
                                        <Image
                                            src={bat.image}
                                            alt={bat.name}
                                            fill
                                            className="object-contain p-2 mix-blend-multiply"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>
                                </td>
                            ))}
                        </tr>

                        {/* Specs */}
                        {specs.map((spec, index) => (
                            <tr
                                key={spec.key}
                                className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${isDifferent(spec.key) ? 'bg-yellow-50' : ''
                                    }`}
                            >
                                <td className="py-4 px-6 font-medium text-gray-700">
                                    {spec.label}
                                    {isDifferent(spec.key) && (
                                        <span className="ml-2 text-yellow-600 text-xs">●</span>
                                    )}
                                </td>
                                {bats.map(bat => (
                                    <td
                                        key={bat.id}
                                        className={`py-4 px-6 ${isDifferent(spec.key) ? 'font-bold text-gray-900' : 'text-gray-700'
                                            }`}
                                    >
                                        {spec.key === 'price'
                                            ? `₹${(bat[spec.key as keyof Bat] as number).toLocaleString()}`
                                            : bat[spec.key as keyof Bat] as string
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))}

                        {/* Description */}
                        <tr className="border-b">
                            <td className="py-4 px-6 font-medium text-gray-700">Description</td>
                            {bats.map(bat => (
                                <td key={bat.id} className="py-4 px-6 text-sm text-gray-600">
                                    {bat.description}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>

                {bats.length >= 2 && (
                    <div className="mt-4 text-sm text-gray-600">
                        <span className="inline-flex items-center">
                            <span className="text-yellow-600 mr-2">●</span>
                            Highlighted rows indicate differences between the bats
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

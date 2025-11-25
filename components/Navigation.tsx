'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useBat } from '@/contexts/BatContext';
import { useState } from 'react';

export default function Navigation() {
    const pathname = usePathname();
    const { user, isAuthenticated, logout } = useAuth();
    const { selectedBats } = useBat();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Don't show navigation on login/register pages
    if (pathname === '/login' || pathname === '/register') {
        return null;
    }

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/recommend', label: 'Get Recommendation' },
        { href: '/bats', label: 'Browse Bats' },
        { href: '/compare', label: `Compare ${selectedBats.length > 0 ? `(${selectedBats.length})` : ''}` },
    ];

    return (
        <nav className="bg-gradient-to-r from-cricket-green to-primary-800 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-bold">🏏</span>
                        <span className="text-xl font-bold hidden sm:block">Cricket Bat Selector</span>
                        <span className="text-xl font-bold sm:hidden">CBS</span>
                    </Link>

                    {/* Desktop Navigation */}
                    {isAuthenticated && (
                        <div className="hidden md:flex items-center space-x-6">
                            {navLinks.map(link => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === link.href
                                        ? 'bg-white text-cricket-green'
                                        : 'hover:bg-primary-700'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            <div className="flex items-center space-x-4 border-l border-primary-600 pl-4">
                                <Link href="/profile" className="flex items-center gap-2 hover:bg-primary-700 px-2 py-1 rounded-md transition-colors group">
                                    <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-primary-500">
                                        {user?.profileImage ? (
                                            <Image
                                                src={user.profileImage}
                                                alt={user.name}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                                                {user?.name?.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-sm font-medium group-hover:text-white">{user?.name}</span>
                                </Link>

                                <button
                                    onClick={logout}
                                    className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Mobile menu button */}
                    {isAuthenticated && (
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-md hover:bg-primary-700"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {mobileMenuOpen ? (
                                    <path d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Navigation */}
            {isAuthenticated && mobileMenuOpen && (
                <div className="md:hidden bg-primary-900 border-t border-primary-700">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === link.href
                                    ? 'bg-white text-cricket-green'
                                    : 'hover:bg-primary-700'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-primary-700">
                            <Link
                                href="/profile"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-primary-700 transition-colors mb-2"
                            >
                                <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-primary-500">
                                    {user?.profileImage ? (
                                        <Image
                                            src={user.profileImage}
                                            alt={user.name}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <div className="text-base font-medium text-white">
                                    My Profile
                                </div>
                            </Link>

                            <button
                                onClick={() => {
                                    logout();
                                    setMobileMenuOpen(false);
                                }}
                                className="w-full text-left px-3 py-2 rounded-md text-base font-medium bg-red-600 hover:bg-red-700"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

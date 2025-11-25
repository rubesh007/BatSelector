'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfilePage() {
    const { user, updateProfileImage } = useAuth();
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string>('');
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Handle file upload
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                setError('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                updateProfileImage(base64String);
                setError('');
            };
            reader.readAsDataURL(file);
        }
    };

    // Start camera
    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user' }
            });
            setStream(mediaStream);
            setIsCameraOpen(true);
            setError('');
        } catch (err) {
            console.error('Error accessing camera:', err);
            setError('Could not access camera. Please check permissions.');
        }
    };

    // Stop camera
    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
        setIsCameraOpen(false);
    };

    // Capture photo
    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;

            // Set canvas dimensions to match video
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            // Draw video frame to canvas
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                // Convert to base64
                const base64String = canvas.toDataURL('image/jpeg');
                updateProfileImage(base64String);
                stopCamera();
            }
        }
    };

    // Attach stream to video element
    useEffect(() => {
        if (isCameraOpen && videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [isCameraOpen, stream]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    if (!user) return null;

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cricket-pitch/20 py-12 font-sans">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                        <div className="bg-cricket-green px-6 py-4 flex justify-between items-center">
                            <h1 className="text-2xl font-bold text-white font-oswald tracking-wide">PLAYER PROFILE</h1>
                            <div className="text-white/80 text-sm font-roboto">ID: {user.id.slice(0, 8).toUpperCase()}</div>
                        </div>

                        <div className="p-8">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                {/* Profile Image Section */}
                                <div className="flex flex-col items-center gap-4 w-full md:w-1/3">
                                    <div
                                        className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-cricket-pitch shadow-lg bg-gray-200 cursor-pointer hover:opacity-90 transition-opacity group"
                                        onClick={() => user.profileImage && setIsLightboxOpen(true)}
                                    >
                                        {user.profileImage ? (
                                            <>
                                                <Image
                                                    src={user.profileImage}
                                                    alt={user.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                                    </svg>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-primary-100 text-primary-600 text-4xl font-bold font-oswald">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-2 w-full">
                                        <label className="btn-secondary text-center cursor-pointer py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors border border-gray-300 font-roboto">
                                            Upload Photo
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleFileUpload}
                                            />
                                        </label>

                                        <button
                                            onClick={startCamera}
                                            className="bg-cricket-green hover:bg-primary-800 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors font-roboto uppercase tracking-wider"
                                        >
                                            Take Photo
                                        </button>
                                    </div>

                                    {error && (
                                        <p className="text-cricket-red text-xs text-center font-bold">{error}</p>
                                    )}
                                </div>

                                {/* User Info Section */}
                                <div className="flex-1 w-full space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider font-oswald">Player Name</label>
                                        <div className="text-xl font-medium text-gray-900 border-b-2 border-cricket-pitch pb-2 font-roboto">{user.name}</div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider font-oswald">Email Address</label>
                                        <div className="text-xl font-medium text-gray-900 border-b-2 border-cricket-pitch pb-2 font-roboto">{user.email}</div>
                                    </div>

                                    <div className="pt-4">
                                        <h3 className="text-lg font-bold text-gray-900 mb-3 font-oswald uppercase">Status</h3>
                                        <div className="bg-green-50 text-cricket-green px-4 py-3 rounded-md border border-green-200 flex items-center gap-2 font-medium">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Active Player
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && user.profileImage && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in"
                    onClick={() => setIsLightboxOpen(false)}
                >
                    <button
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div className="relative w-full max-w-4xl h-full max-h-[80vh]" onClick={e => e.stopPropagation()}>
                        <Image
                            src={user.profileImage}
                            alt={user.name}
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>
            )}

            {/* Camera Modal */}
            {isCameraOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
                    <div className="bg-white rounded-lg overflow-hidden max-w-lg w-full">
                        <div className="p-4 bg-gray-900 text-white flex justify-between items-center">
                            <h3 className="font-bold font-oswald">TAKE PHOTO</h3>
                            <button onClick={stopCamera} className="text-gray-400 hover:text-white">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="relative bg-black aspect-video flex items-center justify-center">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                className="w-full h-full object-contain"
                            />
                            <canvas ref={canvasRef} className="hidden" />
                        </div>

                        <div className="p-6 flex justify-center gap-4 bg-gray-100">
                            <button
                                onClick={stopCamera}
                                className="px-6 py-2 rounded-full border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 font-roboto"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={capturePhoto}
                                className="px-6 py-2 rounded-full bg-cricket-red text-white font-medium hover:bg-red-700 flex items-center gap-2 font-roboto"
                            >
                                <div className="w-3 h-3 rounded-full bg-white"></div>
                                Capture
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ProtectedRoute>
    );
}

import Image from 'next/image';

export default function LogoPreview() {
    const logos = [
        { name: 'Themed Bat', src: '/images/logos/theme_bat.svg', desc: 'Matches your app theme. Deep Green handle, Red accents.' },
        { name: 'Premium Willow', src: '/images/logos/premium_willow.svg', desc: 'Focus on wood grain and quality. Professional look.' },
        { name: 'Themed Crest', src: '/images/logos/themed_crest.svg', desc: 'Classic crossed bats in your app colors. Official feel.' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-center text-gray-900 mb-12">Logo Concepts (Round 2)</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {logos.map((logo) => (
                        <div key={logo.name} className="bg-white rounded-xl shadow-lg overflow-hidden p-6 flex flex-col items-center hover:scale-105 transition-transform">
                            <div className="relative w-48 h-48 mb-6">
                                <Image src={logo.src} alt={logo.name} fill className="object-contain" />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-2">{logo.name}</h2>
                            <p className="text-gray-600 text-center">{logo.desc}</p>
                            <button className="mt-6 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
                                Select This Logo
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

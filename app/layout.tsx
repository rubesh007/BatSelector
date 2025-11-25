import type { Metadata } from "next";
import { Inter, Oswald, Roboto } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { BatProvider } from "@/contexts/BatContext";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });
const oswald = Oswald({ subsets: ["latin"], variable: '--font-oswald' });
const roboto = Roboto({ weight: ['400', '500', '700'], subsets: ["latin"], variable: '--font-roboto' });

export const metadata: Metadata = {
    title: "Bat Selector",
    description: "Get personalized cricket bat recommendations based on your height, age, and skill level. Compare bats and find the perfect match for your game.",
    keywords: "cricket bat, bat selector, cricket equipment, English willow, Kashmir willow",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} ${oswald.variable} ${roboto.variable} bg-cricket-pitch/20`}>
                <AuthProvider>
                    <BatProvider>
                        <Navigation />
                        <main className="min-h-screen">
                            {children}
                        </main>
                    </BatProvider>
                </AuthProvider>
            </body>
        </html>
    );
}

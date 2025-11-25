// User type for authentication
export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    profileImage?: string;
}

// Bat type for cricket bat data
export interface Bat {
    id: string;
    name: string;
    type: 'English Willow' | 'Kashmir Willow' | 'Tennis Ball' | 'Youth' | 'Junior';
    weight: string; // e.g., "1150g - 1200g"
    sweetSpot: string; // e.g., "Middle to High"
    edgeThickness: string; // e.g., "38-40mm"
    spineHeight: string; // e.g., "65-68mm"
    balance: string; // e.g., "Mid to Low"
    handleType: 'SH' | 'LH' | 'Both';
    recommendedAge: string; // e.g., "15+ years"
    recommendedSkill: 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional' | 'All';
    price: number;
    image: string;
    description: string;
}

// Auth Context type
export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    register: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
    login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
    logout: () => void;
    updateProfileImage: (base64Image: string) => void;
}

// Bat Context type
export interface BatContextType {
    selectedBats: Bat[];
    addToCompare: (bat: Bat) => boolean;
    removeFromCompare: (batId: string) => void;
    clearCompare: () => void;
    isInCompare: (batId: string) => boolean;
}

// Recommendation input type
export interface RecommendationInput {
    height: number; // in cm
    ageGroup: string;
    experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional';
}

// Recommendation result type
export interface RecommendationResult {
    handleType: 'SH' | 'LH';
    recommendedBats: Bat[];
    explanation: string;
}

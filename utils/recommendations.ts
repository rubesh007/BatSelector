import { Bat, RecommendationInput, RecommendationResult } from '@/types';

/**
 * Determine handle type based on height
 * Height < 160cm (5'3") → Short Handle (SH)
 * Height >= 160cm (5'3") → Long Handle (LH)
 */
export function getHandleRecommendation(heightInCm: number): 'SH' | 'LH' {
    return heightInCm < 160 ? 'SH' : 'LH';
}

/**
 * Convert feet and inches to centimeters
 */
export function feetToCm(feet: number, inches: number): number {
    return (feet * 30.48) + (inches * 2.54);
}

/**
 * Convert centimeters to feet and inches
 */
export function cmToFeet(cm: number): { feet: number; inches: number } {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return { feet, inches };
}

/**
 * Filter bats by age group
 */
export function filterBatsByAge(bats: Bat[], ageGroup: string): Bat[] {
    // Age group mapping
    const ageRanges: { [key: string]: number } = {
        '5-8 years': 8,
        '9-11 years': 11,
        '12-14 years': 14,
        '15-17 years': 17,
        '18+ years': 100,
    };

    const maxAge = ageRanges[ageGroup] || 100;

    return bats.filter(bat => {
        const batAge = bat.recommendedAge;

        // Handle various age formats
        if (batAge.includes('+')) {
            const minAge = parseInt(batAge);
            return maxAge >= minAge;
        }

        if (batAge.includes('-')) {
            const [min, max] = batAge.split('-').map(a => parseInt(a));
            return maxAge >= min;
        }

        return true;
    });
}

/**
 * Filter bats by skill level
 */
export function filterBatsBySkill(bats: Bat[], skill: string): Bat[] {
    return bats.filter(bat => {
        if (bat.recommendedSkill === 'All') return true;
        return bat.recommendedSkill === skill;
    });
}

/**
 * Get bat recommendations based on user input
 */
export function getBatRecommendations(
    input: RecommendationInput,
    allBats: Bat[]
): RecommendationResult {
    const handleType = getHandleRecommendation(input.height);

    // Filter bats by handle type
    let filteredBats = allBats.filter(bat =>
        bat.handleType === handleType || bat.handleType === 'Both'
    );

    // Filter by age group
    filteredBats = filterBatsByAge(filteredBats, input.ageGroup);

    // Filter by skill level
    filteredBats = filterBatsBySkill(filteredBats, input.experienceLevel);

    // Generate explanation
    const { feet, inches } = cmToFeet(input.height);
    const explanation = `Based on your height (${feet}'${inches}" / ${input.height}cm), we recommend a ${handleType === 'SH' ? 'Short Handle (SH)' : 'Long Handle (LH)'
        } bat. ${handleType === 'SH'
            ? 'Short handle bats provide better control and are ideal for players under 5\'3".'
            : 'Long handle bats offer extended reach and are suitable for players 5\'3" and above.'
        }`;

    return {
        handleType,
        recommendedBats: filteredBats,
        explanation,
    };
}

import prisma from '../db/prisma';
import { generateCategoryWithAI } from '../ai/category.service';

// Simulate predefined Business Logic categories
const PREDEFINED_CATEGORIES = [
    "Electronics", "Apparel & Accessories", "Home & Garden",
    "Health & Beauty", "Toys & Games", "Food & Beverage", "Office Supplies"
];

export const processCategoryGeneration = async (productName: string, description: string) => {
    // Call AI Logic
    const aiResponse = await generateCategoryWithAI(productName, description, PREDEFINED_CATEGORIES);
    const { primaryCategory, subCategory, seoTags, sustainabilityFilters } = aiResponse.result;

    // Business Logic enforcement: 
    // Double ensure the AI picked a valid primary category, otherwise fallback or error
    if (!PREDEFINED_CATEGORIES.includes(primaryCategory)) {
        throw new Error(`AI generated an invalid primary category: ${primaryCategory}. Must be one of ${PREDEFINED_CATEGORIES.join(', ')}`);
    }

    // Persist to DB
    const logEntry = await prisma.categoryLog.create({
        data: {
            productName,
            description,
            primaryCategory,
            subCategory,
            seoTags: JSON.stringify(seoTags),
            sustainabilityTags: JSON.stringify(sustainabilityFilters),
            rawAiResponse: aiResponse.rawAiResponse
        }
    });

    return {
        id: logEntry.id,
        primaryCategory,
        subCategory,
        seoTags,
        sustainabilityFilters
    };
};

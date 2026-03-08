import { gemini } from './gemini';
import { categoryPromptTemplate } from './category.prompt';

export const generateCategoryWithAI = async (productName: string, description: string, allowedCategories: string[]) => {
    const prompt = categoryPromptTemplate
        .replace('{{productName}}', productName)
        .replace('{{productDescription}}', description)
        .replace('{{allowedCategories}}', allowedCategories.join(', '));

    try {
        const response = await gemini.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                // Ensure output is structured JSON
                responseMimeType: "application/json",
                // Enforce the explicit schema structure
                responseSchema: {
                    type: "OBJECT",
                    properties: {
                        primaryCategory: { type: "STRING", enum: allowedCategories },
                        subCategory: { type: "STRING" },
                        seoTags: { type: "ARRAY", items: { type: "STRING" } },
                        sustainabilityFilters: { type: "ARRAY", items: { type: "STRING" } }
                    },
                    required: ["primaryCategory", "subCategory", "seoTags", "sustainabilityFilters"]
                }
            }
        });

        if (!response.text) throw new Error("AI did not return structured output");
        const result = JSON.parse(response.text);

        return {
            result,
            rawAiResponse: JSON.stringify(response),
            promptUsed: prompt
        };
    } catch (error) {
        throw new Error(`AI generation failed: ${error instanceof Error ? error.message : String(error)}`);
    }
};

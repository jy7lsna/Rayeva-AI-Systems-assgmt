import { gemini } from './gemini';
import { proposalPromptTemplate } from './proposal.prompt';

export const generateProposalWithAI = async (clientName: string, focusArea: string, budgetLimit: number) => {
    const prompt = proposalPromptTemplate
        .replace('{{clientName}}', clientName)
        .replace('{{focusArea}}', focusArea)
        .replace('{{budgetLimit}}', budgetLimit.toString());

    try {
        const response = await gemini.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: "OBJECT",
                    properties: {
                        productMix: {
                            type: "ARRAY",
                            items: {
                                type: "OBJECT",
                                properties: {
                                    productName: { type: "STRING" },
                                    quantity: { type: "NUMBER" },
                                    unitPrice: { type: "NUMBER" }
                                },
                                required: ["productName", "quantity", "unitPrice"]
                            }
                        },
                        allocatedBudget: { type: "NUMBER" },
                        impactSummary: { type: "STRING" }
                    },
                    required: ["productMix", "allocatedBudget", "impactSummary"]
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

import prisma from '../db/prisma';
import { generateProposalWithAI } from '../ai/proposal.service';

export const processProposalGeneration = async (clientName: string, focusArea: string, budgetLimit: number) => {
    // Generate AI Proposal
    const aiResponse = await generateProposalWithAI(clientName, focusArea, budgetLimit);
    const { productMix, allocatedBudget, impactSummary } = aiResponse.result;

    // Business Logic: Prevent proposal from exceeding budget limit
    if (allocatedBudget > budgetLimit) {
        throw new Error(`AI generated a proposal exceeding the budget limit. Limit: ${budgetLimit}, Allocated: ${allocatedBudget}`);
    }

    // Business Logic: Verify total sum of products matches allocated budget
    const calculatedSum = productMix.reduce((sum: number, product: any) => sum + (product.quantity * product.unitPrice), 0);
    // Allowing small floating point differences, but generally checking
    if (Math.abs(calculatedSum - allocatedBudget) > 0.1) {
        throw new Error(`AI generated budget mismatch: Calculated sum ${calculatedSum} !== Allocated ${allocatedBudget}`);
    }

    // Persist to DB
    const logEntry = await prisma.proposalLog.create({
        data: {
            clientName,
            focusArea,
            budgetLimit,
            allocatedBudget,
            productMix: JSON.stringify(productMix),
            costBreakdown: JSON.stringify({ items: productMix, total: calculatedSum }),
            impactSummary,
            rawAiResponse: aiResponse.rawAiResponse
        }
    });

    return {
        id: logEntry.id,
        clientName,
        focusArea,
        budgetLimit,
        allocatedBudget,
        productMix,
        impactSummary
    };
};

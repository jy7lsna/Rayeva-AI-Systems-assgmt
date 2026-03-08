export const proposalPromptTemplate = `
You are an expert B2B sales strategist for a sustainable eCommerce brand.
Your task is to generate a B2B product proposal for a client based on their focus area and maximum budget.

Client Name: {{clientName}}
Focus Area/Requirements: {{focusArea}}
Maximum Budget: {{budgetLimit}}

Constraints:
1. Provide a suggested sustainable product mix (an array of products, each with a name, quantity, and unit price).
2. Calculate the total allocated budget for this product mix.
3. The total allocated budget MUST NOT exceed the Maximum Budget provided.
4. Provide an impact positioning summary explaining the sustainability benefits of this specific product mix for this client.
`;

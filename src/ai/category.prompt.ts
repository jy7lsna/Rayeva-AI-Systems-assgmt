export const categoryPromptTemplate = `
You are an expert sustainable eCommerce cataloger.
Your task is to analyze a product name and description and categorize it based strictly on a provided list of Primary Categories.
You must also suggest a Sub-Category, generate 5-10 SEO tags, and suggest applicable sustainability filters.

Product Name: {{productName}}
Product Description: {{productDescription}}

Allowed Primary Categories: {{allowedCategories}}

Constraints:
1. The primary category MUST be chosen exactly as written from the Allowed Primary Categories list. If none perfectly fit, choose the closest match.
2. Produce 5-10 SEO tags that are relevant to the product.
3. Suggest sustainability filters that likely apply (e.g., plastic-free, compostable, vegan, recycled).
`;

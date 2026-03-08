# Rayeva AI Systems Assignment

## Overview
This repository contains the backend implementation for the **Rayeva Full Stack / AI Intern Assignment**. The project demonstrates structured, production-ready AI integrated perfectly with strict business logic.

## Modules Implemented
We fully implemented two core modules:
1. **Module 1: AI Auto-Category & Tag Generator**
2. **Module 2: AI B2B Proposal Generator**

### Architecture: Clear Separation of AI and Business Logic
The repository enforces a strict layered architecture:
- **`src/controllers`**: Handles incoming HTTP requests, performs input validation using **Zod**, and responds with structured data or error messages.
- **`src/services`**: The **Business Logic** layer. This layer enforces constraints (e.g., proposal budget limits, validation against predefined categories) and interacts with the database (Prisma).
- **`src/ai`**: The **AI Logic** layer. It strictly manages prompt templates and SDK calls. It leverages Google Gemini's structured outputs (`responseSchema`) to absolutely ensure the AI responds with parsing-ready JSON content. 

This separation correctly isolates flaky AI behavior from corrupting core business rules. For instance, in Module 2, the AI is prompted to construct a budget. However, the `proposal.service.ts` layer explicitly adds a hard assertion that the sum of the AI's `allocatedBudget` is strictly `<= budgetLimit`.

## Technical Requirements Fulfilled
1. **Structured JSON outputs:** Enforced using OpenAI function calling in `src/ai`.
2. **Prompt + response logging:** Implemented in `src/utils/logger.ts` which logs directly to a `logs/` directory and is saved in SQLite database.
3. **Environment-based API key management:** Used `dotenv` and strictly parsed in `src/config/env.ts` with Zod to prevent crashes on missing keys.
4. **Clear separation of AI and business logic:** Detailed above. 
5. **Error handling and validation:** Centralized via `src/middlewares/errorHandler.ts` and Zod validation at the controller level.

---

## AI Prompt Design Explanation

### Module 1: Auto-Category Generator
- **System Prompt**: Frames the AI as an "expert sustainable eCommerce cataloger".
- **Variables injected**: `{{productName}}`, `{{productDescription}}`, `{{allowedCategories}}`.
- **Constraint Engineering**: Explicitly states `The primary category MUST be chosen exactly as written from the Allowed Primary Categories list`. By injecting the `allowedCategories` dynamically from the business layer, the AI restricts its contextual generation to those exact strings.
- **Function Calling**: We provide a specific JSON schema tool `assign_category` in the OpenAI call to securely type the output for categories, sub-categories, SEO tags, and sustainability filters (e.g., plastic-free, vegan).

### Module 2: B2B Proposal Generator
- **System Prompt**: Frames the AI as an "expert B2B sales strategist".
- **Variables injected**: `{{clientName}}`, `{{focusArea}}`, `{{budgetLimit}}`.
- **Constraint Engineering**: Dictates that the AI must not exceed `{{budgetLimit}}` when calculating `allocatedBudget` and `productMix`.
- **Function Calling**: Forces the AI to output the structure of a product mix array (with `productName`, `quantity`, `unitPrice`), allowing our business layer to easily run `reduce` logic to confirm the math.

---

## Architecture Outline for Remaining Modules

### Module 3: AI Impact Reporting Generator
**Data Flow Architecture:**
1. **Inputs:** Order details (weight of specific sustainable products like "recycled plastic bottles").
2. **Business Logic Layer:** Multiplies fixed conversion rates against the order volume (e.g., 1 recycled bottle = 0.5kg plastic saved). Formats this strict, calculated math data into a structured object.
3. **AI Logic Layer:** The calculated metric object is passed into an AI prompt template. The AI's instruction is *only* to take the hard data and generate a "human-readable impact statement" suitable for a printed receipt or email.
4. **Storage:** The calculated data and AI statement are logged to order metadata.

### Module 4: AI WhatsApp Support Bot
**Data Flow Architecture:**
1. **Webhook Controller:** Receives incoming via webhook (e.g., Twilio WhatsApp API).
2. **Intent Engine (AI Layer):** First pass through AI to distinctly classify the user's intent (`ORDER_STATUS`, `RETURN_POLICY`, `ESCALATION`).
3. **Business Logic Execution:**
   - If `ORDER_STATUS`, the business layer queries the DB using the mapped user phone number and order ID, formats the raw tracking string, and gives it back to the AI.
   - If `ESCALATION`, the business layer immediately flags the ticket in Zendesk (or internal DB) and skips AI generation, replying with a pre-coded fallback string.
4. **Response Generation:** The AI crafts a polite, contextual response using the real data fetched by the business layer.
5. **Logging:** Both the WhatsApp conversation history and AI prompt traces are logged in a `SupportTicketLog` database table.

---

## Setup / Running Locally
1. Clone the repo and run `npm install`
2. Define a `.env` file with `OPENAI_API_KEY=your_key_here` and `DATABASE_URL="file:./dev.db"`
3. Run `npm run prisma:push` then `npm run dev`

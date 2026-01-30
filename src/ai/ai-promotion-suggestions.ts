// This is a server-side file.
'use server';

/**
 * @fileOverview AI-powered promotion suggestion flow for restaurant owners.
 *
 * This file defines a Genkit flow that suggests targeted promotions based on
 * customer preferences and order history. It helps restaurant owners increase
 * sales and customer engagement by providing AI-driven recommendations.
 *
 * @remarks
 * - aiPromotionSuggestions - The main function to trigger the promotion suggestion flow.
 * - AIPromotionSuggestionsInput - The input type for the aiPromotionSuggestions function.
 * - AIPromotionSuggestionsOutput - The output type for the aiPromotionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI promotion suggestions flow
const AIPromotionSuggestionsInputSchema = z.object({
  customerPreferences: z
    .string()
    .describe('คำอธิบายความชอบของลูกค้า (เช่น ข้อจำกัดด้านอาหาร, ประเภทอาหารที่ชอบ)'),
  orderHistory: z.string().describe('สรุปประวัติการสั่งซื้อของลูกค้า'),
  restaurantMenu: z.string().describe('คำอธิบายเมนูของร้านอาหาร'),
  currentPromotions: z.string().describe('รายละเอียดโปรโมชั่นปัจจุบัน (ถ้ามี)'),
});
export type AIPromotionSuggestionsInput = z.infer<typeof AIPromotionSuggestionsInputSchema>;

// Output schema for the AI promotion suggestions flow
const AIPromotionSuggestionsOutputSchema = z.object({
  suggestedPromotions: z
    .string()
    .describe('คำแนะนำโปรโมชั่นเป้าหมายที่สร้างโดย AI รวมถึงการผสมผสานระหว่างร้านอาหาร, เมนู, และโปรโมชั่น'),
});
export type AIPromotionSuggestionsOutput = z.infer<typeof AIPromotionSuggestionsOutputSchema>;

// Exported function to trigger the AI promotion suggestions flow
export async function aiPromotionSuggestions(
  input: AIPromotionSuggestionsInput
): Promise<AIPromotionSuggestionsOutput> {
  return aiPromotionSuggestionsFlow(input);
}

// Define the prompt for generating promotion suggestions
const promotionSuggestionsPrompt = ai.definePrompt({
  name: 'promotionSuggestionsPrompt',
  input: {schema: AIPromotionSuggestionsInputSchema},
  output: {schema: AIPromotionSuggestionsOutputSchema},
  prompt: `คุณคือผู้ช่วย AI ที่ช่วยเจ้าของร้านอาหารสร้างโปรโมชั่นที่ตรงเป้าหมาย

  พิจารณาความชอบของลูกค้า, ประวัติการสั่งซื้อ, เมนูร้านอาหาร, และโปรโมชั่นปัจจุบันต่อไปนี้เพื่อสร้างคำแนะนำโปรโมชั่น

  ความชอบของลูกค้า: {{{customerPreferences}}}
  ประวัติการสั่งซื้อ: {{{orderHistory}}}
  เมนูร้านอาหาร: {{{restaurantMenu}}}
  โปรโมชั่นปัจจุบัน: {{{currentPromotions}}}

  จากข้อมูลนี้ โปรดแนะนำโปรโมชั่นที่ตรงเป้าหมายซึ่งจะกระตุ้นให้ผู้ใช้เพิ่มมูลค่าและความถี่ในการสั่งซื้อ แนะนำการผสมผสานระหว่างร้านอาหาร, อาหาร, และโปรโมชั่นที่น่าจะเข้ากันได้ดี
  `,
});

// Define the Genkit flow for generating promotion suggestions
const aiPromotionSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiPromotionSuggestionsFlow',
    inputSchema: AIPromotionSuggestionsInputSchema,
    outputSchema: AIPromotionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await promotionSuggestionsPrompt(input);
    return output!;
  }
);

'use server';

import type { PromotionSuggestion } from '@/lib/types';

// This is a mock of the GenAI flow. In a real scenario, this would
// import { suggestPromotions } from '@/ai/flows/promotions';
// and call the actual AI model.
const mockSuggestPromotions = async (): Promise<PromotionSuggestion[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Return mock data that resembles an AI's output
  return [
    {
      title: 'Pad Thai Power Lunch',
      description: 'Boost weekday lunch sales by offering a discounted Pad Thai combo.',
      details: {
        restaurant: 'Baan Thai',
        dish: 'Pad Thai',
        promotionType: 'Combo Deal (Pad Thai + Thai Iced Tea for $15)',
      },
    },
    {
      title: 'Weekend Pizza Feast',
      description: 'Encourage group orders on weekends with a multi-pizza discount.',
      details: {
        restaurant: 'Mama Mia Pizzeria',
        dish: 'Any Pizza',
        promotionType: 'Buy 2 Pizzas, Get 3rd 50% Off',
      },
    },
    {
      title: 'Ramen & Roll Combo',
      description: 'Increase average order value by pairing a popular main with a side.',
      details: {
        restaurant: 'Sushi Ken',
        dish: 'Tonkotsu Ramen',
        promotionType: 'Add a California Roll for $5 with any Ramen order.',
      },
    },
  ];
};

export async function getPromotionSuggestions(): Promise<{ suggestions: PromotionSuggestion[] | null; error: string | null }> {
  try {
    // const suggestions = await suggestPromotions(); // Real implementation
    const suggestions = await mockSuggestPromotions(); // Mock implementation
    return { suggestions, error: null };
  } catch (error) {
    console.error('Error getting promotion suggestions:', error);
    return { suggestions: null, error: 'Failed to generate promotion ideas. Please try again.' };
  }
}

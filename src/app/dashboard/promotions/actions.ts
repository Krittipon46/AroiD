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
      title: 'ชุดอาหารกลางวันผัดไทยสุดคุ้ม',
      description: 'เพิ่มยอดขายอาหารกลางวันในวันธรรมดาด้วยชุดผัดไทยราคาพิเศษ',
      details: {
        restaurant: 'บ้านไทย',
        dish: 'ผัดไทย',
        promotionType: 'ชุดคอมโบ (ผัดไทย + ชาไทยเย็น ราคา 150 บาท)',
      },
    },
    {
      title: 'ปาร์ตี้พิซซ่าสุดสัปดาห์',
      description: 'กระตุ้นการสั่งซื้อแบบกลุ่มในช่วงสุดสัปดาห์ด้วยส่วนลดพิซซ่าหลายถาด',
      details: {
        restaurant: 'มาม่า มีอา พิซเซอเรีย',
        dish: 'พิซซ่าทุกหน้า',
        promotionType: 'ซื้อ 2 ถาด แถมถาดที่ 3 ลด 50%',
      },
    },
    {
      title: 'คอมโบราเมนและโรล',
      description: 'เพิ่มมูลค่าการสั่งซื้อโดยเฉลี่ยด้วยการจับคู่เมนูหลักยอดนิยมกับเครื่องเคียง',
      details: {
        restaurant: 'ซูชิเคน',
        dish: 'ทงคตสึราเมน',
        promotionType: 'เพิ่มแคลิฟอร์เนียโรลในราคา 50 บาท เมื่อสั่งราเมน',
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
    return { suggestions: null, error: 'ไม่สามารถสร้างแนวคิดโปรโมชั่นได้ โปรดลองอีกครั้ง' };
  }
}

import { GoogleGenAI, Type } from "@google/genai";

// Ensure API key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

const MODEL_NAME = 'gemini-2.5-flash';

export const generatePlanSuggestions = async (theme: string, focus: string): Promise<string> => {
  try {
    const prompt = `
      Với tư cách là một Tổng phụ trách Đội giàu kinh nghiệm, hãy gợi ý 5 hoạt động cụ thể cho năm học dựa trên:
      - Chủ đề năm học: "${theme}"
      - Trọng tâm công tác: "${focus}"
      
      Trả về kết quả dưới dạng danh sách các gạch đầu dòng, ngắn gọn, xúc tích.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Không thể tạo gợi ý lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã xảy ra lỗi khi kết nối với AI.";
  }
};

export const generateReportDraft = async (activities: string[], period: string): Promise<string> => {
  try {
    const prompt = `
      Hãy viết một đoạn văn ngắn (khoảng 150-200 chữ) tổng kết công tác Đội cho ${period}.
      Dựa trên các hoạt động đã thực hiện sau:
      ${activities.map(a => `- ${a}`).join('\n')}
      
      Văn phong trang trọng, tích cực, phù hợp với báo cáo thi đua của trường tiểu học.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Không thể tạo báo cáo lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã xảy ra lỗi khi kết nối với AI.";
  }
};

export const draftMeetingMinute = async (notes: string, type: string): Promise<string> => {
  try {
    const prompt = `
      Hãy soạn thảo một biên bản họp ${type} hoàn chỉnh dựa trên các ghi chú thô sau:
      "${notes}"
      
      Biên bản cần có cấu trúc: 
      1. Thời gian, địa điểm, thành phần.
      2. Nội dung chính.
      3. Kết luận/Phân công.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Không thể tạo biên bản lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã xảy ra lỗi khi kết nối với AI.";
  }
};

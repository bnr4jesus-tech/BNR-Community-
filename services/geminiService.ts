
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available, but do not expose it in the UI.
// This will be set by the environment.
const apiKey = process.env.API_KEY;
if (!apiKey) {
  // In a real app, you might have a more graceful fallback or error handling.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const handleApiError = (error: any) => {
    console.error('Gemini API Error:', error);
    // This generic message is safer for user-facing errors.
    throw new Error('Could not connect to the AI service. Please try again later.');
}

const mockApiCall = <T,>(data: T, delay = 1000): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), delay));
}

export const generateDailyDevotion = async (): Promise<string> => {
  if (!apiKey) {
    return mockApiCall(
        "\"For I know the plans I have for you,\" declares the LORD, \"plans to prosper you and not to harm you, plans to give you hope and a future.\" - Jeremiah 29:11\n\nToday, hold this promise close. In moments of uncertainty, remember that your life is not a series of random events. There is a divine architect with a beautiful blueprint for you. Trust in His timing and His plan, knowing that every step, even the difficult ones, is leading you towards a future filled with hope. Walk in confidence, not because the path is always clear, but because you know the One who leads the way."
    );
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Write a short, inspiring and encouraging daily devotion for a Bible study group. The devotion should be based on a well-known Bible verse. Start with the verse, and then provide a brief reflection of about 100-150 words. The tone should be hopeful and uplifting.",
      config: {
        temperature: 0.7,
        topP: 1,
        topK: 32,
        maxOutputTokens: 256,
        thinkingConfig: { thinkingBudget: 128 },
      }
    });
    
    const text = response.text.trim();
    if (!text) {
        throw new Error("Received an empty response from the API.");
    }
    return text;

  } catch (error) {
    handleApiError(error);
    return ''; // Should not be reached due to throw, but satisfies TypeScript.
  }
};

export const generateCommentary = async (passageText: string, reference: string): Promise<string> => {
    if (!apiKey) {
        return mockApiCall(
            `This passage, ${reference}, is one of the most well-known and beloved verses in the Bible. It encapsulates the core of the Gospel message: God's profound love for humanity, a love so great that He gave His only Son, Jesus Christ. The verse highlights the purpose of this sacrifice—not to condemn the world, but to save it. Salvation is offered to everyone who believes in Jesus, promising them eternal life instead of perishing. This speaks to a universal offer of grace, available to all who accept it through faith. It underscores the themes of divine love, sacrifice, belief, and the gift of eternal life, making it a cornerstone of Christian theology and a source of immense comfort and hope for believers.`
        , 1500);
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Act as a helpful Bible scholar. Provide a brief, insightful commentary on the following Bible passage: ${reference}.
            
            Here is the full text for context: "${passageText}"

            Your commentary should touch on:
            1.  The immediate context of the passage.
            2.  Key theological insights (e.g., about God's character, salvation, etc.).
            3.  Practical application for a believer today.
            
            Keep the tone clear, encouraging, and accessible. The entire commentary should be around 150-200 words.`,
             config: {
                temperature: 0.5,
                topP: 1,
                topK: 32,
                maxOutputTokens: 400,
                thinkingConfig: { thinkingBudget: 200 },
            }
        });

        const text = response.text.trim();
        if (!text) {
            throw new Error("Received an empty response from the API.");
        }
        return text;

    } catch(error) {
        handleApiError(error);
        return ''; // Should not be reached.
    }
};

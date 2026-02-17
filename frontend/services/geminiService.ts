import { GoogleGenAI } from '@google/genai';

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.API_KEY || '', 
  vertexai: true
});

export const analyzeSafetyLogs = async (logs: any[], type: string) => {
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      You are a Senior Food Safety Auditor (Health Inspector). Analyze the following ${type} logs for a restaurant.
      
      STRICT SAFETY STANDARDS:
      1. Cold Holding: MUST be <= 41°F. 
      2. Hot Holding: MUST be >= 135°F. Cooked poultry/reheated items often need >= 165°F initially.
      3. Receiving: Refrigerated <= 41°F, Frozen <= 0°F, Ice Cream <= -10°F.
      
      DATA TO ANALYZE:
      ${JSON.stringify(logs)} 

      Provide a JSON response with:
      1. "summary": A concise professional summary of the safety status. Mention specific violations if any.
      2. "riskLevel": "Low", "Medium", or "High".
      3. "recommendation": Specific corrective action (e.g., "Discard product", "Adjust thermostat", "Retrain staff").
      
      Return ONLY raw JSON.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: {
        role: 'user',
        parts: [{ text: prompt }]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis Failed:", error);
    return {
      summary: "Unable to analyze logs at this time.",
      riskLevel: "Unknown",
      recommendation: "Please manually review logs."
    };
  }
};
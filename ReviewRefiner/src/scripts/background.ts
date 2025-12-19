import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const API_KEY = "PASTE_YOUR_GEMINI_API_KEY_HERE"; // Get this from aistudio.google.com
const genAI = new GoogleGenerativeAI(API_KEY);

// Define the Structured Output Schema
const schema = {
  type: SchemaType.OBJECT,
  properties: {
    matches: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.NUMBER },
      description: "Indices of reviews that match the requested category"
    }
  },
  required: ["matches"]
};

const model = genAI.getGenerativeModel({ 
  model: "gemini-3-flash-preview",
  generationConfig: { 
    responseMimeType: "application/json",
    responseSchema: schema,
  },
  // Gemini 3 optimization: Low thinking for high speed
  // @ts-ignore (for Vite/TS build safety)
  thinkingConfig: { thinkingLevel: "low" } 
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "ANALYZE_REVIEWS") {
    const { reviews, filter } = request;
    
    const prompt = `
      Analyze these ${reviews.length} restaurant reviews. 
      Return the indices (0 to ${reviews.length - 1}) of the reviews that talk specifically about ${filter}.
      
      Reviews:
      ${reviews.map((t, i) => `[${i}]: ${t}`).join("\n")}
    `;

    model.generateContent(prompt).then(result => {
      const response = JSON.parse(result.response.text());
      sendResponse(response);
    }).catch(err => {
      console.error("Gemini Error:", err);
      sendResponse({ matches: [] });
    });

    return true; // Keep connection open
  }
});
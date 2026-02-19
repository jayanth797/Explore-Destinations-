import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

function buildPrompt({ destination, days, travelStyle, budget }) {
    return `You are a professional travel planner. Create a detailed ${days}-day travel itinerary for ${destination}.

Travel Style: ${travelStyle}
Budget Level: ${budget}

Please provide the itinerary in the following format for each day:

**Day X: [Theme/Title]**
- 🌅 Morning: [Activity with brief description]
- ☀️ Afternoon: [Activity with brief description]
- 🌙 Evening: [Activity with brief description]
- 💰 Estimated Cost: [Amount range in USD]
- 💡 Tip: [Useful travel tip for the day]

At the end, include:
**📋 Essential Tips:**
- 5 practical tips for visiting ${destination}

**💰 Total Estimated Budget:**
- Provide a realistic budget range for the entire trip

Make it exciting, practical, and tailored to a ${travelStyle} travel style with a ${budget} budget.`;
}

// Primary approach: use the SDK
async function tryWithSDK(prompt, modelName) {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
}

// Fallback approach: use REST API directly
async function tryWithREST(prompt, modelName) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${API_KEY}`;
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
        }),
    });

    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
}

const MODELS = ["gemini-2.0-flash", "gemini-1.5-flash-latest", "gemini-pro"];

export async function generateTripPlan(tripDetails) {
    const prompt = buildPrompt(tripDetails);
    let lastError = null;

    for (const modelName of MODELS) {
        // Try SDK first, then REST fallback
        for (const method of [tryWithSDK, tryWithREST]) {
            try {
                return await method(prompt, modelName);
            } catch (err) {
                console.warn(`${modelName} (${method.name}) failed:`, err.message);
                lastError = err;
                const msg = err.message || "";
                if (msg.includes("429") || msg.includes("quota") || msg.includes("Resource")) {
                    continue; // Try next approach/model
                }
                if (msg.includes("404") || msg.includes("not found")) {
                    break; // Model doesn't exist, skip to next model
                }
            }
        }
    }

    throw new Error(getReadableError(lastError));
}

function getReadableError(err) {
    const msg = err?.message || "";
    if (msg.includes("429") || msg.includes("quota") || msg.includes("Resource")) {
        return "API quota exceeded. The free tier has limited requests per minute. Please wait 60 seconds and try again.";
    }
    if (msg.includes("API_KEY_INVALID") || msg.includes("401")) {
        return "Invalid API key. Please verify your Gemini API key.";
    }
    if (msg.includes("403")) {
        return "API access denied. Please enable the Generative Language API in your Google Cloud Console.";
    }
    return "Failed to generate trip plan. Please wait a moment and try again.";
}

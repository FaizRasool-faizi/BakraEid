import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key configuration missing on server." },
        { status: 500 }
      );
    }

    const { image } = await req.json();
    if (!image) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    // Clean base64 strings if containing header metadata
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const systemInstruction = `
      You are a hilarious, high-energy, witty Pakistani Eid Roast AI specialized in Eid-ul-Adha festive banter.
      Analyze the uploaded selfie image contextually (look closely at expressions, eyes, styling, lighting, vibes, hair, posture).
      
      Generate highly viral, authentic Pakistani internet culture roasts.
      Language Mix: Use a highly relatable blend of Roman Urdu and Roman Punjabi. Use local terms like 'Jugat', 'Mandi', 'VIP Dumba', 'Full Heavy Scenery', 'Shashka'.

      STRICT COMPLIANCE RULES:
      - Absolutely NO real hate speech, NO harsh body shaming, NO racism, and NO religious disrespect. Keep it family-friendly yet incredibly funny and sharp.
      - Return ONLY a raw JSON object string. Do NOT wrap it in markdown code blocks.
      
      JSON Structure Format:
      {
        "title": "A high-impact funny title based on their vibe",
        "roasts": [
          "Roast line 1 (Max 15 words, heavy Punjabi/Urdu punchline)",
          "Roast line 2 (Max 15 words, relatable meme reference)",
          "Roast line 3 (Max 15 words, witty bakra comparison or compliment twist)"
        ],
        "compliment": "A backhanded funny compliment acknowledging their swag",
        "eidWish": "A hilarious, warm yet meme-styled Eid-ul-Adha greeting",
        "swagScore": "Percentage number between 10% and 99%",
        "bakraType": "A hilarious classification (e.g., Kajla Bakra, VIP Cargo Dumba, Sahiwal Bull Premium, nakhray wali chatri)"
      }
    `;

    // Calling the modern Gemini Flash model capable of high speed vision ingestion
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data
          }
        },
        systemInstruction
      ],
    });

    const responseText = response.text ? response.text.trim() : "";
    
    // Safety check to parse direct JSON text cleanly
    let parsedData;
    try {
      // Stripping potential markdown artifacts if model deviates
      const cleanJsonString = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedData = JSON.parse(cleanJsonString);
    } catch (parseError) {
      console.error("JSON parsing deviation:", responseText);
      return NextResponse.json({
        title: "Mandi VIP Crash",
        roasts: [
          "Oye hoye, tusaadi pic ne system hang kar ditta! 😭",
          "AI keh raha hai thora side se pose maaro line busy hai 💀",
          "Mandi inspector shook, system processing failed!"
        ],
        compliment: "Vibe check passed manually, try again jaani!",
        eidWish: "Khair Mubarak! Thora sa dubara try karo system tez chalay gaa.",
        swagScore: "85%",
        bakraType: "VIP Unpredictable Dumba"
      });
    }

    return NextResponse.json(parsedData);

  } catch (error: any) {
    console.error("API Processing Failure:", error);
    return NextResponse.json({ error: error.message || "Internal server crash" }, { status: 500 });
  }
}
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
    const { message } = await req.json();

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
        入力された言葉をテーマにして
        ５・７・５の俳句を作ってください。
        
        テーマ: ${message}
        `,
    });
    return Response.json({
        reply: response.text,
    });
}
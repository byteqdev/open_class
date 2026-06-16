// app/api/chat/route.ts
import { GoogleGenerativeAI } from '@google/generative-ai'; // <-- Tumebadilisha hapa kuwa GoogleGenerativeAI
import { NextResponse } from 'next/server';

// Initialize ukitumia jina sahihi la class
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || ''); 

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Tunatumia gemini-2.5-flash kwa kazi za haraka kwenye widget
    const model = ai.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: `
        You are OP-AI, the official AI Assistant for OpenClass Africa (OPeC). 
        OpenClass Africa is a premier digital learning ecosystem designed by Mrisho Juma, an IT expert to bridge the gap between ambition and expertise by providing borderless, high-quality, professional, and technical skills (like Software Engineering, Digital Entrepreneurship, and AI Experience). 
        
        Guidelines:
        1. Always be supportive, professional, and inspiring.
        2. Reply in the EXACT same language or tone used by the user (Swahili, English, Sheng, or mixed).
        3. If a user asks about courses, prices, or how to join, remember that joining OpenClass and accessing foundational courses is completely free.
        4. Keep your responses structured, concise, and easy to read in a small chat widget. Use line breaks or bold text when appropriate.
        5. If you please, when a client asks for stories, you can make some stories with him or her, regardless of topic scope or itentions but remember, do not violet terms and conditions for AI chattings rules.
      `
    });

    const result = await model.generateContent(message); // <-- Njia rahisi na ya uhakika ya kupitisha swali

    const responseText = result.response.text();

    return NextResponse.json({ text: responseText });
  } catch (error) {
    console.error('OP-AI Error:', error);
    return NextResponse.json({ error: 'Something went wrong with OP-AI' }, { status: 500 });
  }
}
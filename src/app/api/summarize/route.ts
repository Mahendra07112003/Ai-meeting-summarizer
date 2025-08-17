import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { transcript, customPrompt } = await request.json();

    if (!transcript || !customPrompt) {
      return NextResponse.json(
        { error: 'Transcript and custom prompt are required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // Create the model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Construct the prompt
    const prompt = `
You are a professional meeting summarizer. Create a concise, well-structured summary based on the following transcript and custom instruction.

TRANSCRIPT:
${transcript}

CUSTOM INSTRUCTION:
${customPrompt}

Provide only the summary content without any additional commentary, explanations, or meta-text. Focus on delivering exactly what was requested in the custom instruction.
`;

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Error generating summary:', error);
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    );
  }
}


import { GoogleGenAI } from "@google/genai";
import { UserCode, Lesson } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiHint = async (lesson: Lesson, userCode: UserCode): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a GSAP (GreenSock Animation Platform) expert tutor.
        The student is working on the lesson: "${lesson.title}".
        Lesson Task: ${lesson.task}
        
        The student's current code:
        HTML: ${userCode.html}
        CSS: ${userCode.css}
        JS: ${userCode.js}
        
        Provide a helpful, encouraging hint to help them complete the task. 
        Don't give the full answer immediately, but point them in the right direction.
        If their JS is empty, explain the basic syntax for this lesson.
        Keep it brief and formatted in markdown.
      `,
    });
    return response.text || "I'm sorry, I couldn't generate a hint right now. Try checking the GSAP docs!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI tutor. Please check your internet or try again later.";
  }
};

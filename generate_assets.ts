import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { TYPE_RESULTS } from "./src/constants";

async function generateAll() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const outputDir = path.join(process.cwd(), "public", "characters");
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("Starting asset generation for 16 types...");

  for (const [id, type] of Object.entries(TYPE_RESULTS)) {
    console.log(`Generating image for ${id}: ${type.name}...`);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: type.characterPrompt }],
        },
      });

      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const buffer = Buffer.from(part.inlineData.data, 'base64');
            const filePath = path.join(outputDir, `${id}.png`);
            fs.writeFileSync(filePath, buffer);
            console.log(`Saved: ${filePath}`);
            break;
          }
        }
      }
    } catch (error) {
      console.error(`Failed to generate ${id}:`, error);
    }
  }
  console.log("All assets generated!");
}

generateAll();

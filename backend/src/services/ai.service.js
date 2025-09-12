const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// let memory = [{role:'model',parts:[{text}]}]

async function generateResult(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
//  console.log(response.text);
 return response.text;
}

async function generateResultStream(prompt, onData) {
  const response = await ai.models.generateContentStream({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let result = "";
  for await (const chunk of response) {
    result += chunk.text;
    onData(chunk.text);
  }
  return result;
}

module.exports = { generateResult, generateResultStream };

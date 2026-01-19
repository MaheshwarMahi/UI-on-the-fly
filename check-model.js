const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
  
  try {
    const modelResponse = await genAI.getGenerativeModel({ model: "gemini-pro" }); 
    // We just need the client, but there isn't a direct "listModels" on the class instance in some versions,
    // so we use the lower-level REST call pattern or the specific SDK method if available.
    // The easiest way in Node is actually to just try a simple fetch if the SDK is tricky.
    
    console.log("Checking models via API...");
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_API_KEY}`
    );
    const data = await response.json();

    if (data.models) {
      console.log("\n✅ AVAILABLE MODELS:");
      data.models.forEach(m => {
        if (m.supportedGenerationMethods.includes("generateContent")) {
          console.log(`- ${m.name.replace("models/", "")}`);
        }
      });
    } else {
      console.error("❌ No models found. Error:", data);
    }
  } catch (error) {
    console.error("Error fetching models:", error);
  }
}

listModels();
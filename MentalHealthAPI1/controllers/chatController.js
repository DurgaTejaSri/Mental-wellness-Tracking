require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

exports.chat = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required",
            });
        }

        const prompt = `
You are a supportive mental health assistant.

User: ${message}

Instructions:
- Reply in plain text only.
- Do not use Markdown.
- Do not use **bold**, *italic*, headings, or bullet points.
- Keep the response short and supportive.
`;

    const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    });

        const reply = response.text
            .replace(/\*\*/g, "")      // Remove **
            .replace(/\*/g, "")        // Remove *
            .replace(/#{1,6}\s?/g, "") // Remove headings
            .replace(/`/g, "")         // Remove backticks
            .replace(/\\n/g, "\n")     // Convert escaped \n
            .replace(/\n{2,}/g, "\n")  // Remove extra blank lines
            .trim();

        return res.status(200).json({
            success: true,
            reply,
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
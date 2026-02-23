async function askLLM(question, context) {
  // If no API key → don't call external API
  if (!process.env.OPENAI_API_KEY) {
    return context; // return doc answer directly
  }

  try {
    const axios = require("axios");

    const prompt = `
Answer ONLY using this documentation:
${context}

Question: ${question}
`;

    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        }
      }
    );

    return res.data.choices[0].message.content;
  } catch (err) {
    console.log("LLM Failed → using fallback");
    return context;
  }
}

module.exports = { askLLM };
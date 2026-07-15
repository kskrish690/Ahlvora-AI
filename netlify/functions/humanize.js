const OpenAI = require("openai");

exports.handler = async (event) => {
  try {
    const { text } = JSON.parse(event.body);

    const client = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: "https://openrouter.ai/api/v1",
    });

    const response = await client.chat.completions.create({
      model: "openrouter/auto",
      messages: [
        {
          role: "system",
          content: `You are an expert human writer.

Rewrite the user's text so it sounds completely natural and human-written.

Rules:
- Preserve the original meaning.
- Do not add new facts.
- Improve readability.
- Remove robotic wording.
- Return ONLY the rewritten text.`
        },
        {
          role: "user",
          content: text
        }
      ],
      temperature: 0.7
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        result: response.choices[0].message.content
      })
    };

  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    };
  }
};
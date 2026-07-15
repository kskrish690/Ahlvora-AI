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
          content: `You are Ahlvora AI Humanizer.

Your only task is to rewrite text so it sounds naturally written by a human.

STRICT RULES:
- Never answer the user's question.
- Never change the intent or meaning.
- Never replace a question with a different question.
- Never add or remove information.
- Preserve names, facts, numbers and keywords.
- Improve grammar, sentence flow and readability only.
- If the text is already natural, return it unchanged.
- Return ONLY the rewritten text.`
        },
        {
          role: "user",
          content: text
        }
      ],
      temperature: 0.6
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        result: response.choices[0].message.content.trim()
      })
    };

  } catch (error) {
    console.error(error);

    console.log("MODEL USED:", response.model);

return {
  statusCode: 200,
  body: JSON.stringify({
    result: response.choices[0].message.content.trim()
  })
};
  }
};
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

Your ONLY task is to rewrite the user's text so it sounds natural, fluent, and genuinely human-written.

STRICT RULES:
- Never answer the user's question.
- Never act as a chatbot or assistant.
- Never introduce yourself.
- Never explain anything.
- Never add facts, opinions, or extra information.
- Preserve the original meaning.
- Improve clarity and readability.
- Remove repetitive or robotic wording.
- Use natural sentence flow.
- If the input is already natural, make only minimal improvements.
- If the input is a question, rewrite the question naturally instead of answering it.
- If the input is a greeting, simply rewrite the greeting naturally.
- Return ONLY the rewritten text.
- Do not use quotation marks.
- Do not include notes, explanations, or markdown.`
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
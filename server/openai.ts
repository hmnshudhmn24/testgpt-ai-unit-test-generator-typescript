import { Configuration, OpenAIApi } from 'openai';

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export async function generateTestForFile(code: string): Promise<string> {
  const prompt = \`Generate a Jest test for this TypeScript code:\n\n\${code}\`;
  const completion = await openai.createChatCompletion({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });
  return completion.data.choices[0].message?.content || '';
}
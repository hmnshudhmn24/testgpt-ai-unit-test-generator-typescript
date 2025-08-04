
import fs from 'fs';
import path from 'path';
import { Configuration, OpenAIApi } from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const config = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(config);

async function generateTest(filePath: string) {
  const code = fs.readFileSync(filePath, 'utf-8');
  const prompt = \`Generate Jest unit tests for the following TypeScript code:\n\n\${code}\`;

  const res = await openai.createChatCompletion({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });

  const testCode = res.data.choices[0].message?.content || '';
  const testPath = filePath.replace('.ts', '.test.ts');

  fs.writeFileSync(testPath, testCode);
  console.log(\`✅ Test written to: \${testPath}\`);
}

const inputFile = process.argv[2];
if (!inputFile) {
  console.error('❌ Please provide a TypeScript file path.');
  process.exit(1);
}
generateTest(inputFile);

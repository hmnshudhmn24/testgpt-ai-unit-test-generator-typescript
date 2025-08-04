# 🧪 TestGPT: AI Unit Test Generator for TypeScript Projects

TestGPT is an AI-powered CLI and web application that automatically generates unit tests for your TypeScript files using the GPT API. It supports a TDD workflow and includes a VS Code plugin for seamless integration.

## 🚀 Features

- Parses TypeScript source code and generates Jest unit tests
- CLI and Web App for different workflows
- AI explanations for test logic
- ESLint-compatible
- Plugin for VS Code

## 🛠️ Tech Stack

- TypeScript
- Node.js
- Express
- OpenAI API
- ESLint
- React (for web UI)
- Jest (test output)

## 📦 Installation

### Prerequisites

- Node.js v18+
- OpenAI API Key

### Steps

```bash
git clone https://github.com/yourname/testgpt-ai-unit-test-generator-typescript.git
cd testgpt-ai-unit-test-generator-typescript
npm install
```

Create a `.env` file and add your OpenAI API key:

```bash
OPENAI_API_KEY=your_openai_api_key
```

### Run CLI

```bash
npx tsx cli/testgpt.ts path/to/your/file.ts
```

### Run Web App

```bash
npm run dev
```

Then open `http://localhost:3000`.

## 📁 Project Structure

```
testgpt/
├── cli/
│   └── testgpt.ts
├── server/
│   └── index.ts
├── web/
│   ├── components/
│   ├── pages/
│   └── ...
├── tests/
│   └── ...
├── .env
├── README.md
```

## 💡 Example Usage

```bash
npx tsx cli/testgpt.ts src/example.ts
```

Generates a `example.test.ts` file with Jest test cases.

## 🔌 VS Code Extension

Coming soon. Will allow inline generation and preview of test suggestions.

## 📜 License

MIT License

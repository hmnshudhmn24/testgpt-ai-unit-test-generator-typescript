import React, { useState } from 'react';

export default function App() {
  const [code, setCode] = useState('');
  const [test, setTest] = useState('');

  async function generate() {
    const res = await fetch('/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    setTest(data.testCode);
  }

  return (
    <div className="p-4">
      <textarea
        className="w-full h-40 border p-2"
        placeholder="Paste TypeScript code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button className="mt-2 px-4 py-2 bg-blue-600 text-white" onClick={generate}>
        Generate Test
      </button>
      <pre className="mt-4 bg-gray-100 p-4">{test}</pre>
    </div>
  );
}
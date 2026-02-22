'use client';

import { useState } from 'react';

export default function Home() {
  const [revenue, setRevenue] = useState('');
  const [debt, setDebt] = useState('');
  const [cashFlow, setCashFlow] = useState('');
  const [result, setResult] = useState('');

  const handleEvaluate = async () => {
    if (!revenue || !debt || !cashFlow) {
      alert('Please fill all fields.');
      return;
    }

    const res = await fetch('/api/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        revenue: Number(revenue),
        debt: Number(debt),
        cashFlow: Number(cashFlow),
      }),
    });

    const data = await res.json();
    setResult(data.score ?? data.error);
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">AI Credit Risk Evaluator</h1>

      <input
        placeholder="Revenue"
        className="border p-2 mr-2"
        value={revenue}
        onChange={(e) => setRevenue(e.target.value)}
      />
      <input
        placeholder="Debt"
        className="border p-2 mr-2"
        value={debt}
        onChange={(e) => setDebt(e.target.value)}
      />
      <input
        placeholder="Cash Flow"
        className="border p-2 mr-2"
        value={cashFlow}
        onChange={(e) => setCashFlow(e.target.value)}
      />

      <br />
      <br />

      <button
        onClick={handleEvaluate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Evaluate
      </button>

      {result && <p className="mt-4 font-bold">Result: {result}</p>}
    </main>
  );
}
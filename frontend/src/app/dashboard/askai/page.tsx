'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Send, Copy } from 'lucide-react';

export default function AskAIPage() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');

    try {
      const res = await fetch('/api/askai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      setAnswer(data.answer);
    } catch (err: any) {
      setAnswer('⚠️ Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Split answer into text and code blocks
  const renderAnswer = () => {
    if (!answer) return null;

    const parts = answer.split(/```([\s\S]*?)```/g); 
    // parts: text, code, text, code, ...

    return parts.map((part, idx) => {
      // Odd indices are code blocks
      if (idx % 2 === 1) {
        return (
          <div
            key={idx}
            className="relative bg-black p-4 rounded-lg my-2 overflow-x-auto border border-zinc-700"
          >
            <pre className="text-green-400 whitespace-pre-wrap">{part}</pre>
            <Button
              size="sm"
              className="absolute top-2 right-2 bg-zinc-800 hover:bg-zinc-700 p-1 rounded"
              onClick={() => navigator.clipboard.writeText(part)}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        );
      } else {
        // Even indices are normal text
        return (
          <p key={idx} className="text-zinc-200 my-2 whitespace-pre-wrap">
            {part}
          </p>
        );
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 py-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-rose-500 text-transparent bg-clip-text">
        Ask AI <span className="inline-block text-[initial]">🤖</span>
      </h1>

      <div className="space-y-6 max-w-3xl">
        {/* Input */}
        <div>
          <label className="text-sm text-zinc-400">Your Question</label>
          <Textarea
            rows={4}
            placeholder="Type your question here..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="mt-2 bg-black text-white border border-zinc-600"
          />
          <Button
            onClick={handleAsk}
            disabled={loading}
            className="mt-3 bg-gradient-to-r from-indigo-500 to-rose-500 text-white hover:opacity-90"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Asking...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" /> Ask AI
              </>
            )}
          </Button>
        </div>

        {/* Answer */}
        {answer && (
          <div className="border border-zinc-700 rounded-xl p-4 bg-[#1e293b] shadow-md">
            <h2 className="text-lg font-semibold text-indigo-400 mb-2">AI Answer:</h2>
            {renderAnswer()}
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold mb-4">MoodSync</h1>
        <p className="mb-6">Context-aware music & media recommendations using mood + time + weather.</p>
        <div className="space-x-3">
          <Link href="/player"><a className="px-4 py-2 rounded bg-blue-600 text-white">Open Player</a></Link>
          <Link href="/settings"><a className="px-4 py-2 rounded border">Settings</a></Link>
        </div>
      </div>
    </main>
  );
}

'use client';
import React from 'react';

export default function NowPlaying(){
  return (
    <div className="p-4 border rounded">
      <div className="mb-2">No track playing (demo)</div>
      <div className="flex gap-2">
        <button className="px-3 py-1 rounded bg-gray-200">Play</button>
        <button className="px-3 py-1 rounded bg-gray-200">Pause</button>
      </div>
    </div>
  )
}

'use client';
import React from 'react';

export default function MoodSelector({onChange}:{onChange:(m:string)=>void}){
  const moods = ['happy','sad','energetic','relaxed','angry','focused'];
  return (
    <div className="flex gap-2 flex-wrap">
      {moods.map(m=>(
        <button key={m} onClick={()=>onChange(m)} className="px-3 py-1 rounded border">
          {m}
        </button>
      ))}
    </div>
  )
}

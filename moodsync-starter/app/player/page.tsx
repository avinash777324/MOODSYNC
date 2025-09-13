import React from 'react';
import NowPlaying from '../../components/NowPlaying';
export default function PlayerPage(){
  return (
    <main className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Now Playing</h2>
      <NowPlaying />
    </main>
  )
}

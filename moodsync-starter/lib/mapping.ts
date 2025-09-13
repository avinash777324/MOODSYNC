export function moodTimeWeatherToSeeds(mood: string, hour:number, weather:string){
  // simple heuristic mapping (extend as needed)
  const genreMap:any = {
    happy: ['pop','dance'],
    sad: ['acoustic','piano'],
    energetic: ['rock','electronic'],
    relaxed: ['ambient','chill'],
    angry: ['metal','hard-rock'],
    focused: ['instrumental','classical']
  }
  const genres = genreMap[mood] || ['pop'];
  return { seed_genres: genres.slice(0,2).join(','), limit: 20 };
}

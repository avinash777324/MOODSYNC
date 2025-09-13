import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

const TOKEN_URL = 'https://accounts.spotify.com/api/token';

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if(!id || !secret) return res.status(500).json({error:'Missing Spotify credentials'});
  try{
    const auth = Buffer.from(`${id}:${secret}`).toString('base64');
    const r = await axios.post(TOKEN_URL, 'grant_type=client_credentials', {
      headers:{ Authorization:`Basic ${auth}`, 'Content-Type':'application/x-www-form-urlencoded' }
    });
    const token = r.data.access_token;
    // simple demo: fetch recommendations for a fixed seed (can be replaced by mapping)
    const rec = await axios.get('https://api.spotify.com/v1/recommendations', {
      params:{ seed_genres: 'pop', limit: 10 },
      headers:{ Authorization: `Bearer ${token}` }
    });
    res.status(200).json(rec.data);
  }catch(e:any){
    res.status(500).json({error: e.message});
  }
}

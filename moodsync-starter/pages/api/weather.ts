import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  const { lat, lon } = req.query;
  const key = process.env.OPENWEATHER_API_KEY;
  if(!key) return res.status(500).json({error:'Missing OPENWEATHER_API_KEY'});
  if(!lat || !lon) return res.status(400).json({error:'lat and lon required'});
  try{
    const r = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params:{ lat, lon, appid: key, units: 'metric' }
    });
    res.status(200).json(r.data);
  }catch(e:any){
    res.status(500).json({error: e.message});
  }
}

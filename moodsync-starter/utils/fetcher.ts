import axios from 'axios';
export default async function fetcher(url:string){
  const r = await axios.get(url);
  return r.data;
}

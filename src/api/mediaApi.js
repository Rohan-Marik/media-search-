import axios from "axios";
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;

export async function fetchPhotos(query,page=1,per_page=20){
  const res = await axios.get('https://api.unsplash.com/search/photos',{
    params:{query,page,per_page},
    headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
  })
 return res.data;
}
export async function fetchVideos(query,page=1,per_page=15){
  const res = await axios.get("https://pixabay.com/api/videos/",{
    params:{
      key:PIXABAY_KEY
      ,q:query,
      page,
      per_page},
    headers:{ 'Authorization': undefined }
  });
 return res.data;
}

export async function fetchGifs(query,page=1,per_page=15){
  const res = await axios.get( `https://api.klipy.com/api/v1/${KLIPY_KEY}/gifs/search`,{
    params:{
      q:query,
      page,
      per_page,
     customer_id: "guest_user",
        locale: "en_IN",    
        content_filter: "medium"
      },
    headers:{ 
      "Content-Type": "application/json",
        Authorization: undefined,
      },
  });
 return res.data;
}
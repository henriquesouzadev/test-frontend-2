const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY; // Substitua pela sua chave de API do YouTube

export async function searchVideos(query, pageToken = "") {
  // pageToken is used by the YouTube API for pagination; an empty string means first page
  let url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&key=${API_KEY}&maxResults=10`;

  if (pageToken) {
    url += `&pageToken=${pageToken}`;
  }

  const response = await fetch(url);
  return response.json();
}

export async function getVideoDetails(id) {
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${id}&key=${API_KEY}`;

  const response = await fetch(url);
  return response.json();
}

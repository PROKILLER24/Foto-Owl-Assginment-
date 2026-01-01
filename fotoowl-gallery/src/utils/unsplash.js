// API client for Unsplash
const UNSPLASH_API_URL = 'https://api.unsplash.com';
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const fetchImages = async (page = 1, perPage = 20) => {
  try {
    const response = await fetch(
      `${UNSPLASH_API_URL}/photos?page=${page}&per_page=${perPage}&client_id=${UNSPLASH_ACCESS_KEY}`
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.map((photo) => ({
      id: photo.id,
      url: photo.urls.regular,
      thumbUrl: photo.urls.thumb,
      description: photo.description || photo.alt_description || '',
      author: photo.user.name,
      authorUrl: photo.user.links.html,
    }));
  } catch (error) {
    console.error('Error fetching images from Unsplash:', error);
    throw error;
  }
};

export const searchImages = async (query, page = 1, perPage = 20) => {
  try {
    const response = await fetch(
      `${UNSPLASH_API_URL}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&client_id=${UNSPLASH_ACCESS_KEY}`
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results.map((photo) => ({
      id: photo.id,
      url: photo.urls.regular,
      thumbUrl: photo.urls.thumb,
      description: photo.description || photo.alt_description || '',
      author: photo.user.name,
      authorUrl: photo.user.links.html,
    }));
  } catch (error) {
    console.error('Error searching images from Unsplash:', error);
    throw error;
  }
};


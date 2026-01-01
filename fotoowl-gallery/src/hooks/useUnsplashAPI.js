// React Query for Unsplash
import { useQuery } from '@tanstack/react-query';
import { fetchImages } from '../utils/unsplash';

const useUnsplashAPI = (page = 1, perPage = 20) => {
  return useQuery({
    queryKey: ['unsplash-images', page, perPage],
    queryFn: () => fetchImages(page, perPage),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export default useUnsplashAPI;


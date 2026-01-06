import axios from "axios";
import { useState, useEffect } from "react";
import { getCachedPageData, setCachedPageData, preloadBatch } from "../utils/imageCache";

const useGalleryData = (page) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (pageNumber) => {
    // Check cache first
    const cachedData = getCachedPageData(pageNumber);
    if (cachedData) {
      setData(cachedData);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${pageNumber}&limit=30`,
        {
          timeout: 10000,
        }
      );

      const fetchedData = response.data;
      setData(fetchedData);
      setCachedPageData(pageNumber, fetchedData);

      // Preload images in background
      preloadBatch(fetchedData);
    } catch (err) {
      setError("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  // Prefetch next page in background
  const prefetchNextPage = () => {
    const cachedNext = getCachedPageData(page + 1);
    if (!cachedNext) {
      axios.get(
        `https://picsum.photos/v2/list?page=${page + 1}&limit=30`,
        { timeout: 10000 }
      ).then((res) => {
        setCachedPageData(page + 1, res.data);
        preloadBatch(res.data);
      }).catch(() => {});
    }
  };

  useEffect(() => {
    fetchData(page);
    
    // Prefetch next page after current page loads
    const timer = setTimeout(prefetchNextPage, 1000);
    return () => clearTimeout(timer);
  }, [page]);

  return { data, loading, error };
};

export default useGalleryData;

import { useState, useRef, useEffect } from "react";

const ImageCard = ({ item }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "50px" }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  // Optimized image URL with better compression
  const optimizedUrl = item.download_url
    ? `${item.download_url}?w=400&h=400&fit=crop&q=80`
    : item.download_url;

  // Low quality blur image for progressive loading
  const blurUrl = item.download_url
    ? `${item.download_url}?w=50&h=50&fit=crop&q=10`
    : item.download_url;

  return (
    <a 
      href={item.url} 
      target="_blank" 
      rel="noreferrer"
      className="group"
      ref={imgRef}
    >
      <div className="w-48 h-48 overflow-hidden rounded-2xl shadow-lg shadow-slate-900/50 hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-1 bg-slate-700/50 relative">
        {/* Blur placeholder */}
        {!isLoaded && (
          <div
            className="absolute inset-0 w-full h-full blur-md"
            style={{
              backgroundImage: isVisible ? `url(${blurUrl})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}

        {/* Main image - only loads when visible */}
        {isVisible && (
          <img
            src={optimizedUrl}
            alt={item.author}
            onLoad={() => setIsLoaded(true)}
            className={`h-full w-full object-cover group-hover:scale-110 transition-transform duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } transition-opacity duration-300`}
          />
        )}
      </div>

      <h2 className="mt-3 font-semibold text-center text-sm text-slate-300 group-hover:text-amber-400 transition-colors duration-200 truncate px-2">
        {item.author}
      </h2>
    </a>
  );
};

export default ImageCard;

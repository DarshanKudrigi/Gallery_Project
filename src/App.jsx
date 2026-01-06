import React, { useState } from "react";
import Header from "./components/Header";
import Pagination from "./components/Pagination";
import GalleryGrid from "./components/GalleryGrid";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import useGalleryData from "./hooks/useGalleryData";

const App = () => {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useGalleryData(page);

  const handlePrevClick = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextClick = () => {
    setPage(page + 1);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-black min-h-screen p-6 text-white">
      <Header />

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState error={error} />
      ) : (
        <GalleryGrid data={data} />
      )}

      <Pagination 
        page={page}
        onPrevClick={handlePrevClick}
        onNextClick={handleNextClick}
      />
    </div>
  );
};

export default App;

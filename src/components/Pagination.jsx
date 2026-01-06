const Pagination = ({ page, onPrevClick, onNextClick }) => {
  return (
    <div className="flex justify-center items-center gap-6 mt-12 mb-6 flex-wrap px-4">
      <button
        disabled={page === 1}
        onClick={onPrevClick}
        className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
          page === 1
            ? "bg-slate-700 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:shadow-lg hover:shadow-amber-500/50 hover:scale-105 active:scale-95"
        }`}
      >
        ← Prev
      </button>

      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-2 rounded-full font-bold shadow-lg shadow-amber-500/50">
        Page {page}
      </div>

      <button
        onClick={onNextClick}
        className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:shadow-lg hover:shadow-amber-500/50 hover:scale-105 active:scale-95"
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;

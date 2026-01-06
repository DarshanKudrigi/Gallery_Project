const ErrorState = ({ error }) => {
  return (
    <div className="text-center mt-20">
      <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-6 py-4 rounded-xl inline-block">
        <p className="text-lg font-semibold">⚠️ {error}</p>
        <p className="text-sm text-red-300/70 mt-1">Please try again later</p>
      </div>
    </div>
  );
};

export default ErrorState;

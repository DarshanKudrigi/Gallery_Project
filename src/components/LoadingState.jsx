import SkeletonCard from "./SkeletonCard";

const LoadingState = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-center mt-20 px-4">
      {Array(12).fill(0).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default LoadingState;

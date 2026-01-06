import ImageCard from "./ImageCard";

const GalleryGrid = ({ data }) => {
  return (
    <div className="flex flex-wrap gap-6 justify-center mt-20 px-4">
      {data.map((item) => (
        <ImageCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default GalleryGrid;

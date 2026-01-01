// Individual image card component
import React from 'react';

const GalleryImage = ({ image, onClick }) => {
  return (
    <div className="gallery-image" onClick={onClick}>
      <img src={image.url} alt={image.description} />
      {/* Image metadata and interactions */}
    </div>
  );
};

export default GalleryImage;


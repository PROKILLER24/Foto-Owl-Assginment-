// Main grid layout component
import React from 'react';
import GalleryImage from './GalleryImage';
import InfiniteScroll from './InfiniteScroll';

const GalleryGrid = () => {
  return (
    <div className="gallery-grid">
      <InfiniteScroll>
        {/* Gallery images will be rendered here */}
      </InfiniteScroll>
    </div>
  );
};

export default GalleryGrid;


// Focused image view component
import React from 'react';
import ImageReactions from './ImageReactions';
import ImageComments from './ImageComments';

const ImageModal = ({ image, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <img src={image.url} alt={image.description} />
        <ImageReactions imageId={image.id} />
        <ImageComments imageId={image.id} />
      </div>
    </div>
  );
};

export default ImageModal;


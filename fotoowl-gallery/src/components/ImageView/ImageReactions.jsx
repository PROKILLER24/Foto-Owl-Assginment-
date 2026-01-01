// Emoji reactions UI component
import React from 'react';
import EmojiPicker from './EmojiPicker';

const ImageReactions = ({ imageId }) => {
  const [showPicker, setShowPicker] = React.useState(false);

  return (
    <div className="image-reactions">
      <button onClick={() => setShowPicker(!showPicker)}>
        Add Reaction
      </button>
      {showPicker && <EmojiPicker imageId={imageId} />}
      {/* Display existing reactions */}
    </div>
  );
};

export default ImageReactions;


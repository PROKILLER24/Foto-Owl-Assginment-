// Bonus: emoji selector component
import React from 'react';

const EMOJI_LIST = ['❤️', '👍', '😍', '🔥', '🎉', '😊', '👏', '💯'];

const EmojiPicker = ({ imageId, onSelect }) => {
  const handleEmojiClick = (emoji) => {
    onSelect?.(emoji, imageId);
  };

  return (
    <div className="emoji-picker">
      {EMOJI_LIST.map((emoji) => (
        <button
          key={emoji}
          className="emoji-button"
          onClick={() => handleEmojiClick(emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};

export default EmojiPicker;


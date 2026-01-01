// Comments list & form component
import React, { useState } from 'react';
import UserAvatar from '../Common/UserAvatar';

const ImageComments = ({ imageId }) => {
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit comment logic
    setComment('');
  };

  return (
    <div className="image-comments">
      <div className="comments-list">
        {/* Render comments */}
      </div>
      <form onSubmit={handleSubmit} className="comment-form">
        <UserAvatar />
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add a comment..."
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default ImageComments;


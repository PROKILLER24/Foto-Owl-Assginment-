// User identity display component
import React from 'react';

const UserAvatar = ({ userId, userName, userColor }) => {
  const initials = userName
    ? userName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <div
      className="user-avatar"
      style={{ backgroundColor: userColor || '#6366f1' }}
    >
      {initials}
    </div>
  );
};

export default UserAvatar;


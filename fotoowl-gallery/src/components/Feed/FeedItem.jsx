// Individual activity item component
import React from 'react';
import UserAvatar from '../Common/UserAvatar';

const FeedItem = ({ activity }) => {
  return (
    <div className="feed-item">
      <UserAvatar userId={activity.userId} />
      <div className="activity-content">
        <p>{activity.message}</p>
        <span className="activity-time">{activity.timestamp}</span>
      </div>
    </div>
  );
};

export default FeedItem;


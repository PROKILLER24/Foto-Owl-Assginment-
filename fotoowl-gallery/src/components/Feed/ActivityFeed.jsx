// Main feed container component
import React from 'react';
import FeedItem from './FeedItem';
import FeedFilters from './FeedFilters';

const ActivityFeed = () => {
  return (
    <div className="activity-feed">
      <FeedFilters />
      <div className="feed-items">
        {/* Render feed items */}
      </div>
    </div>
  );
};

export default ActivityFeed;


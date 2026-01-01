// Optional filtering component
import React, { useState } from 'react';

const FeedFilters = ({ onFilterChange }) => {
  const [filter, setFilter] = useState('all');

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    onFilterChange?.(newFilter);
  };

  return (
    <div className="feed-filters">
      <button
        className={filter === 'all' ? 'active' : ''}
        onClick={() => handleFilterChange('all')}
      >
        All
      </button>
      <button
        className={filter === 'reactions' ? 'active' : ''}
        onClick={() => handleFilterChange('reactions')}
      >
        Reactions
      </button>
      <button
        className={filter === 'comments' ? 'active' : ''}
        onClick={() => handleFilterChange('comments')}
      >
        Comments
      </button>
    </div>
  );
};

export default FeedFilters;


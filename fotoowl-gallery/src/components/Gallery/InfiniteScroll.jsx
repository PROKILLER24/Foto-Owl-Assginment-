// Pagination/scroll handler component
import React, { useEffect, useRef } from 'react';

const InfiniteScroll = ({ children, onLoadMore, hasMore, loading }) => {
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore?.();
        }
      },
      { threshold: 0.1 }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [hasMore, loading, onLoadMore]);

  return (
    <div className="infinite-scroll">
      {children}
      <div ref={sentinelRef} className="scroll-sentinel" />
    </div>
  );
};

export default InfiniteScroll;


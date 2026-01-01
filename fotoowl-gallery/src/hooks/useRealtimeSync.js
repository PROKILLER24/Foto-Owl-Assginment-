// Real-time subscription hook
import { useEffect } from 'react';
import useInstantDB from './useInstantDB';

const useRealtimeSync = (collection, onUpdate) => {
  const { db, connected } = useInstantDB();

  useEffect(() => {
    if (!db || !connected) return;

    const unsubscribe = db.subscribe(collection, (data) => {
      onUpdate?.(data);
    });

    return () => {
      unsubscribe?.();
    };
  }, [db, connected, collection, onUpdate]);
};

export default useRealtimeSync;


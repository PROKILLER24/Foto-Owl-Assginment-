// InstantDB connection hook
import { useEffect, useState } from 'react';
import { init } from '../utils/instantDB';

const useInstantDB = () => {
  const [db, setDb] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const connect = async () => {
      try {
        const database = await init();
        setDb(database);
        setConnected(true);
      } catch (error) {
        console.error('Failed to connect to InstantDB:', error);
        setConnected(false);
      }
    };

    connect();
  }, []);

  return { db, connected };
};

export default useInstantDB;


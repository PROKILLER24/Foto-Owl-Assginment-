// InstantDB setup & helpers
let dbInstance = null;

export const init = async () => {
  if (dbInstance) return dbInstance;

  // Initialize InstantDB connection
  // This is a placeholder - replace with actual InstantDB initialization
  try {
    // const { init } = await import('@instantdb/react');
    // dbInstance = init({ appId: process.env.VITE_INSTANTDB_APP_ID });
    // return dbInstance;
    
    // Placeholder implementation
    dbInstance = {
      subscribe: (collection, callback) => {
        // Placeholder subscription
        return () => {}; // unsubscribe function
      },
      query: (collection) => {
        // Placeholder query
        return [];
      },
      insert: (collection, data) => {
        // Placeholder insert
        return Promise.resolve();
      },
    };
    
    return dbInstance;
  } catch (error) {
    console.error('Failed to initialize InstantDB:', error);
    throw error;
  }
};

export const subscribe = (collection, callback) => {
  if (!dbInstance) {
    throw new Error('InstantDB not initialized');
  }
  return dbInstance.subscribe(collection, callback);
};

export const query = (collection) => {
  if (!dbInstance) {
    throw new Error('InstantDB not initialized');
  }
  return dbInstance.query(collection);
};

export const insert = (collection, data) => {
  if (!dbInstance) {
    throw new Error('InstantDB not initialized');
  }
  return dbInstance.insert(collection, data);
};


import mongoose from 'mongoose';

/**
 * Establishes a connection to MongoDB using the URI from environment variables.
 * Throws a clear, actionable error if MONGODB_URI is missing or unreachable.
 */
export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not defined. Please set it in server/.env (see .env.example).'
    );
  }

  mongoose.set('strictQuery', true);

  const connection = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
  });

  if (process.env.NODE_ENV !== 'test') {
    console.log(
      `MongoDB connected: ${connection.connection.host}/${connection.connection.name}`
    );
  }

  return connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

export function getDBStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
}

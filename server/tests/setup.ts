/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../src/config/db';

const globalAny = globalThis as any;
globalAny.__SKIP_DB_TESTS__ = false;
const originalMongoUri = process.env.MONGO_URI;

/** Started only when no external MongoDB is reachable; stopped in afterAll. */
let memoryServer: { getUri: () => string; stop: () => Promise<boolean> } | null = null;

function setSkipDbTests(reason: string, error?: unknown) {
  globalAny.__SKIP_DB_TESTS__ = true;
  process.env.SKIP_DB_TESTS = '1';
  const message = `[tests/setup] Skipping DB tests: ${reason}`;
  console.warn(message, error instanceof Error ? error.message : '');
}

/**
 * Falls back to an in-memory MongoDB.
 *
 * `mongodb-memory-server` was already a devDependency but nothing used it, so
 * the whole suite depended on a developer happening to have mongod running on
 * localhost — on a clean machine or in CI, all 107 tests failed on connection
 * timeout rather than telling you anything about the code.
 */
async function startMemoryMongo(): Promise<string | null> {
  try {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    // getUri() returns the server root; append the database name ourselves.
    return `${memoryServer.getUri().replace(/\/$/, '')}/zeni_test`;
  } catch (error) {
    console.warn(
      '[tests/setup] In-memory MongoDB unavailable:',
      error instanceof Error ? error.message : ''
    );
    return null;
  }
}

beforeAll(async () => {
  jest.setTimeout(120000);
  const testMongoUri = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/zeni_test';
  process.env.MONGO_URI = testMongoUri;

  try {
    // Fail fast here: if nothing is listening we want the in-memory fallback,
    // not the production retry schedule.
    await connectDB(0);
    return;
  } catch {
    // fall through to the in-memory server
  }

  const memoryUri = await startMemoryMongo();
  if (!memoryUri) {
    setSkipDbTests('no external or in-memory MongoDB available');
    return;
  }

  process.env.MONGO_URI = memoryUri;
  try {
    await connectDB(0);
  } catch (error) {
    setSkipDbTests('in-memory MongoDB failed to accept connections', error);
  }
}, 120000);

afterAll(async () => {
  await disconnectDB();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  if (originalMongoUri) process.env.MONGO_URI = originalMongoUri;
}, 60000);

beforeEach(async () => {
  if (globalAny.__SKIP_DB_TESTS__) return;
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error('Database not initialized');
  }
  const collections = await db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

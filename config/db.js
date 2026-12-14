const { MongoClient } = require('mongodb');
require('dotenv').config();

let db;

async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.warn('MONGO_URI is missing. Direct submissions are disabled; WhatsApp remains available.');
    return;
  }
  let client;
  try {
    client = new MongoClient(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    const database = client.db('african_nomad_safari');
    const blogs = database.collection('blogs');
    await blogs.createIndex({ slug: 1 }, { unique: true });
    await blogs.createIndex({ createdAt: -1 });
    await blogs.createIndex({ category: 1 });
    await database.collection('travel_requests').createIndex({ createdAt: -1 });
    db = database;
    console.log('Connected to MongoDB');
    return db;
  } catch {
    await client?.close().catch(() => {});
    console.warn('MongoDB initialization failed. Retrying in 30 seconds; WhatsApp remains available.');
    setTimeout(connectDB, 30000).unref();
  }
}

function getDB() {
  if (!db) throw new Error('Database not initialized. Call connectDB() first.');
  return db;
}

module.exports = { connectDB, getDB };

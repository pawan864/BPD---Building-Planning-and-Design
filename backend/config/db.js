import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bpd_portal';
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log(`[MongoDB Connected]: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    console.warn(`[MongoDB Warning]: Unable to connect to MongoDB at ${uri} (${err.message}).`);
    console.warn(`[MongoDB Notice]: Running in Resilient Local Store mode for Mongoose schemas.`);
    return null;
  }
};

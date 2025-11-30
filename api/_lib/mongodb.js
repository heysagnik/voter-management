import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

// Voter Schema
const voterSchema = new mongoose.Schema({
  serialNo: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  relative: { type: String, default: '-' },
  houseNo: { type: String, default: '' },
  age: { type: Number, default: 0 },
  gender: { type: String, enum: ['M', 'F'], default: 'M' },
  voterId: { type: String, required: true, unique: true },
  deleted: { type: Boolean, default: false }
}, { timestamps: true });

const Voter = mongoose.models.Voter || mongoose.model('Voter', voterSchema);

export { dbConnect, Voter };

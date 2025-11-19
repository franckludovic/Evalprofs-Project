import mongoose from 'mongoose';

const connectDB = async (uri) => {
  const mongoUri = uri || process.env.MONGO_URI;
  if (!mongoUri || typeof mongoUri !== 'string') {
    console.error('❌ MongoDB URI is missing. Set MONGO_URI in your .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;

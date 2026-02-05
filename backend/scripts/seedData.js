import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import Data from '../models/DataModel.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/blackcoffer');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Data.deleteMany({});
    console.log('Cleared existing data');

    // Read JSON file
    const filePath = path.join(process.cwd(), '../data/jsondata.json');
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(rawData);

    // Insert data
    const result = await Data.insertMany(jsonData);
    console.log(`${result.length} records inserted successfully`);

    mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

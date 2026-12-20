require('dotenv').config();
const mongoose = require('mongoose');
const Donation = require('./models/Donation');
const connectDatabase = require('./config/database');

function dateOffset(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const sampleDonations = [
  {
    donorName: 'Green Leaf Restaurant',
    donorEmail: 'donor1@example.com',
    donorPhone: '+919876543210',
    foodName: 'Fresh vegetable rice meals',
    category: 'Prepared Meals',
    quantity: 25,
    unit: 'meals',
    servings: 25,
    pickupAddress: 'Deccan Gymkhana, Pune, Maharashtra',
    pickupDate: dateOffset(2),
    pickupTime: '18:00',
    expiryDate: dateOffset(2),
    notes: 'Packed in food-safe containers.'
  },
  {
    donorName: 'Sunrise Bakery',
    donorEmail: 'donor2@example.com',
    donorPhone: '+919876543211',
    foodName: 'Fresh bread and buns',
    category: 'Bakery',
    quantity: 8,
    unit: 'kg',
    servings: 40,
    pickupAddress: 'Kothrud, Pune, Maharashtra',
    pickupDate: dateOffset(2),
    pickupTime: '17:30',
    expiryDate: dateOffset(3),
    notes: 'Pickup from the main counter.'
  },
  {
    donorName: 'Fresh Basket Market',
    donorEmail: 'donor3@example.com',
    donorPhone: '+919876543212',
    foodName: 'Seasonal fruits and vegetables',
    category: 'Fruits & Vegetables',
    quantity: 15,
    unit: 'kg',
    servings: 30,
    pickupAddress: 'Aundh, Pune, Maharashtra',
    pickupDate: dateOffset(3),
    pickupTime: '10:00',
    expiryDate: dateOffset(4),
    notes: 'Please bring reusable crates.'
  }
];

async function seed() {
  await connectDatabase();
  await Donation.deleteMany({ donorEmail: { $in: sampleDonations.map(item => item.donorEmail) } });
  await Donation.insertMany(sampleDonations);
  process.stdout.write('Sample donations added.\n');
  await mongoose.connection.close();
}

seed().catch(async error => {
  process.stderr.write(`${error.message}\n`);
  await mongoose.connection.close();
  process.exit(1);
});

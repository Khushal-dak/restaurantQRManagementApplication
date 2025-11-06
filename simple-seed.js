const mongoose = require('mongoose');
require('dotenv').config();

// Simple models
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'customer' },
  phone: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const CategorySchema = new mongoose.Schema({
  name: String,
  description: String,
  displayOrder: Number,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const ItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  isAvailable: { type: Boolean, default: true },
  isVegetarian: { type: Boolean, default: false },
  isSpicy: { type: Boolean, default: false },
  preparationTime: { type: Number, default: 15 },
  popularity: { type: Number, default: 0 }
}, { timestamps: true });

const TableSchema = new mongoose.Schema({
  number: { type: Number, unique: true },
  qrSlug: { type: String, unique: true },
  capacity: Number,
  location: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Category = mongoose.model('MenuCategory', CategorySchema);
const Item = mongoose.model('MenuItem', ItemSchema);
const Table = mongoose.model('Table', TableSchema);

// Hash password function
const bcrypt = require('bcryptjs');
async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

async function seed() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Item.deleteMany({});
    await Table.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create users
    const hashedPassword = await hashPassword('password');
    const users = await User.create([
      { name: 'Admin User', email: 'admin@example.com', password: hashedPassword, role: 'admin', phone: '9876543210' },
      { name: 'Staff Member', email: 'staff@example.com', password: hashedPassword, role: 'staff', phone: '9876543211' },
      { name: 'Rajesh Kumar', email: 'rajesh@example.com', password: hashedPassword, role: 'customer', phone: '9876543212' }
    ]);
    console.log(`👥 Created ${users.length} users`);

    // Create categories
    const categories = await Category.create([
      { name: 'शुरुआती व्यंजन (Appetizers)', description: 'स्वादिष्ट शुरुआती व्यंजन', displayOrder: 1 },
      { name: 'मुख्य व्यंजन (Main Course)', description: 'पारंपरिक भारतीय मुख्य व्यंजन', displayOrder: 2 },
      { name: 'चावल और बिरयानी (Rice & Biryani)', description: 'सुगंधित चावल के व्यंजन', displayOrder: 3 },
      { name: 'रोटी और नान (Breads)', description: 'ताज़ी रोटी और नान', displayOrder: 4 },
      { name: 'मिठाइयाँ (Desserts)', description: 'पारंपरिक भारतीय मिठाइयाँ', displayOrder: 5 },
      { name: 'पेय पदार्थ (Beverages)', description: 'ठंडे और गर्म पेय', displayOrder: 6 }
    ]);
    console.log(`📂 Created ${categories.length} categories`);

    // Create menu items
    const items = [];
    const [appetizers, mainCourse, rice, breads, desserts, beverages] = categories;

    // Appetizers
    items.push(
      { name: 'समोसा (Samosa)', description: 'कुरकुरे समोसे आलू और मसालों के साथ', price: 80, categoryId: appetizers._id, isVegetarian: true, isSpicy: true },
      { name: 'पकौड़े (Pakoras)', description: 'मिक्स वेजिटेबल पकौड़े चटनी के साथ', price: 120, categoryId: appetizers._id, isVegetarian: true, isSpicy: true },
      { name: 'चिकन टिक्का (Chicken Tikka)', description: 'तंदूर में पके हुए मसालेदार चिकन टुकड़े', price: 280, categoryId: appetizers._id, isSpicy: true },
      { name: 'पनीर टिक्का (Paneer Tikka)', description: 'तंदूर में पके हुए मसालेदार पनीर के टुकड़े', price: 240, categoryId: appetizers._id, isVegetarian: true, isSpicy: true }
    );

    // Main Course
    items.push(
      { name: 'बटर चिकन (Butter Chicken)', description: 'क्रीमी टमाटर ग्रेवी में चिकन', price: 380, categoryId: mainCourse._id, preparationTime: 25 },
      { name: 'पालक पनीर (Palak Paneer)', description: 'पालक की ग्रेवी में पनीर', price: 280, categoryId: mainCourse._id, isVegetarian: true },
      { name: 'दाल मखनी (Dal Makhani)', description: 'क्रीमी काली दाल मक्खन के साथ', price: 220, categoryId: mainCourse._id, isVegetarian: true },
      { name: 'चना मसाला (Chana Masala)', description: 'मसालेदार छोले की सब्जी', price: 180, categoryId: mainCourse._id, isVegetarian: true, isSpicy: true }
    );

    // Rice & Biryani
    items.push(
      { name: 'चिकन बिरयानी (Chicken Biryani)', description: 'सुगंधित बासमती चावल चिकन के साथ', price: 320, categoryId: rice._id, isSpicy: true, preparationTime: 35 },
      { name: 'वेज बिरयानी (Veg Biryani)', description: 'मिक्स वेजिटेबल बिरयानी', price: 250, categoryId: rice._id, isVegetarian: true, isSpicy: true },
      { name: 'जीरा राइस (Jeera Rice)', description: 'जीरे के साथ सुगंधित चावल', price: 150, categoryId: rice._id, isVegetarian: true }
    );

    // Breads
    items.push(
      { name: 'बटर नान (Butter Naan)', description: 'मक्खन लगी नरम नान', price: 80, categoryId: breads._id, isVegetarian: true },
      { name: 'गार्लिक नान (Garlic Naan)', description: 'लहसुन और हर्ब्स के साथ नान', price: 100, categoryId: breads._id, isVegetarian: true },
      { name: 'तंदूरी रोटी (Tandoori Roti)', description: 'तंदूर में बनी गेहूं की रोटी', price: 50, categoryId: breads._id, isVegetarian: true }
    );

    // Desserts
    items.push(
      { name: 'गुलाब जामुन (Gulab Jamun)', description: 'मीठे सिरप में डूबे गुलाब जामुन', price: 120, categoryId: desserts._id, isVegetarian: true },
      { name: 'रसमलाई (Rasmalai)', description: 'मलाईदार रसमलाई', price: 150, categoryId: desserts._id, isVegetarian: true },
      { name: 'कुल्फी (Kulfi)', description: 'पारंपरिक भारतीय आइसक्रीम', price: 100, categoryId: desserts._id, isVegetarian: true }
    );

    // Beverages
    items.push(
      { name: 'मसाला चाय (Masala Chai)', description: 'पारंपरिक भारतीय मसाला चाय', price: 40, categoryId: beverages._id, isVegetarian: true, isSpicy: true },
      { name: 'लस्सी (Lassi)', description: 'मीठी या नमकीन दही की लस्सी', price: 80, categoryId: beverages._id, isVegetarian: true },
      { name: 'नींबू पानी (Nimbu Paani)', description: 'ताज़ा नींबू पानी', price: 60, categoryId: beverages._id, isVegetarian: true }
    );

    await Item.create(items);
    console.log(`🍽️ Created ${items.length} menu items`);

    // Create tables
    const tables = [];
    for (let i = 1; i <= 10; i++) {
      tables.push({
        number: i,
        qrSlug: `table-${i}-${Date.now()}`,
        capacity: i <= 2 ? 2 : i <= 6 ? 4 : 6,
        location: i <= 3 ? 'Window Side' : i <= 6 ? 'Center Hall' : 'VIP Section'
      });
    }
    await Table.create(tables);
    console.log(`🪑 Created ${tables.length} tables`);

    console.log(`
🎉 Database seeded successfully!

🔐 Login Credentials:
👨‍💼 Admin: admin@example.com / password
👨‍🍳 Staff: staff@example.com / password  
👤 Customer: rajesh@example.com / password

🚀 Start server: npm run dev
🌐 Open: http://localhost:5000/health
    `);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
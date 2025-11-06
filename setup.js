#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Restaurant QR Menu System - Quick Setup\n');

// Check if .env exists
if (!fs.existsSync('.env')) {
  console.log('❌ .env file not found!');
  console.log('Please create a .env file first.');
  process.exit(1);
}

// Test MongoDB connection
async function testMongoDB() {
  try {
    console.log('📡 Testing MongoDB connection...');
    execSync('node test-connection.js', { stdio: 'inherit' });
    return true;
  } catch (error) {
    return false;
  }
}

// Setup local MongoDB
function setupLocalMongoDB() {
  console.log('\n🔧 Setting up local MongoDB...');
  
  const envContent = fs.readFileSync('.env', 'utf8');
  const updatedEnv = envContent
    .replace(/^MONGO_URI=mongodb\+srv:\/\/.*$/m, '# MONGO_URI=mongodb+srv://khushaldak4444_db_user:kd%4004042004@cluster0.5dii7q1.mongodb.net/restaurant_qr_menu')
    .replace(/^# MONGO_URI=mongodb:\/\/localhost:27017\/restaurant_qr_menu$/m, 'MONGO_URI=mongodb://localhost:27017/restaurant_qr_menu');
  
  fs.writeFileSync('.env', updatedEnv);
  console.log('✅ Updated .env to use local MongoDB');
}

// Main setup function
async function main() {
  console.log('Step 1: Testing current MongoDB configuration...');
  
  const mongoWorks = await testMongoDB();
  
  if (!mongoWorks) {
    console.log('\n❌ MongoDB Atlas connection failed.');
    console.log('\n📋 Options:');
    console.log('1. Fix MongoDB Atlas IP whitelisting (see MONGODB_SETUP.md)');
    console.log('2. Switch to local MongoDB');
    console.log('3. Use Docker MongoDB');
    
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    rl.question('\nWould you like to switch to local MongoDB? (y/n): ', (answer) => {
      if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
        setupLocalMongoDB();
        console.log('\n📖 Next steps:');
        console.log('1. Install MongoDB locally (see MONGODB_SETUP.md)');
        console.log('2. Run: npm run seed');
        console.log('3. Run: npm run dev');
      } else {
        console.log('\n📖 Please check MONGODB_SETUP.md for Atlas setup instructions.');
      }
      rl.close();
    });
  } else {
    console.log('\n✅ MongoDB connection successful!');
    console.log('\n📖 Next steps:');
    console.log('1. Run: npm run seed');
    console.log('2. Run: npm run dev');
    console.log('3. Open: http://localhost:5000');
  }
}

main().catch(console.error);
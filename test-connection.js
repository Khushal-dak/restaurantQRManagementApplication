const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('URI (masked):', process.env.MONGO_URI.replace(/\/\/.*@/, '//***:***@'));
    
    // Set a shorter timeout for testing
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 seconds
      connectTimeoutMS: 10000,
    };

    console.log('Attempting to connect...');
    const connection = await mongoose.connect(process.env.MONGO_URI, options);
    
    console.log('✅ Successfully connected to MongoDB!');
    console.log('Database name:', connection.connection.name);
    console.log('Host:', connection.connection.host);
    
    // Test a simple operation
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed successfully');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.message.includes('IP')) {
      console.log('\n💡 Possible solutions:');
      console.log('1. Add your current IP address to MongoDB Atlas whitelist');
      console.log('2. Or add 0.0.0.0/0 to allow all IPs (for development only)');
      console.log('3. Check if your network/firewall is blocking the connection');
    }
    
    if (error.message.includes('authentication')) {
      console.log('\n💡 Check your MongoDB credentials:');
      console.log('1. Verify username and password are correct');
      console.log('2. Make sure the user has proper database permissions');
    }
    
    process.exit(1);
  }
}

testConnection();
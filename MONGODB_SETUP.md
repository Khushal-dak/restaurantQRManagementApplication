# MongoDB Setup Guide

## Issue: IP Whitelisting Required

Your MongoDB Atlas cluster requires IP whitelisting. Here are the solutions:

## Option 1: Fix MongoDB Atlas (Recommended for Production)

### Step 1: Whitelist Your IP Address
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Log in to your account
3. Select your project and cluster
4. Go to "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Choose one of these options:
   - **Add Current IP Address** (most secure)
   - **Allow Access from Anywhere** (0.0.0.0/0) - for development only

### Step 2: Verify Database User Permissions
1. Go to "Database Access" in the left sidebar
2. Make sure user `khushaldak4444_db_user` exists
3. Ensure it has "Read and write to any database" permissions
4. Verify the password is correct: `kd@04042004`

### Step 3: Test Connection
```bash
node test-connection.js
```

## Option 2: Use Local MongoDB (For Development)

### Install MongoDB Community Edition

#### Windows:
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Start MongoDB service
4. MongoDB will run on `mongodb://localhost:27017`

#### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

#### Ubuntu/Linux:
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Update .env for Local MongoDB
```env
# Comment out Atlas URI
# MONGO_URI=mongodb+srv://khushaldak4444_db_user:kd%4004042004@cluster0.5dii7q1.mongodb.net/restaurant_qr_menu

# Use local MongoDB
MONGO_URI=mongodb://localhost:27017/restaurant_qr_menu
```

## Option 3: Use MongoDB Docker Container

### Install Docker
Download and install Docker Desktop from: https://www.docker.com/products/docker-desktop

### Run MongoDB Container
```bash
# Pull and run MongoDB
docker run -d --name mongodb -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password mongo:latest

# Update .env file
MONGO_URI=mongodb://admin:password@localhost:27017/restaurant_qr_menu?authSource=admin
```

## Testing Your Setup

After choosing any option above, test the connection:

```bash
# Test connection
node test-connection.js

# If successful, seed the database
npm run seed

# Start the server
npm run dev
```

## Troubleshooting

### Common Issues:

1. **"IP not whitelisted"**
   - Add your IP to MongoDB Atlas Network Access
   - Or use local MongoDB

2. **"Authentication failed"**
   - Check username/password in .env file
   - Verify user permissions in MongoDB Atlas

3. **"Connection timeout"**
   - Check firewall settings
   - Verify MongoDB service is running (for local setup)

4. **"Database not found"**
   - This is normal - MongoDB creates databases automatically
   - Run the seed script to populate data

### Get Your Current IP Address:
```bash
# Windows
curl ifconfig.me

# Or visit: https://whatismyipaddress.com/
```

## Recommended Next Steps:

1. **For Development**: Use local MongoDB (Option 2)
2. **For Production**: Fix Atlas IP whitelisting (Option 1)
3. **For Quick Testing**: Use Docker MongoDB (Option 3)

Once you have MongoDB running, the application will work perfectly!
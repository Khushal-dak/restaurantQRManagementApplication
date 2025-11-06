# Restaurant QR Menu System

A complete MERN stack application for restaurant QR menu management with admin, staff, and customer panels.

## Features

### Customer Features
- Scan QR codes to access table-specific menus
- Browse menu items with categories, search, and filters
- Add items to cart with special instructions
- Place orders as guest or registered user
- Real-time order tracking
- Order history and profile management

### Staff Features
- Live order queue with status management
- Order status updates (placed → confirmed → preparing → ready → served)
- Sound notifications for new orders
- Urgent order alerts for delayed orders
- Order details and special instructions

### Admin Features
- Complete menu management (categories and items)
- User management (staff and customers)
- Table management with QR code generation
- Order monitoring and analytics
- Dashboard with sales statistics
- Image upload for menu items

## Technology Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js, React Router, React Query
- **Authentication**: JWT with refresh tokens
- **File Upload**: Multer
- **QR Code Generation**: qrcode library
- **Styling**: Custom CSS with responsive design

## Project Structure

```
restaurant-qr-menu-system/
├── server/                     # Backend server files
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   ├── config/                # Configuration files
│   │   ├── database.js        # MongoDB connection
│   │   └── multer.js          # File upload configuration
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js            # Authentication middleware
│   │   ├── errorHandler.js    # Global error handler
│   │   └── logger.js          # Request logging
│   ├── models/                # Mongoose models
│   │   ├── User.js            # User model
│   │   ├── Table.js           # Table model
│   │   ├── MenuCategory.js    # Menu category model
│   │   ├── MenuItem.js        # Menu item model
│   │   └── Order.js           # Order model
│   ├── routes/                # API routes
│   │   ├── auth.js            # Authentication routes
│   │   ├── menu.js            # Menu management routes
│   │   ├── orders.js          # Order management routes
│   │   ├── tables.js          # Table management routes
│   │   └── users.js           # User management routes
│   └── scripts/               # Utility scripts
│       └── seedDatabase.js    # Database seeding script
├── client/                    # Frontend React app
├── uploads/                   # File upload directory
├── .env                       # Environment variables
├── package.json              # Project dependencies
└── README.md                  # Project documentation
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB database
- npm or yarn

### Quick Start

1. **Clone and Install Dependencies:**
```bash
git clone <repository-url>
cd restaurant-qr-menu-system
npm install
```

2. **Database Setup:**
The `.env` file is already configured. You have 3 options:

**Option A: MongoDB Atlas (Current - requires IP whitelisting)**
```bash
# Test connection first
npm run test:connection

# If it fails, see MONGODB_SETUP.md for IP whitelisting instructions
```

**Option B: Local MongoDB (Recommended for development)**
```bash
# Install MongoDB locally, then update .env:
# Comment out Atlas URI and uncomment local URI
# MONGO_URI=mongodb://localhost:27017/restaurant_qr_menu

npm run test:connection
```

**Option C: Quick Setup Helper**
```bash
npm run setup
# This will guide you through the setup process
```

3. **Seed Database:**
```bash
npm run seed
```

4. **Start Development Servers:**

**Option 1: Start both frontend and backend together:**
```bash
npm run dev:full
```

**Option 2: Start servers separately:**

Backend only:
```bash
npm run dev
```

Frontend only (in another terminal):
```bash
cd client
npm install
npm start
```

### 🚨 MongoDB Connection Issues?

If you get connection errors, check `MONGODB_SETUP.md` for detailed setup instructions.

### Production Deployment

1. **Build the client:**
```bash
npm run build
```

2. **Start production server:**
```bash
npm start
```

## Default Login Credentials

### Admin
- Email: admin@example.com
- Password: password

### Staff
- Email: staff@example.com
- Password: password

### Customer
- Email: rajesh@example.com
- Password: password

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Menu
- `GET /api/menu/by-table/:slug` - Get menu by table QR slug
- `GET /api/menu/items` - Get menu items with filters
- `GET /api/menu/categories` - Get menu categories
- `POST /api/menu/items` - Create menu item (admin)
- `PUT /api/menu/items/:id` - Update menu item (admin)
- `DELETE /api/menu/items/:id` - Delete menu item (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get orders with filters (staff/admin)
- `GET /api/orders/me` - Get customer's orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status (staff/admin)

### Tables
- `GET /api/tables` - Get all tables (admin)
- `POST /api/tables` - Create table (admin)
- `GET /api/tables/:id/qr` - Generate QR code (admin)
- `GET /api/tables/by-slug/:slug` - Get table by QR slug

### Users
- `GET /api/users` - Get all users (admin)
- `POST /api/users` - Create user (admin)
- `PUT /api/users/:id` - Update user (admin)
- `DELETE /api/users/:id` - Delete user (admin)

## Database Schema

### User
- name, email, password, role (customer/staff/admin), phone, isActive

### Table
- number, qrSlug, capacity, location, isActive, activeSessionId

### MenuCategory
- name, description, displayOrder, isActive, imageUrl

### MenuItem
- name, description, price, categoryId, imageUrl, isAvailable, isVegetarian, isSpicy, tags, preparationTime, popularity

### Order
- orderNumber, tableId, customerId, customerName, customerPhone, items, status, subtotal, tax, total, specialInstructions, estimatedTime, actualTime, assignedStaff

## Deployment

### Production Build

1. Build the client:
```bash
cd client
npm run build
```

2. Start production server:
```bash
npm start
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Update `MONGO_URI` with production database
- Change JWT secrets to secure random strings
- Set `CLIENT_URL` for QR code generation

## Features in Detail

### QR Code System
- Each table has a unique QR slug
- QR codes link to `/menu/:slug` route
- Table context is maintained throughout the ordering process

### Order Management
- Real-time status updates
- Estimated preparation times
- Staff assignment and tracking
- Order analytics and reporting

### Role-Based Access Control
- JWT-based authentication
- Route protection based on user roles
- Middleware for API endpoint security

### Responsive Design
- Mobile-first approach
- Touch-friendly interface for tablets
- Optimized for restaurant environments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
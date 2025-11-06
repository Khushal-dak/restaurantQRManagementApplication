const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Trust proxy for production deployment
app.set('trust proxy', 1);

// Enhanced CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      process.env.CLIENT_URL
    ].filter(Boolean);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins for demo
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

// Apply CORS
app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// In-memory database that persists across requests
const database = {
  users: [
    {
      _id: 'admin1',
      name: 'Admin User',
      email: 'admin@spiceqr.in',
      role: 'admin',
      isActive: true
    },
    {
      _id: 'staff1',
      name: 'Kitchen Staff',
      email: 'staff@spiceqr.in',
      role: 'staff',
      isActive: true
    }
  ],
  
  menuItems: [
  {
    _id: '1',
    name: 'Paneer Butter Masala',
    description: 'Creamy tomato-based curry with soft paneer cubes, served with basmati rice or naan',
    price: 280,
    categoryId: { _id: 'cat1', name: 'Main Course' },
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 15
  },
  {
    _id: '2',
    name: 'Dal Tadka',
    description: 'Yellow lentils tempered with cumin, garlic, and aromatic spices',
    price: 180,
    categoryId: { _id: 'cat1', name: 'Main Course' },
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 12
  },
  {
    _id: '3',
    name: 'Chole Bhature',
    description: 'Spicy chickpea curry served with fluffy deep-fried bread',
    price: 220,
    categoryId: { _id: 'cat1', name: 'Main Course' },
    imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: true,
    preparationTime: 18
  },
  {
    _id: '4',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato curry, served with coconut chutney and sambar',
    price: 160,
    categoryId: { _id: 'cat2', name: 'South Indian' },
    imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 20
  },
  {
    _id: '5',
    name: 'Idli Sambar',
    description: 'Steamed rice cakes served with lentil soup and coconut chutney',
    price: 120,
    categoryId: { _id: 'cat2', name: 'South Indian' },
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 10
  },
  {
    _id: '6',
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices',
    price: 320,
    categoryId: { _id: 'cat3', name: 'Rice & Biryani' },
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 25
  },
  {
    _id: '7',
    name: 'Aloo Gobi',
    description: 'Dry curry made with potatoes and cauliflower, seasoned with turmeric and spices',
    price: 200,
    categoryId: { _id: 'cat1', name: 'Main Course' },
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 15
  },
  {
    _id: '8',
    name: 'Samosa (2 pieces)',
    description: 'Crispy triangular pastries filled with spiced potatoes and peas',
    price: 80,
    categoryId: { _id: 'cat4', name: 'Starters' },
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 8
  },
  {
    _id: '9',
    name: 'Pani Puri (6 pieces)',
    description: 'Crispy hollow puris filled with spicy tangy water, tamarind chutney, and chickpeas',
    price: 100,
    categoryId: { _id: 'cat4', name: 'Starters' },
    imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: true,
    preparationTime: 5
  },
  {
    _id: '10',
    name: 'Gulab Jamun (2 pieces)',
    description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
    price: 120,
    categoryId: { _id: 'cat5', name: 'Desserts' },
    imageUrl: 'https://images.unsplash.com/photo-1571167530149-c72f2b4c2f8d?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 5
  },
  {
    _id: '11',
    name: 'Kulfi',
    description: 'Traditional Indian ice cream flavored with cardamom and pistachios',
    price: 90,
    categoryId: { _id: 'cat5', name: 'Desserts' },
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 3
  },
  {
    _id: '12',
    name: 'Masala Chai',
    description: 'Traditional Indian spiced tea brewed with milk and aromatic spices',
    price: 40,
    categoryId: { _id: 'cat6', name: 'Beverages' },
    imageUrl: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isSpicy: false,
    preparationTime: 5
  }
  ],
  
  orders: [
    {
      _id: '1',
      orderNumber: 'ORD-20241105-001',
      tableId: { _id: 'table1', number: 5 },
      status: 'preparing',
      items: [
        { name: 'Paneer Butter Masala', quantity: 2, price: 280 },
        { name: 'Dal Tadka', quantity: 1, price: 180 }
      ],
      total: 740,
      createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
      estimatedTime: 20
    },
    {
      _id: '2',
      orderNumber: 'ORD-20241105-002',
      tableId: { _id: 'table2', number: 3 },
      status: 'ready',
      items: [
        { name: 'Masala Dosa', quantity: 1, price: 160 }
      ],
      total: 160,
      createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
      estimatedTime: 15
    },
    {
      _id: '3',
      orderNumber: 'ORD-20241105-003',
      tableId: { _id: 'table3', number: 7 },
      status: 'placed',
      items: [
        { name: 'Paneer Butter Masala', quantity: 3, price: 280 },
        { name: 'Veg Biryani', quantity: 1, price: 320 }
      ],
      total: 1160,
      createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
      estimatedTime: 25
    },
    {
      _id: '4',
      orderNumber: 'ORD-20241105-004',
      tableId: { _id: 'table4', number: 12 },
      status: 'placed',
      items: [
        { name: 'Chole Bhature', quantity: 2, price: 220 },
        { name: 'Masala Chai', quantity: 2, price: 40 }
      ],
      total: 520,
      createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
      estimatedTime: 18
    }
  ],
  
  // Analytics data
  analytics: {
    todayOrders: 47,
    todayRevenue: 12475,
    todayProfit: 6237,
    totalCustomers: 156,
    popularItems: [
      { name: 'Paneer Butter Masala', orderCount: 12, revenue: 3360 },
      { name: 'Veg Biryani', orderCount: 8, revenue: 2560 },
      { name: 'Masala Dosa', orderCount: 6, revenue: 960 }
    ]
  }
};

// Helper functions to generate IDs
const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);
const generateOrderNumber = () => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const timeStr = Date.now().toString().slice(-4);
  return `ORD-${dateStr}-${timeStr}`;
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: 'Mock Database Connected'
  });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Simple authentication
  const user = database.users.find(u => u.email === email);
  if (user && password === 'demo123') {
    res.json({
      success: true,
      token: 'mock-jwt-token',
      user: user
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials. Use demo123 as password.'
    });
  }
});

app.get('/api/auth/me', (req, res) => {
  // Mock user from token
  res.json({
    user: database.users[0] // Return admin user for demo
  });
});

// Menu routes
app.get('/api/menu', (req, res) => {
  res.json(database.menuItems);
});

app.get('/api/menu/featured', (req, res) => {
  res.json(database.menuItems.slice(0, 6));
});

// Add menu item (Admin only)
app.post('/api/menu', (req, res) => {
  const newItem = {
    _id: generateId(),
    ...req.body,
    isAvailable: true
  };
  database.menuItems.push(newItem);
  res.status(201).json(newItem);
});

// Update menu item (Admin only)
app.put('/api/menu/:id', (req, res) => {
  const { id } = req.params;
  const itemIndex = database.menuItems.findIndex(item => item._id === id);
  
  if (itemIndex !== -1) {
    database.menuItems[itemIndex] = { ...database.menuItems[itemIndex], ...req.body };
    res.json(database.menuItems[itemIndex]);
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

// Delete menu item (Admin only)
app.delete('/api/menu/:id', (req, res) => {
  const { id } = req.params;
  const itemIndex = database.menuItems.findIndex(item => item._id === id);
  
  if (itemIndex !== -1) {
    database.menuItems.splice(itemIndex, 1);
    res.json({ message: 'Menu item deleted successfully' });
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

app.get('/api/menu/categories', (req, res) => {
  const categories = [
    { _id: 'cat1', name: 'Main Course' },
    { _id: 'cat2', name: 'South Indian' },
    { _id: 'cat3', name: 'Rice & Biryani' },
    { _id: 'cat4', name: 'Starters' },
    { _id: 'cat5', name: 'Desserts' },
    { _id: 'cat6', name: 'Beverages' }
  ];
  res.json(categories);
});

// Order routes
app.get('/api/orders/active', (req, res) => {
  // Return orders that are not completed or cancelled, sorted by creation time
  const activeOrders = database.orders
    .filter(order => !['completed', 'cancelled'].includes(order.status))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Newest first
  res.json(activeOrders);
});

app.get('/api/orders/today', (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = database.orders.filter(order => 
    order.createdAt.slice(0, 10) === today
  );
  
  const revenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
  const profit = Math.round(revenue * 0.5); // 50% profit margin
  
  // Update analytics
  database.analytics.todayOrders = todayOrders.length;
  database.analytics.todayRevenue = revenue;
  database.analytics.todayProfit = profit;
  
  res.json({
    count: todayOrders.length,
    revenue: revenue,
    profit: profit,
    orders: todayOrders
  });
});

app.get('/api/orders', (req, res) => {
  res.json(database.orders);
});

app.post('/api/orders', (req, res) => {
  const newOrder = {
    _id: generateId(),
    orderNumber: generateOrderNumber(),
    ...req.body,
    status: 'preparing', // Start orders directly in preparing status for staff to see
    createdAt: new Date().toISOString(),
    estimatedTime: 20
  };
  
  database.orders.push(newOrder);
  
  // Update analytics
  database.analytics.todayOrders += 1;
  database.analytics.todayRevenue += newOrder.total;
  database.analytics.todayProfit += Math.round(newOrder.total * 0.5);
  
  // Update popular items
  newOrder.items.forEach(item => {
    const popularItem = database.analytics.popularItems.find(p => p.name === item.name);
    if (popularItem) {
      popularItem.orderCount += item.quantity;
      popularItem.revenue += (item.price * item.quantity);
    } else {
      database.analytics.popularItems.push({
        name: item.name,
        orderCount: item.quantity,
        revenue: item.price * item.quantity
      });
    }
  });
  
  // Sort popular items by order count
  database.analytics.popularItems.sort((a, b) => b.orderCount - a.orderCount);
  database.analytics.popularItems = database.analytics.popularItems.slice(0, 10);
  
  console.log(`New order placed: ${newOrder.orderNumber} - Total: ₹${newOrder.total}`);
  res.status(201).json(newOrder);
});

app.patch('/api/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const orderIndex = database.orders.findIndex(order => order._id === id);
  if (orderIndex !== -1) {
    const oldStatus = database.orders[orderIndex].status;
    database.orders[orderIndex].status = status;
    database.orders[orderIndex].updatedAt = new Date().toISOString();
    
    console.log(`Order ${database.orders[orderIndex].orderNumber} status changed: ${oldStatus} → ${status}`);
    res.json(database.orders[orderIndex]);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.get('/api/orders/my-orders', (req, res) => {
  // For demo, return recent orders
  const recentOrders = database.orders.slice(-5).reverse();
  res.json(recentOrders);
});

// Table routes
app.get('/api/tables/slug/:slug', (req, res) => {
  const { slug } = req.params;
  res.json({
    _id: 'demo-table',
    number: slug === 'demo' ? 'Demo' : '1',
    capacity: 4,
    location: 'Main Dining Area'
  });
});

// Analytics routes
app.get('/api/analytics/dashboard', (req, res) => {
  res.json({
    totalCustomers: database.analytics.totalCustomers,
    popularItems: database.analytics.popularItems
  });
});

// User routes
app.get('/api/users/staff', (req, res) => {
  const staff = database.users.filter(user => user.role === 'staff');
  res.json(staff.map(s => ({ ...s, salary: 25000 })));
});

// Add staff member (Admin only)
app.post('/api/users/staff', (req, res) => {
  const newStaff = {
    _id: generateId(),
    ...req.body,
    role: 'staff',
    isActive: true
  };
  database.users.push(newStaff);
  res.status(201).json(newStaff);
});

// Update staff member (Admin only)
app.put('/api/users/staff/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = database.users.findIndex(user => user._id === id);
  
  if (userIndex !== -1) {
    database.users[userIndex] = { ...database.users[userIndex], ...req.body };
    res.json(database.users[userIndex]);
  } else {
    res.status(404).json({ message: 'Staff member not found' });
  }
});

// Delete staff member (Admin only)
app.delete('/api/users/staff/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = database.users.findIndex(user => user._id === id);
  
  if (userIndex !== -1) {
    database.users.splice(userIndex, 1);
    res.json({ message: 'Staff member removed successfully' });
  } else {
    res.status(404).json({ message: 'Staff member not found' });
  }
});

// Serve static files from React build in production
if (process.env.NODE_ENV === 'production') {
  const buildPath = path.join(__dirname, 'client/build');
  app.use(express.static(buildPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
} else {
  // Development mode - provide helpful message
  app.get('*', (req, res) => {
    res.json({
      message: 'Restaurant QR Menu System API - Demo Mode',
      version: '1.0.0',
      environment: 'development',
      endpoints: {
        auth: '/api/auth',
        menu: '/api/menu',
        orders: '/api/orders',
        tables: '/api/tables',
        users: '/api/users'
      },
      note: 'This is a demo server with mock data. Use admin@spiceqr.in / demo123 to login as admin, or staff@spiceqr.in / demo123 for staff.'
    });
  });
}

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  res.status(error.status || 500).json({
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
🚀 Restaurant QR Menu System Demo Server Started
📍 Port: ${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
📅 Started at: ${new Date().toISOString()}
🔗 Health check: http://localhost:${PORT}/health
🎯 Demo credentials: admin@spiceqr.in / demo123 (admin) or staff@spiceqr.in / demo123 (staff)
  `);
});

module.exports = app;
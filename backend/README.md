# Projexi Backend API

Express.js backend server for Projexi application with MongoDB database.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/projexi
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- **POST** `/api/auth/signup` - Create new user account
  - Body: `{ email, password, full_name, role }`
  - Response: `{ profile, token }`
  - Roles: `entrepreneur`, `investor`, `dealer`, `admin`

- **POST** `/api/auth/signin` - Sign in user
  - Body: `{ email, password }`
  - Response: `{ profile, token }`

- **GET** `/api/auth/me` - Get current user
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ user }`

- **PUT** `/api/auth/profile` - Update user profile
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ full_name?, avatar_url?, bio?, location?, phone? }`
  - Response: `{ profile }`

### Profiles
- **GET** `/api/profiles/:id` - Get profile by ID
  - Response: `{ profile }`

- **PUT** `/api/profiles/:id` - Update profile
  - Headers: `Authorization: Bearer <token>`
  - Body: Profile update fields
  - Response: `{ profile }`

### Community
- **GET** `/api/community/posts` - Get all community posts
  - Query: `?limit=50`
  - Response: `{ posts }`

- **POST** `/api/community/posts` - Create new post
  - Body: `{ author_id, content, media_urls? }`
  - Response: `{ post }`

- **POST** `/api/community/posts/:id/like` - Toggle like on post
  - Body: `{ user_id }`
  - Response: `{ liked: boolean }`

- **GET** `/api/community/posts/:id/comments` - Get post comments
  - Response: `{ comments }`

- **POST** `/api/community/posts/:id/comments` - Create comment
  - Body: `{ author_id, content }`
  - Response: `{ comment }`

- **DELETE** `/api/community/comments/:id` - Delete comment
  - Response: `{ message: 'Comment deleted' }`

### Events
- **GET** `/api/events` - Get all events
  - Query: `?limit=50`
  - Response: `{ events }`

- **POST** `/api/events` - Create event
  - Body: `{ title, description, date, location, organizer_id }`
  - Response: `{ event }`

- **POST** `/api/events/:id/register` - Register for event
  - Body: `{ user_id }`
  - Response: `{ registration }`

- **DELETE** `/api/events/:id/register` - Unregister from event
  - Body: `{ user_id }`
  - Response: `{ message: 'Unregistered from event' }`

- **GET** `/api/events/:id/registrations` - Get event registrations
  - Response: `{ registrations }`

- **GET** `/api/events/user/:id/registrations` - Get user registrations
  - Response: `{ registrations }`

### Messages
- **GET** `/api/messages/conversations/:userId` - Get user conversations
  - Response: `{ conversations }`

- **GET** `/api/messages/:userId1/:userId2` - Get messages between users
  - Response: `{ messages }`

- **POST** `/api/messages` - Create message
  - Body: `{ sender_id, recipient_id, content }`
  - Response: `{ message }`

- **PUT** `/api/messages/mark-read` - Mark messages as read
  - Body: `{ senderId, recipientId }`
  - Response: `{ message: 'Messages marked as read' }`

### Ideas
- **GET** `/api/ideas` - Get all ideas
  - Query: `?limit=50&entrepreneur_id={id}` (optional: filter by entrepreneur)
  - Response: `{ ideas }`
  - Note: Use `entrepreneur_id` query param to get ideas for specific entrepreneur

- **GET** `/api/ideas/:id` - Get idea by ID
  - Response: `{ idea }`
  - Note: Returns idea with populated entrepreneur details

- **POST** `/api/ideas` - Create idea
  - Body: `{ title, industry, funding_goal, description, entrepreneur_id, stage?, market_size?, traction?, blind_pitch?, phases? }`
  - Response: `{ idea }`
  - Optional fields:
    - `stage`: Development stage (e.g., "MVP", "Launch")
    - `market_size`: Market size information
    - `traction`: Current traction details
    - `blind_pitch`: Boolean for anonymous posting
    - `phases`: Array of funding phases `[{ name, amount, description }]`

- **PUT** `/api/ideas/:id` - Update idea
  - Body: Idea update fields
  - Response: `{ idea }`

- **DELETE** `/api/ideas/:id` - Delete idea
  - Response: `{ message: 'Idea deleted' }`

### Products
- **GET** `/api/products` - Get all products
  - Query: `?limit=50`
  - Response: `{ products }`

- **GET** `/api/products/dealer/:dealerId` - Get products by dealer
  - Response: `{ products }`

- **GET** `/api/products/:id` - Get product by ID
  - Response: `{ product }`

- **POST** `/api/products` - Create product
  - Body: `{ dealer_id, name, description, price, moq, image_urls }`
  - Response: `{ product }`

- **PUT** `/api/products/:id` - Update product
  - Body: Product update fields
  - Response: `{ product }`

- **DELETE** `/api/products/:id` - Delete product
  - Response: `{ message: 'Product deleted' }`

### Connections
- **GET** `/api/connections/:userId` - Get user connections
  - Response: `{ connections }`

- **POST** `/api/connections` - Create connection request
  - Body: `{ requester_id, recipient_id }`
  - Response: `{ connection }`

- **PUT** `/api/connections/:id/status` - Update connection status
  - Body: `{ status }` - `pending`, `accepted`, `rejected`
  - Response: `{ connection }`

- **DELETE** `/api/connections/:id` - Delete connection
  - Response: `{ message: 'Connection deleted' }`

### Investments
- **GET** `/api/investments/idea/:ideaId` - Get investments by idea
  - Response: `{ investments }`

- **GET** `/api/investments/investor/:investorId` - Get investments by investor
  - Response: `{ investments }`

- **GET** `/api/investments/:id` - Get investment by ID
  - Response: `{ investment }`

- **POST** `/api/investments` - Create investment
  - Body: `{ idea_id, investor_id, amount }`
  - Response: `{ investment }`
  - Note: Automatically updates idea funding_received and creates notification for entrepreneur

### Notifications
- **GET** `/api/notifications/user/:userId` - Get user notifications
  - Query: `?limit=50`
  - Response: `{ notifications }`

- **GET** `/api/notifications/user/:userId/unread-count` - Get unread notification count
  - Response: `{ count }`

- **PUT** `/api/notifications/:id/read` - Mark notification as read
  - Response: `{ notification }`

- **PUT** `/api/notifications/user/:userId/read-all` - Mark all notifications as read
  - Response: `{ success: true }`

- **POST** `/api/notifications` - Create notification (internal use)
  - Body: `{ recipient_id, sender_id?, type, title, message, link?, metadata? }`
  - Response: `{ notification }`
  - Types: `investment`, `connection`, `message`, `event`, `idea_view`, `product_inquiry`, `system`

- **DELETE** `/api/notifications/:id` - Delete notification
  - Response: `{ success: true }`

### Admin (Admin Role Required)
- **GET** `/api/admin/stats` - Get platform statistics
  - Response: `{ stats: { totalUsers, entrepreneurs, investors, dealers, totalIdeas, totalProducts, totalInvestments, totalInvestmentAmount, totalMessages, totalEvents, communityPosts, activeIdeas, fundedIdeas } }`

- **GET** `/api/admin/users/recent` - Get recent users
  - Query: `?limit=10`
  - Response: `{ users }`

- **GET** `/api/admin/users` - Get all users
  - Query: `?limit=100`
  - Response: `{ users }`

- **GET** `/api/admin/ideas/recent` - Get recent ideas
  - Query: `?limit=10`
  - Response: `{ ideas }`

- **GET** `/api/admin/investments/recent` - Get recent investments
  - Query: `?limit=10`
  - Response: `{ investments }`

- **PUT** `/api/admin/users/:id` - Update user (admin action)
  - Body: User update fields
  - Response: `{ user }`

- **DELETE** `/api/admin/ideas/:id` - Delete idea (admin action)
  - Response: `{ success: true }`

- **DELETE** `/api/admin/products/:id` - Delete product (admin action)
  - Response: `{ success: true }`

- **DELETE** `/api/admin/posts/:id` - Delete community post (admin action)
  - Response: `{ success: true }`

### Health Check
- **GET** `/api/health` - Server health check
  - Response: `{ status: 'ok', message: 'Server is running' }`

## Authentication

Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

Tokens are obtained from `/api/auth/signup` or `/api/auth/signin` endpoints.

### Role-Based Access Control

Some endpoints require specific user roles:

**Admin Only:**
- All `/api/admin/*` endpoints require `role: 'admin'`

**Entrepreneur:**
- Can create ideas via `/api/ideas`
- Can view their own ideas via `/api/ideas?entrepreneur_id={id}`

**Investor:**
- Can create investments via `/api/investments`
- Can view investment opportunities via `/api/ideas`

**Dealer:**
- Can create products via `/api/products`
- Can view their own products via `/api/products/dealer/{id}`

## Error Responses

All endpoints may return error responses in the following format:
```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Data Models

### User/Profile
```javascript
{
  id: String,
  email: String,
  full_name: String,
  role: String, // 'entrepreneur' | 'investor' | 'dealer' | 'admin'
  avatar_url: String,
  bio: String,
  location: String,
  phone: String,
  created_at: Date,
  updated_at: Date
}
```

### Idea
```javascript
{
  id: String,
  title: String,
  industry: String,
  funding_goal: Number,
  funding_received: Number,
  description: String,
  status: String, // 'active' | 'funded' | 'closed'
  entrepreneur_id: String,
  stage: String,
  market_size: String,
  traction: String,
  blind_pitch: Boolean,
  phases: [{ name: String, amount: Number, description: String }],
  views: Number,
  created_at: Date,
  updated_at: Date
}
```

### Investment
```javascript
{
  id: String,
  idea_id: String,
  investor_id: String,
  amount: Number,
  created_at: Date
}
```

### Notification
```javascript
{
  id: String,
  recipient_id: String,
  sender_id: String,
  type: String, // 'investment' | 'connection' | 'message' | 'event' | 'idea_view' | 'product_inquiry' | 'system'
  title: String,
  message: String,
  link: String,
  read: Boolean,
  metadata: Object,
  created_at: Date,
  updated_at: Date
}
```

### Product
```javascript
{
  id: String,
  dealer_id: String,
  name: String,
  description: String,
  price: Number,
  moq: Number, // Minimum Order Quantity
  image_urls: [String],
  created_at: Date,
  updated_at: Date
}
```

### Community Post
```javascript
{
  id: String,
  author_id: String,
  content: String,
  media_urls: [String],
  likes_count: Number,
  comments_count: Number,
  created_at: Date,
  updated_at: Date
}
```

### Event
```javascript
{
  id: String,
  title: String,
  description: String,
  date: Date,
  location: String,
  organizer_id: String,
  created_at: Date,
  updated_at: Date
}
```

### Connection
```javascript
{
  id: String,
  requester_id: String,
  recipient_id: String,
  status: String, // 'pending' | 'accepted' | 'rejected'
  created_at: Date,
  updated_at: Date
}
```

### Message
```javascript
{
  id: String,
  sender_id: String,
  recipient_id: String,
  content: String,
  read: Boolean,
  created_at: Date
}
```

## Example API Calls

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "entrepreneur@example.com",
    "password": "securepassword",
    "full_name": "John Doe",
    "role": "entrepreneur"
  }'
```

### Create Idea
```bash
curl -X POST http://localhost:5000/api/ideas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "AI-Powered Healthcare Platform",
    "industry": "Healthcare",
    "funding_goal": 500000,
    "description": "Revolutionary AI platform for diagnostics",
    "entrepreneur_id": "USER_ID",
    "stage": "MVP",
    "market_size": "$50B",
    "traction": "1000 beta users",
    "phases": [
      { "name": "Phase 1: MVP", "amount": 100000, "description": "Build MVP" },
      { "name": "Phase 2: Launch", "amount": 200000, "description": "Market launch" }
    ]
  }'
```

### Get Entrepreneur's Ideas
```bash
curl http://localhost:5000/api/ideas?entrepreneur_id=USER_ID&limit=50
```

### Create Investment
```bash
curl -X POST http://localhost:5000/api/investments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "idea_id": "IDEA_ID",
    "investor_id": "INVESTOR_ID",
    "amount": 50000
  }'
```

### Get Notifications
```bash
curl http://localhost:5000/api/notifications/user/USER_ID?limit=50 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get Admin Stats
```bash
curl http://localhost:5000/api/admin/stats \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

## Features

### Automatic Notifications
When certain actions occur, notifications are automatically created:
- **Investment Created**: Entrepreneur receives notification when investor invests
- **Connection Request**: User receives notification when someone sends connection request
- **Message Received**: User receives notification for new messages

### Automatic Updates
- **Investment → Idea Funding**: When investment is created, idea's `funding_received` is automatically updated
- **Post Likes**: Post's `likes_count` is automatically updated when like is toggled
- **Post Comments**: Post's `comments_count` is automatically updated when comment is added/deleted

## Development

### Running Tests
```bash
npm test
```

### Database Seeding
```bash
npm run seed
```

### Linting
```bash
npm run lint
```

## Production Deployment

1. Set environment variables:
```bash
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=strong-random-secret
PORT=5000
NODE_ENV=production
```

2. Build and start:
```bash
npm start
```

## Security Considerations

- All passwords are hashed using bcrypt
- JWT tokens expire after 7 days
- Admin endpoints require admin role verification
- Input validation on all endpoints
- CORS enabled for specified origins
- Rate limiting recommended for production

## Support

For issues or questions, please check:
- `IMPLEMENTATION_SUMMARY.md` - Feature documentation
- `QUICK_START.md` - Setup guide
- `TESTING_GUIDE.md` - Test scenarios
- `IDEA_VISIBILITY_FIX.md` - Troubleshooting guide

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
  - Query: `?limit=50`
  - Response: `{ ideas }`

- **GET** `/api/ideas/:id` - Get idea by ID
  - Response: `{ idea }`

- **POST** `/api/ideas` - Create idea
  - Body: `{ title, industry, funding_goal, description, entrepreneur_id }`
  - Response: `{ idea }`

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

### Health Check
- **GET** `/api/health` - Server health check
  - Response: `{ status: 'ok', message: 'Server is running' }`

## Authentication

Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

Tokens are obtained from `/api/auth/signup` or `/api/auth/signin` endpoints.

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
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

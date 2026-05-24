# Projexi - Global Entrepreneurship & Investment Platform

**Projexi** is a comprehensive platform connecting entrepreneurs, investors, and dealers in a unified ecosystem. The platform facilitates idea funding, business partnerships, product distribution, and community engagement with AI-powered matchmaking capabilities.

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Setup Instructions](#setup-instructions)
6. [ML Models & AI Features](#ml-models--ai-features)
7. [API Documentation](#api-documentation)
8. [User Roles](#user-roles)
9. [Project Structure](#project-structure)
10. [Environment Variables](#environment-variables)
11. [Deployment](#deployment)

---

## 🎯 Overview

Projexi is a full-stack web application that bridges the gap between entrepreneurs seeking funding, investors looking for opportunities, and dealers searching for business partnerships. The platform provides:

- **Idea Marketplace**: Entrepreneurs post ideas and receive funding from investors
- **AI-Powered Matching**: Machine learning algorithms match entrepreneurs with suitable investors
- **Real-time Notifications**: Instant updates on investments, connections, and activities
- **Admin Dashboard**: Comprehensive platform monitoring and management
- **Community Features**: Social networking, events, and messaging
- **Product Marketplace**: Dealers showcase products and connect with clients

---

## ✨ Features

### For Entrepreneurs
- 📝 Post ideas with detailed funding requirements
- 💰 Milestone-based funding phases
- 📊 Track funding progress and investor interest
- 🤝 AI-matched investor recommendations
- 🔔 Real-time investment notifications
- 👥 Skill-based co-founder matching

### For Investors
- 🔍 Browse investment opportunities
- 🎯 AI-powered idea recommendations based on preferences
- 💼 Portfolio management and tracking
- 📈 Investment analytics and insights
- 🔔 Notifications on new opportunities

### For Dealers
- 🛍️ Product catalog management
- 🤝 B2B partnership opportunities
- 👥 Client discovery and networking
- 📦 Inventory tracking

### Platform Features
- 🔐 JWT-based authentication
- 🌙 Premium dark theme UI
- 📱 Responsive design
- 💬 Real-time messaging
- 📅 Event management
- 👥 Community posts and engagement
- 🔔 Comprehensive notification system
- 👨‍💼 Admin dashboard with analytics

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 (Custom premium dark theme)
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Icons**: Lucide React
- **HTTP Client**: Fetch API

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **CORS**: Enabled for cross-origin requests

### AI/ML (Planned/In Development)
- **Recommendation Engine**: Content-based filtering
- **Skill Matching**: TF-IDF + Cosine Similarity
- **Investor Matching**: Collaborative filtering
- **Natural Language Processing**: Idea categorization

---

## 🏗️ Architecture

```
┌─────────────────┐
│   React Client  │
│   (Frontend)    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│  Express API    │
│   (Backend)     │
└────────┬────────┘
         │
┌────────▼────────┐
│    MongoDB      │
│   (Database)    │
└─────────────────┘
```

### Data Flow
1. User interacts with React frontend
2. Frontend makes API calls to Express backend
3. Backend processes requests and queries MongoDB
4. Backend returns JSON responses
5. Frontend updates UI with data

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm 9+
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd Projexi
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# Required variables:
# - MONGODB_URI=mongodb://localhost:27017/projexi
# - JWT_SECRET=your-secret-key-here
# - PORT=5000

# Start backend server
npm start
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file
# VITE_API_URL=http://localhost:5000/api

# Start frontend development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### 4. Access Application

Open browser and navigate to `http://localhost:5173`

**Default Admin Account** (Create manually in MongoDB):
```javascript
db.profiles.insertOne({
  email: "admin@projexi.com",
  password: "<hashed_password>",
  full_name: "Admin User",
  role: "admin",
  created_at: new Date()
})
```

---

## 🤖 ML Models & AI Features

### 1. Investor-Idea Matching Algorithm

**Algorithm**: Content-Based Filtering with Collaborative Elements

**Features Used**:
- Industry category
- Funding range
- Development stage
- Market size
- Geographic location
- Historical investment patterns

**Implementation**:
```javascript
// Matching Score Calculation
matchScore = (
  industryMatch * 0.30 +
  fundingRangeMatch * 0.25 +
  stageMatch * 0.20 +
  locationMatch * 0.15 +
  historicalMatch * 0.10
)
```

**Technology**:
- TF-IDF vectorization for text features
- Cosine similarity for matching
- Weighted scoring system

### 2. Skill-Based Co-Founder Matching

**Algorithm**: Complementary Skill Matching

**Process**:
1. Extract entrepreneur's existing skills
2. Identify skill gaps from idea requirements
3. Match with users having complementary skills
4. Rank by skill coverage and experience

**Features**:
- Skill taxonomy (technical, business, domain)
- Experience level weighting
- Availability status
- Geographic proximity

**Implementation**:
```javascript
// Skill Gap Analysis
requiredSkills = extractFromIdea(idea)
existingSkills = entrepreneur.skills
skillGaps = requiredSkills - existingSkills

// Find Matches
matches = findUsersWithSkills(skillGaps)
rankedMatches = rankByRelevance(matches)
```

### 3. Idea Recommendation Engine

**Algorithm**: Hybrid Recommendation System

**Components**:
- **Content-Based**: Analyze idea features
- **Collaborative**: User behavior patterns
- **Popularity**: Trending ideas

**Scoring Formula**:
```javascript
recommendationScore = (
  contentScore * 0.40 +
  collaborativeScore * 0.35 +
  popularityScore * 0.15 +
  recencyScore * 0.10
)
```

### 4. Natural Language Processing (Planned)

**Use Cases**:
- Automatic idea categorization
- Sentiment analysis on community posts
- Keyword extraction from descriptions
- Duplicate idea detection

**Technology Stack** (Planned):
- spaCy or NLTK for NLP
- BERT for semantic understanding
- Word2Vec for word embeddings

### 5. Predictive Analytics (Future)

**Planned Features**:
- Funding success prediction
- Optimal funding goal estimation
- Investor interest forecasting
- Market trend analysis

**Approach**:
- Historical data analysis
- Regression models
- Time series forecasting
- Feature engineering

---

## 📡 API Documentation

**Base URL**: `http://localhost:5000/api`

### Authentication Endpoints

#### Sign Up
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "full_name": "John Doe",
  "role": "entrepreneur"
}

Response: { profile, token }
```

**Roles**: `entrepreneur`, `investor`, `dealer`, `admin`

#### Sign In
```http
POST /auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}

Response: { profile, token }
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}

Response: { user }
```

#### Update Profile
```http
PUT /auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "full_name": "Jane Doe",
  "avatar_url": "https://...",
  "bio": "Passionate entrepreneur",
  "location": "San Francisco, CA"
}

Response: { profile }
```

---

### Ideas Endpoints

#### Get All Ideas
```http
GET /ideas?limit=50&entrepreneur_id={id}

Query Parameters:
- limit: Number of ideas (default: 50)
- entrepreneur_id: Filter by entrepreneur (optional)

Response: { ideas: [...] }
```

#### Get Idea by ID
```http
GET /ideas/:id

Response: { 
  idea: {
    id, title, industry, funding_goal, funding_received,
    description, status, entrepreneur_id, stage, market_size,
    traction, blind_pitch, phases, views, created_at
  }
}
```

#### Create Idea
```http
POST /ideas
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "AI Healthcare Platform",
  "industry": "Healthcare",
  "funding_goal": 500000,
  "description": "Revolutionary AI platform...",
  "entrepreneur_id": "user_id",
  "stage": "MVP",
  "market_size": "$50B",
  "traction": "1000 beta users",
  "blind_pitch": false,
  "phases": [
    {
      "name": "Phase 1: MVP",
      "amount": 100000,
      "description": "Build MVP"
    }
  ]
}

Response: { idea }
```

#### Update Idea
```http
PUT /ideas/:id
Authorization: Bearer {token}
Content-Type: application/json

{ ...fields to update }

Response: { idea }
```

#### Delete Idea
```http
DELETE /ideas/:id
Authorization: Bearer {token}

Response: { message: "Idea deleted" }
```

---

### Investments Endpoints

#### Create Investment
```http
POST /investments
Authorization: Bearer {token}
Content-Type: application/json

{
  "idea_id": "idea_id",
  "investor_id": "investor_id",
  "amount": 50000
}

Response: { investment }

Side Effects:
- Updates idea.funding_received
- Creates notification for entrepreneur
```

#### Get Investments by Idea
```http
GET /investments/idea/:ideaId

Response: { investments: [...] }
```

#### Get Investments by Investor
```http
GET /investments/investor/:investorId

Response: { investments: [...] }
```

#### Get Investment by ID
```http
GET /investments/:id

Response: { investment }
```

---

### Notifications Endpoints

#### Get User Notifications
```http
GET /notifications/user/:userId?limit=50

Response: { 
  notifications: [
    {
      id, recipient_id, sender_id, type, title,
      message, link, read, metadata, created_at
    }
  ]
}

Notification Types:
- investment: Investment received
- connection: Connection request
- message: New message
- event: Event update
- idea_view: Idea viewed
- product_inquiry: Product inquiry
- system: System notification
```

#### Get Unread Count
```http
GET /notifications/user/:userId/unread-count

Response: { count: 5 }
```

#### Mark as Read
```http
PUT /notifications/:id/read

Response: { notification }
```

#### Mark All as Read
```http
PUT /notifications/user/:userId/read-all

Response: { success: true }
```

#### Delete Notification
```http
DELETE /notifications/:id

Response: { success: true }
```

---

### Admin Endpoints

**Note**: All admin endpoints require `role: 'admin'`

#### Get Platform Statistics
```http
GET /admin/stats
Authorization: Bearer {admin_token}

Response: {
  stats: {
    totalUsers, entrepreneurs, investors, dealers,
    totalIdeas, totalProducts, totalInvestments,
    totalInvestmentAmount, totalMessages, totalEvents,
    communityPosts, activeIdeas, fundedIdeas
  }
}
```

#### Get Recent Users
```http
GET /admin/users/recent?limit=10
Authorization: Bearer {admin_token}

Response: { users: [...] }
```

#### Get All Users
```http
GET /admin/users?limit=100
Authorization: Bearer {admin_token}

Response: { users: [...] }
```

#### Get Recent Ideas
```http
GET /admin/ideas/recent?limit=10
Authorization: Bearer {admin_token}

Response: { ideas: [...] }
```

#### Get Recent Investments
```http
GET /admin/investments/recent?limit=10
Authorization: Bearer {admin_token}

Response: { investments: [...] }
```

#### Delete Idea (Admin)
```http
DELETE /admin/ideas/:id
Authorization: Bearer {admin_token}

Response: { success: true }
```

#### Delete Product (Admin)
```http
DELETE /admin/products/:id
Authorization: Bearer {admin_token}

Response: { success: true }
```

#### Delete Post (Admin)
```http
DELETE /admin/posts/:id
Authorization: Bearer {admin_token}

Response: { success: true }
```

---

### Products Endpoints

#### Get All Products
```http
GET /products?limit=50

Response: { products: [...] }
```

#### Get Products by Dealer
```http
GET /products/dealer/:dealerId

Response: { products: [...] }
```

#### Create Product
```http
POST /products
Authorization: Bearer {token}
Content-Type: application/json

{
  "dealer_id": "dealer_id",
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "moq": 100,
  "image_urls": ["https://..."]
}

Response: { product }
```

#### Update Product
```http
PUT /products/:id
Authorization: Bearer {token}

Response: { product }
```

#### Delete Product
```http
DELETE /products/:id
Authorization: Bearer {token}

Response: { message: "Product deleted" }
```

---

### Community Endpoints

#### Get Posts
```http
GET /community/posts?limit=50

Response: { posts: [...] }
```

#### Create Post
```http
POST /community/posts
Authorization: Bearer {token}
Content-Type: application/json

{
  "author_id": "user_id",
  "content": "Post content...",
  "media_urls": ["https://..."]
}

Response: { post }
```

#### Toggle Like
```http
POST /community/posts/:id/like
Content-Type: application/json

{
  "user_id": "user_id"
}

Response: { liked: true/false }
```

#### Get Comments
```http
GET /community/posts/:id/comments

Response: { comments: [...] }
```

#### Create Comment
```http
POST /community/posts/:id/comments
Content-Type: application/json

{
  "author_id": "user_id",
  "content": "Comment text"
}

Response: { comment }
```

---

### Events Endpoints

#### Get Events
```http
GET /events?limit=50

Response: { events: [...] }
```

#### Create Event
```http
POST /events
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Startup Meetup",
  "description": "Networking event...",
  "date": "2024-12-31T18:00:00Z",
  "location": "San Francisco, CA",
  "organizer_id": "user_id"
}

Response: { event }
```

#### Register for Event
```http
POST /events/:id/register
Content-Type: application/json

{
  "user_id": "user_id"
}

Response: { registration }
```

#### Unregister from Event
```http
DELETE /events/:id/register
Content-Type: application/json

{
  "user_id": "user_id"
}

Response: { message: "Unregistered" }
```

---

### Messages Endpoints

#### Get Conversations
```http
GET /messages/conversations/:userId

Response: { conversations: [...] }
```

#### Get Messages Between Users
```http
GET /messages/:userId1/:userId2

Response: { messages: [...] }
```

#### Send Message
```http
POST /messages
Content-Type: application/json

{
  "sender_id": "user_id",
  "recipient_id": "user_id",
  "content": "Message text"
}

Response: { message }
```

#### Mark as Read
```http
PUT /messages/mark-read
Content-Type: application/json

{
  "senderId": "user_id",
  "recipientId": "user_id"
}

Response: { message: "Marked as read" }
```

---

### Connections Endpoints

#### Get User Connections
```http
GET /connections/:userId

Response: { connections: [...] }
```

#### Create Connection Request
```http
POST /connections
Content-Type: application/json

{
  "requester_id": "user_id",
  "recipient_id": "user_id"
}

Response: { connection }
```

#### Update Connection Status
```http
PUT /connections/:id/status
Content-Type: application/json

{
  "status": "accepted"
}

Status values: pending, accepted, rejected

Response: { connection }
```

#### Delete Connection
```http
DELETE /connections/:id

Response: { message: "Connection deleted" }
```

---

### Health Check

```http
GET /health

Response: { 
  status: "ok", 
  message: "Server is running" 
}
```

---

## 👥 User Roles

### Entrepreneur
- Post and manage ideas
- Receive investments
- Track funding progress
- Find investors (AI-matched)
- Skill-based co-founder matching
- Community engagement

### Investor
- Browse investment opportunities
- Make investments
- Portfolio management
- AI-powered recommendations
- Track ROI and analytics

### Dealer
- Product catalog management
- Find business clients
- Partnership opportunities
- Inventory tracking

### Admin
- Platform monitoring
- User management
- Content moderation
- Analytics dashboard
- System configuration

---

## 📁 Project Structure

```
Projexi/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── dbController.js      # Database operations
│   ├── middleware/
│   │   └── auth.js              # JWT authentication
│   ├── models/
│   │   ├── Profile.js
│   │   ├── Idea.js
│   │   ├── Investment.js
│   │   ├── Notification.js
│   │   ├── Product.js
│   │   ├── CommunityPost.js
│   │   ├── Event.js
│   │   ├── Message.js
│   │   └── Connection.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── ideas.js
│   │   ├── investments.js
│   │   ├── notifications.js
│   │   ├── admin.js
│   │   ├── products.js
│   │   ├── community.js
│   │   ├── events.js
│   │   ├── messages.js
│   │   └── connections.js
│   ├── index.js                 # Express server
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.jsx       # Main layout
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx  # Auth state
│   │   ├── lib/
│   │   │   └── api.js           # API client
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── SignIn.jsx
│   │   │   ├── SignUp.jsx
│   │   │   ├── PostIdea.jsx
│   │   │   ├── MyIdeas.jsx
│   │   │   ├── Opportunities.jsx
│   │   │   ├── Notifications.jsx
│   │   │   ├── Admin.jsx
│   │   │   └── dashboards/
│   │   │       ├── EntrepreneurDashboard.jsx
│   │   │       ├── InvestorDashboard.jsx
│   │   │       └── DealerDashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css            # Tailwind + custom styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
└── README.md
```

---

## 🔐 Environment Variables

### Backend (.env)
```bash
# Database
MONGODB_URI=mongodb://localhost:27017/projexi

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Server
PORT=5000
NODE_ENV=development

# Optional
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```bash
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Optional
VITE_APP_NAME=Projexi
VITE_APP_VERSION=1.0.0
```

---

## 🚢 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. **Set Environment Variables**:
   - `MONGODB_URI`: Production MongoDB URI
   - `JWT_SECRET`: Strong random secret
   - `PORT`: Server port (usually auto-assigned)
   - `NODE_ENV`: production

2. **Build Command**: `npm install`

3. **Start Command**: `npm start`

### Frontend Deployment (Vercel/Netlify)

1. **Build Command**: `npm run build`

2. **Output Directory**: `dist`

3. **Environment Variables**:
   - `VITE_API_URL`: Production API URL

4. **Redirects** (for SPA routing):
   ```
   /* /index.html 200
   ```

### Database (MongoDB Atlas)

1. Create MongoDB Atlas cluster
2. Whitelist deployment server IPs
3. Create database user
4. Get connection string
5. Update `MONGODB_URI` in backend

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### API Testing (Postman/cURL)
```bash
# Sign Up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","full_name":"Test User","role":"entrepreneur"}'

# Get Ideas
curl http://localhost:5000/api/ideas?limit=10
```

---

## 📊 Database Schema

### Collections

- **profiles**: User accounts and profiles
- **ideas**: Entrepreneur ideas/projects
- **investments**: Investment transactions
- **notifications**: User notifications
- **products**: Dealer products
- **communityposts**: Social posts
- **events**: Platform events
- **messages**: User messages
- **connections**: User connections
- **eventregistrations**: Event attendees

---

## 🔒 Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with 7-day expiration
- CORS configured for specific origins
- Input validation on all endpoints
- Role-based access control
- SQL injection prevention (MongoDB)
- XSS protection

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

Proprietary - All rights reserved

---

## 📧 Support

For issues or questions:
- Email: support@projexi.com
- GitHub Issues: [Create Issue](https://github.com/your-repo/issues)

---

## 🎉 Acknowledgments

- React Team
- Express.js Team
- MongoDB Team
- Tailwind CSS Team
- Open Source Community

---

**Built  by the Projexi Team**

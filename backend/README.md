# SnookVision Backend

Express.js API server for the SnookVision snooker analytics platform.

## 🚀 Features

- **RESTful API**: Complete CRUD operations for matches, players, and users
- **Authentication**: JWT-based authentication and authorization
- **Security**: Helmet, CORS, rate limiting, and input validation
- **Database Ready**: MongoDB/PostgreSQL integration ready
- **File Upload**: Support for video and image uploads
- **Real-time**: WebSocket support for live updates
- **Documentation**: Swagger/OpenAPI documentation

## 🛠️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose) / PostgreSQL (Sequelize)
- **Authentication**: JWT with bcrypt
- **Validation**: Express-validator
- **File Upload**: Multer
- **Real-time**: Socket.io
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest + Supertest

## 📁 Project Structure

```
src/
├── routes/          # API route definitions
├── controllers/     # Request/response handlers
├── services/        # Business logic layer
├── models/          # Database models
├── middleware/      # Custom middleware
├── utils/           # Utility functions
├── config/          # Configuration files
├── database/        # Database setup and migrations
└── server.js        # Main application file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB or PostgreSQL
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=3001
   NODE_ENV=development
   JWT_SECRET=your-secret-key
   MONGODB_URI=mongodb://localhost:27017/snookvision
   # or
   DATABASE_URL=postgresql://user:password@localhost:5432/snookvision
   AI_SERVICE_URL=http://localhost:5000
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **API will be available at**
   - Base URL: `http://localhost:3001`
   - Health Check: `http://localhost:3001/health`
   - API Docs: `http://localhost:3001/api-docs` (development only)

## 📜 Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/logout` - User logout

### Matches
- `GET /api/matches` - Get all matches
- `GET /api/matches/:id` - Get match by ID
- `POST /api/matches` - Create new match
- `PUT /api/matches/:id` - Update match
- `DELETE /api/matches/:id` - Delete match

### Players
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `GET /api/players/:id/stats` - Get player statistics

### Analytics
- `GET /api/analytics/matches/:id` - Get match analytics
- `GET /api/analytics/players/:id` - Get player analytics
- `GET /api/analytics/global` - Get global statistics

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Request rate limiting
- **Input Validation**: Request data validation
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt password encryption

## 🗄️ Database Setup

### MongoDB (Default)
```bash
# Install MongoDB locally or use MongoDB Atlas
# Update MONGODB_URI in .env
```

### PostgreSQL
```bash
# Install PostgreSQL locally or use cloud service
# Update DATABASE_URL in .env
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📊 API Documentation

When running in development mode, API documentation is available at:
`http://localhost:3001/api-docs`

The documentation includes:
- All available endpoints
- Request/response schemas
- Authentication requirements
- Example requests and responses

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `NODE_ENV` | Environment | `development` |
| `JWT_SECRET` | JWT secret key | `your-secret-key` |
| `MONGODB_URI` | MongoDB connection string | - |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `AI_SERVICE_URL` | AI service URL | `http://localhost:5000` |
| `FRONTEND_URL` | Frontend URL | `http://localhost:3000` |

## 🚀 Deployment

### Docker
```bash
# Build image
docker build -t snookvision-backend .

# Run container
docker run -p 3001:3001 snookvision-backend
```

### Heroku
```bash
# Deploy to Heroku
heroku create snookvision-backend
git push heroku main
```

### AWS/Google Cloud
- Use the provided Dockerfile
- Deploy to ECS, GKE, or similar container services

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details 
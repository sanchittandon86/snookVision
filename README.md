# SnookVision - Snooker Analytics Platform

A full-stack snooker analytics application that provides real-time shot recognition, player statistics, and match analysis using AI/ML capabilities.

## 🏗️ Architecture Overview

```
SnookVision/
├── frontend/          # Next.js React app with TypeScript & Tailwind CSS
├── backend/           # Node.js Express API with MongoDB/PostgreSQL
├── ai-service/        # Python Flask microservice for AI/ML inference
└── docs/             # Documentation and API specs
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.9+
- MongoDB or PostgreSQL
- Docker (optional)

### 1. Clone and Setup
```bash
git clone <repository-url>
cd SnookVision
```

### 2. Start Backend API
```bash
cd backend
npm install
npm run dev
# API will be available at http://localhost:3001
```

### 3. Start AI Service
```bash
cd ai-service
pip install -r requirements.txt
python app.py
# AI Service will be available at http://localhost:5000
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend will be available at http://localhost:3000
```

## 🔧 Environment Setup

### Backend (.env)
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/snookvision
# or
DATABASE_URL=postgresql://user:password@localhost:5432/snookvision
JWT_SECRET=your-secret-key
AI_SERVICE_URL=http://localhost:5000
```

### AI Service (.env)
```env
FLASK_ENV=development
MODEL_PATH=./models/shot_recognition_model.pkl
API_KEY=your-ai-service-key
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:5000
```

## 📁 Project Structure

### Frontend (Next.js)
- **Pages**: App router with TypeScript
- **Components**: Reusable UI components
- **Services**: API integration layer
- **Hooks**: Custom React hooks
- **Styles**: Tailwind CSS configuration

### Backend (Express.js)
- **Routes**: API endpoint definitions
- **Controllers**: Request/response handling
- **Services**: Business logic layer
- **Models**: Database schemas
- **Middleware**: Authentication, validation, etc.

### AI Service (Flask)
- **Models**: ML model definitions
- **Services**: Inference and processing logic
- **Utils**: Helper functions
- **API**: REST endpoints for AI operations

## 🔌 API Integration

### Backend → AI Service
- Shot recognition requests
- Player analysis data
- Match statistics processing

### Frontend → Backend
- User authentication
- Match data CRUD operations
- Real-time statistics

### Frontend → AI Service (Direct)
- Real-time shot analysis
- Live match insights

## 🐳 Docker Support

Each service includes Dockerfile for containerized deployment:

```bash
# Build all services
docker-compose up --build

# Run individual services
docker build -t snookvision-frontend ./frontend
docker build -t snookvision-backend ./backend
docker build -t snookvision-ai ./ai-service
```

## 🧪 Development

### Running Tests
```bash
# Frontend
cd frontend && npm run test

# Backend
cd backend && npm run test

# AI Service
cd ai-service && python -m pytest
```

### Code Quality
```bash
# Frontend
npm run lint
npm run type-check

# Backend
npm run lint
npm run format

# AI Service
black .
flake8 .
```

## 📊 Features

- **Real-time Shot Recognition**: AI-powered shot analysis
- **Player Statistics**: Comprehensive player performance metrics
- **Match Analytics**: Detailed match breakdowns and insights
- **User Authentication**: Secure user management
- **Responsive Design**: Mobile-first UI/UX
- **Real-time Updates**: WebSocket integration for live data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details 
# SnookVision Frontend

A modern React.js application built with Next.js 14, TypeScript, and Tailwind CSS for the SnookVision snooker analytics platform.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Real-time Analytics**: Live match updates and shot analysis
- **AI Integration**: Direct connection to AI service for shot recognition
- **Authentication**: Secure user authentication and authorization
- **Performance**: Optimized for speed with Next.js App Router
- **Type Safety**: Full TypeScript support throughout the application

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: React Query
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # Reusable UI components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
├── services/          # API service layer
├── types/             # TypeScript type definitions
└── utils/             # Helper functions
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:5000
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## 🎨 Styling

The application uses Tailwind CSS with a custom design system:

- **Colors**: Custom snooker-themed color palette
- **Typography**: Inter font family
- **Components**: Reusable component library
- **Animations**: Smooth transitions and micro-interactions

### Custom Colors

```css
/* Snooker ball colors */
.snooker-red { color: #dc2626; }
.snooker-pink { color: #ec4899; }
.snooker-black { color: #000000; }
.snooker-blue { color: #1d4ed8; }
.snooker-brown { color: #92400e; }
.snooker-green { color: #16a34a; }
.snooker-yellow { color: #eab308; }
.snooker-white { color: #ffffff; }
```

## 🔌 API Integration

The frontend communicates with two backend services:

### Backend API (Express.js)
- **Base URL**: `http://localhost:3001`
- **Endpoints**: Authentication, matches, players, analytics
- **Authentication**: JWT tokens

### AI Service (Flask)
- **Base URL**: `http://localhost:5000`
- **Endpoints**: Shot recognition, match analysis
- **Real-time**: WebSocket connections for live updates

## 🧪 Testing

The application includes comprehensive testing setup:

- **Unit Tests**: Jest + React Testing Library
- **Component Tests**: Isolated component testing
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end testing (planned)

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🔒 Security

- **Authentication**: JWT-based authentication
- **Authorization**: Role-based access control
- **Input Validation**: Client-side and server-side validation
- **HTTPS**: Secure communication in production
- **CORS**: Proper CORS configuration

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- **Netlify**: Static site generation
- **AWS**: Amplify or EC2
- **Google Cloud**: App Engine
- **Azure**: Static Web Apps

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details 
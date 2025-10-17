# Health Desk Agent - Frontend

A modern, responsive healthcare triage and referral automation frontend designed to integrate seamlessly with a FastAPI backend. Provides intuitive UI/UX for patients, clinicians, and administrators to manage symptom triage, referrals, and nearby service lookups.

## 🚀 Features

- **AI-Powered Triage**: Instant symptom analysis with risk assessment
- **Interactive Maps**: Find nearby clinics, pharmacies, and diagnostic centers
- **Secure Authentication**: JWT-based auth with role management
- **Responsive Design**: Mobile-first, accessible healthcare interface
- **Real-time Status**: System health monitoring
- **Modern Stack**: React + TypeScript + Vite + Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + ShadCN/UI
- **State Management**: Zustand
- **API Client**: Axios + React Query
- **Routing**: React Router DOM v6
- **Maps**: Leaflet.js + React-Leaflet
- **Animations**: Framer Motion
- **Charts**: Recharts (optional)

## 📦 Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd health-desk-frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your backend API URL
# VITE_API_URL=http://localhost:8000
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The app will be available at `http://localhost:8080`

### Production Build
```bash
npm run build
npm run preview
```

### Docker Deployment
```bash
# Build Docker image
docker build -t health-desk-frontend .

# Run container
docker run -p 80:80 health-desk-frontend
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
```

### Backend Integration

The frontend expects the following API endpoints:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | System health status |
| `/triage` | POST | Symptom analysis |
| `/services` | GET | Nearby healthcare services |
| `/ai/analyze` | POST | AI text processing |
| `/auth/login` | POST | User authentication |
| `/auth/register` | POST | User registration |

## 📁 Project Structure

```
src/
├── api/              # API client and endpoint definitions
├── components/       # Reusable UI components
│   ├── ui/          # ShadCN/UI components
│   └── layout/      # Layout components
├── pages/           # Page components
│   ├── Landing.tsx
│   ├── Triage.tsx
│   ├── Services.tsx
│   └── Auth.tsx
├── store/           # Zustand state management
├── hooks/           # Custom React hooks
└── lib/             # Utility functions
```

## 🎨 Design System

The app uses a medical-grade design system with:

- **Primary Color**: Medical Teal (#1CA7EC)
- **Accent Color**: Clinical Blue (#006494)
- **Background**: Clean Light Gray (#F9FAFB)
- **Typography**: Clear, readable sans-serif
- **Shadows**: Soft, professional depth
- **Animations**: Smooth, purposeful transitions

## 🔐 Authentication

JWT-based authentication with token storage in localStorage:

```typescript
// Login
const response = await authAPI.login(email, password);
const { token, user } = response.data;

// Token is automatically added to all API requests
```

## 🗺️ Maps Integration

Uses Leaflet.js for interactive service location maps:

- Real-time geolocation
- Adjustable search radius (1km, 5km, 10km, 20km)
- Interactive markers with service details
- Fallback to demo data if API unavailable

## 🧪 Development Guidelines

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/layout/Navigation.tsx`

### Styling

- Use Tailwind utility classes
- Follow the design system tokens
- Ensure responsive design (mobile-first)
- Test light mode (dark mode ready)

### API Integration

```typescript
// Define endpoint in src/api/endpoints.ts
export const newAPI = {
  getData: () => apiClient.get('/endpoint'),
};

// Use in component
import { newAPI } from '@/api/endpoints';
const response = await newAPI.getData();
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast (WCAG AA compliant)
- Screen reader friendly

## 🚀 Deployment

### Vercel
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### Docker
```bash
docker build -t health-desk-frontend .
docker run -p 80:80 health-desk-frontend
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
- GitHub Issues: [Create an issue]
- Email: support@healthdesk.com

## 🔗 Related Projects

- **Backend API**: FastAPI-based health triage system
- **Mobile App**: React Native version (coming soon)

---

Built with ❤️ for better healthcare access

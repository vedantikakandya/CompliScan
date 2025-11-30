# AI Compliance Engine UI

A modern enterprise compliance management platform built with Next.js 16, React 19, and TypeScript. This application helps organizations manage, monitor, and enforce compliance rules with AI-powered insights.

## Features

- **User Authentication**: Secure login/signup with JWT tokens
- **Dashboard**: Real-time compliance status and metrics
- **Document Upload**: Upload and process compliance documents
- **Compliance Categories**: Organize and manage compliance rules by category
- **Violations Panel**: Track and monitor compliance violations
- **Action Plans**: Create and track remediation actions
- **Risk Forecasting**: AI-powered risk prediction
- **Rule Monitor**: Real-time rule monitoring and alerts
- **FIS IT Panel**: Financial Information Systems compliance tracking

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Components**: shadcn/ui with Radix UI
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB
- **Authentication**: JWT + bcrypt
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ (v20+ recommended)
- MongoDB running locally or connection string
- npm or pnpm

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd compliscan-frontend
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

3. Set up environment variables
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

4. Update `.env.local` with your configuration:
\`\`\`
MONGODB_URI=mongodb://localhost:27017/compliscan
JWT_SECRET=your-secure-secret-key
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

### Running Locally

\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

\`\`\`bash
npm run build
npm start
# or
pnpm build
pnpm start
\`\`\`

## Project Structure

\`\`\`
├── app/
│   ├── api/              # API routes
│   │   └── auth/        # Authentication endpoints
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── login/
│   └── signup/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── pages/           # Feature pages
│   ├── layout.tsx       # Main layout
│   └── sidebar.tsx      # Navigation
├── lib/
│   ├── auth-context.tsx # Auth provider
│   ├── db.ts            # Database connection
│   ├── config.ts        # Configuration
│   └── session-manager.ts
├── models/              # MongoDB models
│   └── User.ts
├── services/            # Business logic
│   ├── authService.ts
│   ├── ruleEngine.ts
│   └── extractionService.ts
└── public/              # Static assets
\`\`\`

## Authentication

The app uses JWT-based authentication:

1. **Login**: POST `/api/auth/login` with email and password
2. **Signup**: POST `/api/auth/signup` with name, email, and password
3. **Token Storage**: JWT stored in localStorage via session manager
4. **Protected Routes**: All pages except login/signup require authentication

### Test Credentials

After setup and database initialization:
- Email: `test@example.com`
- Password: `password123`

## Database Setup

MongoDB collections are created automatically via Mongoose schemas:

- **Users**: User accounts and authentication
- **Rules**: Compliance rules
- **DocumentScans**: Uploaded and processed documents

## Troubleshooting

### Login Error: "Unexpected token '<'"
This indicates the API routes are not properly set up. Ensure:
- `/app/api/auth/login/route.ts` exists
- `/app/api/auth/signup/route.ts` exists
- MongoDB is running and accessible
- `MONGODB_URI` is correctly configured

### MongoDB Connection Error
- Check MongoDB is running: `mongod`
- Verify `MONGODB_URI` in `.env.local`
- Ensure network connectivity if using remote MongoDB

### CORS Issues
- Ensure `NEXT_PUBLIC_API_URL` matches your deployment domain
- Check API routes are responding with correct CORS headers

## Development

### Available Scripts

\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
npm run seed     # Seed database with test data
\`\`\`

### Adding New Pages

1. Create component in `components/pages/`
2. Add to pages object in `app/page.tsx`
3. Add menu item in `components/sidebar.tsx`

### Styling

- Uses Tailwind CSS v4 with semantic design tokens
- Colors defined in `app/globals.css`
- Component styles in `components/ui/`

## Deployment

### Deploy to Vercel

\`\`\`bash
# Push to GitHub first
git push origin main

# Then deploy from Vercel dashboard
# or use Vercel CLI
vercel
\`\`\`

### Environment Variables for Production

Set these in your Vercel project settings:
- `MONGODB_URI`: Production MongoDB connection
- `JWT_SECRET`: Strong random secret
- `NODE_ENV`: production
- `NEXT_PUBLIC_API_URL`: Your production domain

## Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with 7-day expiration
- Protected API routes validate JWT
- Environment variables for secrets
- HTTPS enforced in production

## License

MIT

## Support

For issues and questions, please open an issue on GitHub or contact the development team.

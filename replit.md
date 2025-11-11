# TavlidaSoft Corporate Website

A professional corporate website for TavlidaSoft, a software company providing innovative solutions to businesses.

## Overview

This is a modern, responsive corporate website built with React, Express, and TypeScript. The site features:

- Professional homepage with hero section
- Solutions/services showcase
- Feature highlights with visual examples
- Comprehensive About Us page with company story, mission, and values
- Functional contact form with email notifications
- Admin authentication system with protected dashboard
- Admin panel to view and manage contact submissions
- Fully responsive design for desktop, tablet, and mobile

## Project Structure

- **Frontend** (`client/`): React SPA with Tailwind CSS and shadcn/ui components
- **Backend** (`server/`): Express.js API with TypeScript
- **Shared** (`shared/`): Shared TypeScript types and database schemas
- **Database**: PostgreSQL (optional) with Drizzle ORM

## Key Features

### Contact Form & Email Notifications
The contact form allows visitors to send inquiries to TavlidaSoft. Submissions are:
- Validated using Zod schemas
- Stored in the database (or memory if no database configured)
- Automatically trigger email notifications to the admin (when Resend credentials are configured)

Email notifications include all submission details and are sent via Resend API. The system gracefully handles missing credentials by logging warnings while still saving the contact data.

### Admin Panel
A secure admin panel provides management capabilities:
- **Authentication**: Secure login with bcrypt password hashing and session-based auth
- **Dashboard**: View all contact form submissions with full details
- **Protected Routes**: Admin endpoints require authentication
- **Default Credentials**: Username: `admin`, Password: `admin123`

Access the admin panel at `/admin/login`.

### Dual-Mode Storage
The application supports two storage modes:

1. **In-Memory Storage (Default)**: When `DATABASE_URL` is not set, contact submissions are stored in memory. This is useful for development and testing without database setup.

2. **Database Storage**: When `DATABASE_URL` environment variable is set, contact submissions are persisted to a PostgreSQL database. This is the recommended mode for production.

The app automatically selects the appropriate storage mode at startup.

### Environment Variables
Configure these environment variables for full functionality:

**Required for Production:**
- `SESSION_SECRET` - Secret key for session encryption (auto-generated if not set)

**Optional Features:**
- `DATABASE_URL` - PostgreSQL connection string (enables database storage)
- `RESEND_API_KEY` - Resend API key for email notifications
- `ADMIN_EMAIL` - Email address to receive contact form notifications (e.g., rliao3090@yahoo.com)

**Note**: The app works without optional variables but with reduced functionality (in-memory storage, no emails).

## Development

### Running the Application
```bash
npm run dev
```

The application will start on port 5000 with:
- Frontend (Vite dev server)
- Backend (Express API)

### Database Setup (Optional)
If you want to persist contact form submissions:

1. Set up a PostgreSQL database
2. Set the `DATABASE_URL` environment variable
3. Push the schema to the database:
   ```bash
   npm run db:push
   ```

The app will automatically use database storage when `DATABASE_URL` is detected.

## API Endpoints

### Public Endpoints
- `POST /api/contact` - Submit a contact form
  - Body: `{ name: string, email: string, company?: string, message: string }`
  - Returns: `{ success: true, contact: Contact }` on success
  - Triggers email notification if credentials configured

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
  - Body: `{ username: string, password: string }`
  - Returns: `{ success: true }` and sets session cookie

- `POST /api/admin/logout` - Admin logout
  - Returns: `{ success: true }` and clears session

- `GET /api/admin/session` - Check authentication status
  - Returns: `{ success: true, isAuthenticated: boolean }`

- `GET /api/contacts` - Retrieve all contact submissions (requires authentication)
  - Returns: `{ success: true, contacts: Contact[] }`

## Technologies

- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui, Wouter (routing)
- **Backend**: Express.js, TypeScript, Passport.js (authentication)
- **Database**: PostgreSQL with Drizzle ORM
- **Email**: Resend API
- **Authentication**: bcrypt password hashing, express-session
- **Validation**: Zod
- **Build Tools**: Vite

## Design

The design follows modern SaaS best practices with:
- Clean typography using Inter font
- Professional color scheme with blue primary accent
- Subtle animations and transitions
- Consistent spacing and component styling
- Dark mode support (future enhancement)

## Recent Changes

- **2025-01-11**: Homepage refinements and navigation improvements
  - Removed "Our Mission" section from homepage to avoid duplication with About page
  - Enhanced game link visibility with glassmorphism styling and primary-colored icon
  - Implemented three distinct navigation paths to About page with deep linking support
  - Arrow icon navigates to `/about` (top), tavli link to `/about#our-story` (scrolls to section)
  - Direct URL deep linking works reliably with retry logic

- **2025-01-11**: Fixed production deployment session persistence
  - Migrated from in-memory to PostgreSQL session storage for Autoscale
  - Added `trust proxy` configuration for Replit's load balancer
  - Enhanced session cookie settings for production HTTPS
  - Fixed routing issues preventing admin dashboard access
  - Login now persists correctly across instances and navigation

- **2025-01-11**: Implemented email notifications and admin panel
  - Added Resend email integration for contact form notifications
  - Built admin authentication system with bcrypt and sessions
  - Created admin login page and protected dashboard
  - Dashboard displays all contact submissions with formatted dates
  - Email notifications gracefully handle missing credentials
  - Complete end-to-end testing confirms all features working correctly

- **2025-01-07**: Implemented dual-mode storage system
  - Added support for both in-memory and database-backed storage
  - App now works without DATABASE_URL (in-memory mode)
  - Database mode automatically activates when DATABASE_URL is set
  - Contact form submissions tested and working in both modes

## Security Notes

- Admin credentials are hashed using bcrypt (cost factor 10)
- Sessions use secure cookies with httpOnly flag
- Protected routes require authentication via middleware
- Change default admin password in production environments
- Store SESSION_SECRET securely in production

## Session Management

**Development**: Uses in-memory session storage (sessions reset on server restart)

**Production**: Uses PostgreSQL session storage for persistent sessions across instances
- Required for Replit Autoscale deployments which are stateless
- Sessions persist in database table called "session" (auto-created)
- Ensures login works correctly across multiple instances and server restarts
- Uses traditional `pg` Pool (compatible with Neon PostgreSQL)

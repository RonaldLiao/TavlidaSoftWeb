# TavlidaSoft Corporate Website

A professional corporate website for TavlidaSoft, a software company providing innovative solutions to businesses.

## Overview

This is a modern, responsive corporate website built with React, Express, and TypeScript. The site features:

- Professional homepage with hero section
- Solutions/services showcase
- Feature highlights with visual examples
- About section with company information
- Functional contact form with database persistence
- Fully responsive design for desktop, tablet, and mobile

## Project Structure

- **Frontend** (`client/`): React SPA with Tailwind CSS and shadcn/ui components
- **Backend** (`server/`): Express.js API with TypeScript
- **Shared** (`shared/`): Shared TypeScript types and database schemas
- **Database**: PostgreSQL (optional) with Drizzle ORM

## Key Features

### Contact Form
The contact form allows visitors to send inquiries to TavlidaSoft. Submissions are validated and stored for follow-up.

### Dual-Mode Storage
The application supports two storage modes:

1. **In-Memory Storage (Default)**: When `DATABASE_URL` is not set, contact submissions are stored in memory. This is useful for development and testing without database setup.

2. **Database Storage**: When `DATABASE_URL` environment variable is set, contact submissions are persisted to a PostgreSQL database. This is the recommended mode for production.

The app automatically selects the appropriate storage mode at startup.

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

- `POST /api/contact` - Submit a contact form
  - Body: `{ name: string, email: string, company?: string, message: string }`
  - Returns: `{ success: true, contact: Contact }` on success

- `GET /api/contacts` - Retrieve all contact submissions (newest first)
  - Returns: `{ success: true, contacts: Contact[] }`

## Technologies

- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui, Wouter (routing)
- **Backend**: Express.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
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

- **2025-01-07**: Implemented dual-mode storage system
  - Added support for both in-memory and database-backed storage
  - App now works without DATABASE_URL (in-memory mode)
  - Database mode automatically activates when DATABASE_URL is set
  - Contact form submissions tested and working in both modes

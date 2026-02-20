# Food Delivery Platform

A full-stack food delivery platform built with Next.js 14, TypeScript, Prisma, and Tailwind CSS.

## Features

- **Multi-role Authentication**: Admin, Restaurant, and Driver roles
- **Real-time Order Tracking**: Using Pusher for live updates
- **Payment Processing**: Stripe integration for secure payments
- **Restaurant Management**: Full CRUD operations for restaurants and menu items
- **Order Management**: Complete order lifecycle from placement to delivery
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Database**: Prisma ORM with SQLite (development)
- **Authentication**: NextAuth.js
- **Real-time**: Pusher
- **Payments**: Stripe
- **Deployment**: Vercel (recommended)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables in `.env.local`

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- `src/app/` - Next.js 14 app router pages
- `src/components/` - Reusable React components
- `src/lib/` - Utility functions and configurations
- `src/hooks/` - Custom React hooks
- `src/types/` - TypeScript type definitions
- `src/services/` - API service functions
- `prisma/` - Database schema and migrations

## Roles

### Admin
- Manage restaurants
- Manage users
- View analytics and reports
- Manage system settings

### Restaurant
- Manage menu items
- Process orders
- View earnings
- Manage restaurant profile

### Driver
- View available deliveries
- Track earnings
- Manage delivery status

## License

MIT License

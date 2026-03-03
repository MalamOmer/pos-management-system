# Quick Start Guide - ShopPOS

Get up and running with ShopPOS in 5 minutes!

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+
- Git

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Copy and edit the environment file:
```bash
cp .env.example .env.local
```

Edit `.env.local` and update:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/pos_management"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

Create the PostgreSQL database:
```bash
createdb pos_management
```

### 3. Initialize Database
Push the schema to your database:
```bash
npm run db:push
```

### 4. Seed Demo Data (Optional)
Populate the database with demo data:
```bash
npm run db:seed
```

This creates:
- Admin account: admin@posmanager.com / admin123
- Cashier account: cashier@posmanager.com / cashier123
- 5 sample products
- 3 sample customers

### 5. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Login

Use one of the demo accounts:

### Admin Account
- Email: `admin@posmanager.com`
- Password: `admin123`
- Access: All features

### Cashier Account
- Email: `cashier@posmanager.com`
- Password: `cashier123`
- Access: POS Terminal and Orders only

Or click the demo buttons on the login page!

## Key Pages to Explore

1. **Dashboard** (`/dashboard`)
   - Sales metrics and trends
   - Top selling products
   - Recent transactions

2. **POS Terminal** (`/dashboard/pos`)
   - The main feature!
   - Real-time sales processing
   - Product search and filtering
   - Shopping cart

3. **Products** (`/dashboard/products`)
   - Product management
   - Stock tracking
   - Pricing

4. **Orders** (`/dashboard/orders`)
   - Order history
   - Order details
   - Status tracking

5. **Reports** (`/dashboard/reports`)
   - Sales analytics
   - Charts and graphs
   - Performance metrics

## Available Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Push schema changes to database
npm run db:push

# Open Prisma Studio (visual database tool)
npm run db:studio

# Seed database with demo data
npm run db:seed
```

## File Structure Overview

```
pos-management-system/
├── app/                 # Next.js app directory
│   ├── (auth)/         # Authentication pages
│   ├── (dashboard)/    # Protected pages
│   └── api/            # API routes
├── components/         # React components
├── lib/               # Utility functions
├── prisma/            # Database schema
└── package.json       # Dependencies
```

## Common Issues & Solutions

### Database Connection Error
```
Error: Can't reach database server
```
**Solution**: Ensure PostgreSQL is running and DATABASE_URL is correct.

```bash
# Test connection
psql $DATABASE_URL
```

### NextAuth Error
```
Error: NEXTAUTH_SECRET is not set
```
**Solution**: Generate a secret and add to .env.local
```bash
openssl rand -base64 32
```

### Module Not Found
```
Cannot find module '@/components/...'
```
**Solution**: Clear node_modules and reinstall
```bash
rm -rf node_modules
npm install
```

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

## Next Steps

1. **Customize** the orange theme in `tailwind.config.ts`
2. **Add products** via the Products page or API
3. **Connect payment** gateway (Stripe, PayPal)
4. **Setup email** for receipts
5. **Deploy** to Vercel or self-hosted

## Deployment

### Vercel (Recommended)
```bash
# Push to GitHub first
git push origin main

# Connect to Vercel dashboard
# Add environment variables
# Deploy!
```

### Self-Hosted
```bash
npm run build
npm start
```

## Support

- Read the [full documentation](./README.md)
- Check [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for detailed info
- Review database schema: `npx prisma studio`

## First Time Tips

1. **Explore the UI**: Spend 5 minutes clicking around
2. **Try POS Terminal**: Add products to cart, process a sale
3. **Check Reports**: See the analytics in action
4. **Adjust Settings**: Customize categories and products
5. **Add Users**: Create additional staff accounts

---

You're all set! Start exploring ShopPOS now!

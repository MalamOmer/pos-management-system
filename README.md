# ShopPOS - Point of Sale Management System

A complete, production-ready Point of Sale Management System built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

## Features

### Role-Based Access Control
- **Admin**: Full access to all features and settings
- **Manager**: Can manage POS, inventory, orders, and reports
- **Cashier**: Limited to POS terminal and order history

### Core Features
- **POS Terminal**: Real-time sales processing with product grid and shopping cart
- **Product Management**: Complete product catalog with categories, pricing, and inventory
- **Inventory Management**: Stock tracking, movements, and low stock alerts
- **Order Management**: Order history, status tracking, and detailed views
- **Customer Management**: Customer profiles, loyalty points, and purchase history
- **Employee Management**: Staff management with roles and shift scheduling
- **Reports & Analytics**: Sales trends, payment breakdown, top products, and more
- **Dashboard**: Real-time sales metrics and business intelligence

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Responsive styling |
| **Prisma** | ORM and database management |
| **PostgreSQL** | Primary database |
| **NextAuth.js v5** | Authentication |
| **Recharts** | Data visualization |
| **Lucide React** | Icon library |
| **Zod** | Schema validation |

## Quick Start

### 1. Clone and Install
```bash
git clone <repository>
cd pos-management-system
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env.local
```

Update `.env.local` with your database credentials:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/pos_management"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
```

### 3. Database Setup
```bash
# Push schema to database
npm run db:push

# (Optional) Open Prisma Studio
npm run db:studio
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Accounts

### Admin Account
- **Email**: `admin@posmanager.com`
- **Password**: `admin123`
- **Access**: Full system access

### Cashier Account
- **Email**: `cashier@posmanager.com`
- **Password**: `cashier123`
- **Access**: POS terminal and order history only

## Project Structure

```
pos-management-system/
├── app/
│   ├── (auth)/login/              # Authentication pages
│   ├── (dashboard)/               # Protected routes
│   │   ├── dashboard/             # Main dashboard
│   │   ├── pos/                   # POS terminal
│   │   ├── products/              # Product management
│   │   ├── inventory/             # Inventory tracking
│   │   ├── orders/                # Order history
│   │   ├── customers/             # Customer management
│   │   ├── employees/             # Employee management
│   │   └── reports/               # Reports & analytics
│   ├── api/                       # API routes
│   ├── globals.css                # Global styles
│   └── layout.tsx                 # Root layout
├── components/
│   ├── layout/                    # Layout components
│   ├── pos/                       # POS components
│   └── providers.tsx              # Session provider
├── lib/
│   ├── auth.ts                    # NextAuth configuration
│   ├── db.ts                      # Prisma client
│   └── utils.ts                   # Helper functions
├── prisma/
│   └── schema.prisma              # Database schema
├── .env.example                   # Environment variables template
├── package.json                   # Dependencies
├── tailwind.config.ts             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout

### Products
- `GET /api/products` - List products with filtering
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/[id]` - Update product (Admin only)
- `DELETE /api/products/[id]` - Delete product (Admin only)

### Orders
- `GET /api/orders` - List orders with filtering
- `GET /api/orders/[id]` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/[id]` - Update order status

### Customers
- `GET /api/customers` - List customers
- `POST /api/customers` - Create customer

## Database Schema

### Core Models
- **User**: System users with roles
- **Employee**: Employee information and shifts
- **Product**: Product catalog with pricing
- **Category**: Product categories
- **Customer**: Customer profiles and loyalty
- **Order**: Sales transactions
- **OrderItem**: Line items in orders

### Supporting Models
- **Supplier**: Supplier information
- **StockMovement**: Inventory tracking
- **Expense**: Business expenses
- **DailyReport**: Daily sales summaries

## Styling

The application uses Tailwind CSS with a custom orange theme:
- **Primary Color**: `#f97316` (Orange-600)
- **Responsive Design**: Mobile-first approach
- **Custom Components**: Badge styles and transitions

## Authentication Flow

1. User visits `/login`
2. Enters credentials or uses demo account button
3. NextAuth validates against database
4. JWT token issued and stored in session
5. Redirects to `/dashboard` on success
6. Protected routes check session for access

## Key Features Deep Dive

### POS Terminal
- Real-time product search and filtering
- Dynamic shopping cart with quantity controls
- Automatic tax calculation
- Discount application
- Multiple payment methods (Cash, Card, Mobile, Split)
- Order number generation

### Dashboard
- 7-day revenue trend chart
- Low stock alerts
- Top-selling products
- Recent transaction history
- Key performance indicators

### Inventory Management
- Stock movement tracking
- Purchase orders
- Adjustments and write-offs
- Real-time stock levels
- Low stock alerts

### Reports
- Daily, weekly, monthly reports
- Sales trends visualization
- Payment method breakdown
- Top products analysis
- Export functionality

## Security

- Password hashing with bcryptjs
- Session-based authentication with NextAuth.js
- Role-based access control
- CSRF protection
- Secure API endpoints

## Performance Optimizations

- Image optimization
- Server-side rendering where needed
- Client-side components for interactivity
- Efficient database queries
- Pagination support

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
npm run build
```

### Self-Hosted
1. Install Node.js and PostgreSQL
2. Set up environment variables
3. Run migrations: `npm run db:push`
4. Build: `npm run build`
5. Start: `npm run start`

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint configured
- Prettier for formatting

### Testing
```bash
# Unit tests (when added)
npm run test

# E2E tests (when added)
npm run test:e2e
```

## Troubleshooting

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env.local
- Ensure database exists

### NextAuth Errors
- Clear browser cookies
- Restart development server
- Check NEXTAUTH_SECRET is set

### Missing Dependencies
```bash
npm install
```

## Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, email support@shoppos.com or open an issue in the repository.

## Roadmap

- [ ] Multi-store support
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Cloud backup
- [ ] Payment gateway integration
- [ ] Barcode scanning
- [ ] Receipt printing
- [ ] Customer loyalty program
- [ ] Supplier management system
- [ ] Advanced reporting with exports

## Changelog

### v1.0.0 (Initial Release)
- Complete POS system
- Multi-role authentication
- Product and inventory management
- Order processing and history
- Customer management
- Reports and analytics
- Responsive dashboard

---

Built with passion for retail businesses. Happy selling!

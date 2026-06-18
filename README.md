# RAW KIGALI - Premium Denim E-Commerce Platform

A high-performance, visually immersive 3D e-commerce website for a denim jacket brand based in Kigali, Rwanda. Built with Next.js, Three.js, React Three Fiber, Tailwind CSS, and integrated with Supabase, Flutterwave, Resend, and Africa's Talking.

## Features

### 3D & Visual Experience
- **Immersive Hero Scene**: Floating denim jacket with procedural shader and fabric particle system
- **360° Product Viewer**: Interactive 3D product viewer with OrbitControls and annotations
- **Limited Drops Carousel**: Cinematic 3D carousel with countdown timers
- **Brand Story**: Scroll-driven 5-chapter narrative with 3D animations
- **Interactive Configurator**: Customize denim pieces with live price updates
- **Celebration Confetti**: Celebratory burst on order confirmation

### E-Commerce Features
- **Product Management**: Full product catalog with filtering, sorting, and pagination
- **Shopping Cart**: Persistent cart with quantity management
- **Multi-Step Checkout**: Contact → Delivery → Payment flow
- **Order Management**: Order tracking and confirmation
- **Custom Orders**: Request custom denim pieces with timeline and budget
- **Limited Drops**: Exclusive releases with waitlist signup
- **Product Filtering**: Filter by category, price range, and sort options

### Payment & Notifications
- **Flutterwave Integration**: MTN MoMo, Airtel Money, and card payments
- **Email Notifications**: Order confirmations via Resend
- **SMS Notifications**: Order updates via Africa's Talking
- **WhatsApp Integration**: Direct messaging with founder

### Design & UX
- **Premium Dark Theme**: Charcoal, indigo, and cream color palette
- **Typography**: Syne (headings) and DM Sans (body)
- **Responsive Design**: Mobile-first approach with breakpoints
- **Smooth Animations**: Framer Motion and GSAP animations
- **Accessibility**: WCAG compliant with focus management

### Performance
- **GPU Tier Detection**: Graceful degradation on low-end devices
- **Mobile Optimization**: LOD, DPR capping, demand frameloop
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD
- **Code Splitting**: Lazy loading of 3D components

## Tech Stack

### Frontend
- **React 19** - UI library
- **Next.js** - Framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **Wouter** - Lightweight routing

### Backend
- **Express.js** - Server framework
- **tRPC** - Type-safe API
- **Supabase** - Database and auth
- **Drizzle ORM** - Database ORM

### Integrations
- **Flutterwave** - Payment processing
- **Resend** - Email service
- **Africa's Talking** - SMS/WhatsApp
- **Cloudinary** - Image CDN

## Project Structure

```
raw-kigali/
├── app/                    # Next.js pages
│   ├── page.tsx           # Home page
│   ├── shop/              # Shop pages
│   ├── drops/             # Limited drops
│   ├── about/             # Brand story
│   ├── custom/            # Custom orders
│   ├── contact/           # Contact form
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   └── confirmation/      # Order confirmation
├── components/
│   ├── 3d/                # 3D components
│   └── ui/                # UI components
├── server/
│   ├── api/               # API routes
│   ├── services/          # Business logic
│   └── _core/             # Framework core
├── client/src/            # Client source
├── drizzle/               # Database schema
├── shaders/               # GLSL shaders
├── lib/                   # Utilities
└── types/                 # TypeScript types
```

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL=your_supabase_connection_string

# OAuth
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
OWNER_OPEN_ID=your_owner_id

# Payment
FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret
FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_public

# Email
RESEND_API_KEY=your_resend_api_key
FOUNDER_EMAIL=hello@raw-kigali.com

# SMS/WhatsApp
AFRICAS_TALKING_API_KEY=your_africas_talking_key
AFRICAS_TALKING_USERNAME=your_africas_talking_username
FOUNDER_PHONE=+250700000000

# Analytics
VITE_ANALYTICS_ENDPOINT=your_analytics_endpoint
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

### 3. Database Setup

```bash
# Generate migrations
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate
```

### 4. Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000` to see the site.

### 5. Build for Production

```bash
pnpm build
pnpm start
```

## API Routes

### Products
- `GET /api/products` - List all products
- `GET /api/products/:slug` - Get product details

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:orderId` - Get order details

### Payment
- `POST /api/payment/initialize` - Initialize Flutterwave payment
- `POST /api/payment/verify` - Verify payment transaction

### Contact & Requests
- `POST /api/contact` - Submit contact form
- `POST /api/custom-orders` - Submit custom order
- `POST /api/waitlist` - Join drop waitlist

## Testing

```bash
# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch
```

## Performance Optimization

- **Bundle Analysis**: Use `pnpm build` and check output
- **Image Optimization**: All images served via CDN
- **Code Splitting**: 3D components lazy loaded
- **Mobile Testing**: Test on 3G/4G connections
- **Lighthouse**: Run audits regularly

## Deployment

The project is configured for deployment on Manus hosting with autoscaling. To deploy:

1. Create a checkpoint in the Management UI
2. Click the "Publish" button
3. Configure custom domain in Settings

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Performance Targets

- **Lighthouse Score**: 85+
- **First Contentful Paint**: < 2s
- **Largest Contentful Paint**: < 3s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3.5s

## Known Limitations

- 3D scenes require WebGL support
- Large file uploads limited to 50MB
- Payment webhook handling requires manual setup
- SMS delivery depends on Africa's Talking coverage

## Future Enhancements

- [ ] User accounts and order history
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Inventory management dashboard
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] AR product preview
- [ ] Live chat support

## Contributing

This is a production project for RAW KIGALI. For changes, please contact the team.

## License

Proprietary - RAW KIGALI 2025

## Support

For issues or questions, contact: hello@raw-kigali.com

---

**RAW KIGALI** - Unfinished. Unapologetic.

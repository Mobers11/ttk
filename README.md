# TaskAfrik - Reward-Based Microtask Platform

## 🚀 Quick Setup

### 1. Supabase Configuration

**IMPORTANT:** You need to set up your Supabase credentials before the app will work.

1. Go to [supabase.com](https://supabase.com) and create a new project (or access your existing one)
2. Navigate to **Settings → API** in your Supabase dashboard
3. Copy your **Project URL** and **anon/public key**
4. Update the `.env` file in your project root:

```env
# Replace these with your actual Supabase credentials
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here

# Paystack Configuration (for withdrawals)
PAYSTACK_SECRET=sk_live_e3•••••7ef
NEXT_PUBLIC_PAYSTACK_PUBLIC=pk_live_ecb441500fdad2323f5de3dea90b3d6727e1dc8f
```

5. Restart your development server: `npm run dev`

### 2. Database Setup

The app will automatically create the necessary database tables when you first run it. The migrations are located in `supabase/migrations/`.

### 3. Admin Setup

To create an admin user, visit `/admin-setup` after setting up Supabase.

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔧 Troubleshooting

### "Invalid Supabase URL format" Error

This means your `.env` file doesn't have valid Supabase credentials. Follow the setup steps above.

### "Missing Supabase environment variables" Error

Your `.env` file is missing or has placeholder values. Make sure to:
1. Create a `.env` file in your project root
2. Add your actual Supabase credentials
3. Restart the development server

### Database Connection Issues

1. Ensure your Supabase project is active
2. Check that your API keys are correct
3. Verify your project URL format: `https://your-project-ref.supabase.co`

## 📱 Features

- User authentication and registration
- Task management system
- Wallet and withdrawal functionality
- Admin dashboard
- Multi-currency support
- Paystack integration for withdrawals

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Secure API endpoints for sensitive operations
- Environment variables for API keys
- Proper authentication flow

## 📞 Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your Supabase credentials
3. Ensure your development server is running
4. Check the network tab for failed API calls
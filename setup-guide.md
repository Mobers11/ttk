# 🚀 TaskAfrik Setup Guide

## ❌ Current Issue: "Failed to fetch" Error
...

### 2. Update Your .env File
Replace the placeholder values in your `.env` file:

```env
# BEFORE (placeholder values):
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# AFTER:
VITE_SUPABASE_URL=[Your Supabase Project URL]
VITE_SUPABASE_ANON_KEY=[Your Supabase Anon Key]

### 2. Update Your .env File

Replace the placeholder values in your `.env` file:

```env
# BEFORE (placeholder values):
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# AFTER (your actual values):
VITE_SUPABASE_URL=https://your-actual-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
```

### 3. Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## ✅ How to Verify It's Working

1. **No more error messages** in the browser
2. **You can access the login/signup pages** without errors
3. **Console shows:** `✅ Supabase connection successful`

## 🆘 Still Having Issues?

### Common Problems:

1. **Wrong URL format**: Make sure your URL starts with `https://` and ends with `.supabase.co`
2. **Spaces in credentials**: Remove any extra spaces before/after your credentials
3. **Wrong project**: Make sure you're using credentials from the correct Supabase project
4. **Cache issues**: Try hard refresh (Ctrl+Shift+R) or clear browser cache

### Test Your Connection:

Open browser console and look for:
- ✅ `Supabase connection successful` = Good!
- ❌ `Supabase connection test failed` = Check your credentials

## 🎯 What Happens Next

Once your Supabase is configured:
1. **Database tables** will be created automatically
2. **User registration/login** will work
3. **You can create an admin user** at `/admin-setup`
4. **All features** will be functional

## 📞 Need Help?

If you're still stuck:
1. Check the browser console for specific error messages
2. Verify your Supabase project is active and not paused
3. Make sure you're using the correct API keys (not the service role key)
4. Try creating a fresh Supabase project if needed

---

**Remember**: This is a one-time setup. Once configured correctly, you won't see these errors again! 🎉
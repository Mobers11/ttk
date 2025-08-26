import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Create a Supabase client with service role key for admin operations
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )

    // Strong admin credentials
    const adminEmail = 'admin@taskafrik.com'
    const adminPassword = 'TaskAfrik2024!Admin#Secure'
    const adminName = 'TaskAfrik Administrator'

    // Check if admin user already exists
    const { data: existingUser } = await supabaseAdmin.auth.admin.getUserByEmail(adminEmail)
    
    if (existingUser.user) {
      return new Response(
        JSON.stringify({ 
          message: 'Admin user already exists',
          email: adminEmail,
          note: 'Use the existing credentials to login'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Create admin user
    const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        name: adminName
      }
    })

    if (createError) {
      throw createError
    }

    if (!newUser.user) {
      throw new Error('Failed to create user')
    }

    // Update the user's profile with admin role
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        name: adminName,
        role: 'admin',
        tier: 'premium',
        is_verified: true,
        balance: 0
      })
      .eq('id', newUser.user.id)

    if (profileError) {
      throw profileError
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Admin user created successfully!',
        credentials: {
          email: adminEmail,
          password: adminPassword,
          note: 'Save these credentials securely. You can now login to access the admin dashboard.'
        }
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    console.error('Error creating admin user:', error)
    
    return new Response(
      JSON.stringify({
        error: 'Failed to create admin user',
        details: error.message
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})
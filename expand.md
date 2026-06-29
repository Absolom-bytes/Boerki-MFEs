# BOERki & EverySpark Integration Blueprint: Auth & Database Persistence

This document outlines the technical specification and implementation steps for introducing full-user authentication (Email/Password, Google SSO) and robust cloud-database persistence (via Supabase, Firebase, or Relational Cloud SQL) into the BOERki digital learning platform.

---

## 1. Architectural Overview & Choice of Tech Stack

Currently, the application runs entirely client-side, storing runtime telemetry, console logs, and modal interactions in ephemeral React state. To support authenticating users like school administrators, parents (Tuisskool Ouers), and students, we propose a multi-tenant, offline-first hybrid cloud architecture.

### Recommended Stack: Supabase (PostgreSQL + Auth)
*   **Authentication**: Built-in OAuth 2.0 (Google SSO) and Email/Password flow with JWT.
*   **Database**: Managed PostgreSQL instance with Realtime listeners.
*   **Edge Syncing**: Perfect for rural schools utilizing offline-first Edge nodes (synchronizing JSON payloads when connectivity is restored).

---

## 2. Authentication Flow Spec (Supabase / Google SSO)

### Step 2.1: Supabase Initialization
Create a client helper inside `/src/lib/supabaseClient.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase configuration missing. Falling back to local demo mode.");
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');
```

### Step 2.2: Sign Up & Sign In Methods

#### Email / Password Sign Up
```typescript
export async function signUpUser(email: string, password: string, fullName: string, role: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: role, // e.g., 'parent', 'teacher', 'admin'
      }
    }
  });
  if (error) throw error;
  return data;
}
```

#### Google SSO OAuth Sign In
To initiate the OAuth handshake under iframe-safe conditions, use Supabase redirect strategies or popup handlers:
```typescript
export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin, // Handles returning to the App domain
    }
  });
  if (error) throw error;
  return data;
}
```

---

## 3. Database Schema Blueprint (PostgreSQL)

To support the current features in the BOERki interface (User Profiles, Training Modules Progress, Private Messaging, and custom use cases), the database must implement the following relational schema:

```sql
-- 1. USER PROFILES TABLE
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    organization TEXT,
    role TEXT DEFAULT 'parent', -- 'parent', 'teacher', 'admin', 'corp_sponsor'
    avatar_url TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TRAINING MODULES PROGRESS
CREATE TABLE public.training_progress (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    module_id INTEGER NOT NULL,
    module_title TEXT NOT NULL,
    progress_percentage INTEGER DEFAULT 0 NOT NULL,
    status TEXT DEFAULT 'Nog nie begin' NOT NULL, -- 'Nog nie begin', 'Besig', 'Voltooi'
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, module_id)
);

-- 3. BOODSKAPPE (MESSAGES) TABLE
CREATE TABLE public.boodskappe (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    sender_name TEXT NOT NULL,
    sender_role TEXT NOT NULL,
    recipient_id UUID REFERENCES public.profiles(id), -- Null means global/broadcast message
    message_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    is_read BOOLEAN DEFAULT FALSE NOT NULL
);

-- 4. SAVED / CUSTOM USE CASES TELEMETRY
CREATE TABLE public.user_use_cases (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    use_case_name TEXT NOT NULL,
    custom_notes TEXT,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### PostgreSQL Row-Level Security (RLS) Rules
To guarantee privacy for user files and grades, protect tables with RLS rules:
```sql
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.boodskappe ENABLE ROW LEVEL SECURITY;

-- Profiles: Anyone authenticated can view other profiles, but only own user can edit.
CREATE POLICY "Allow individual write" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow public read" ON public.profiles FOR SELECT USING (true);

-- Training Progress: Users can only select and modify their own progress metrics.
CREATE POLICY "Users view own progress" ON public.training_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users modify own progress" ON public.training_progress FOR ALL USING (auth.uid() = user_id);
```

---

## 4. Frontend-Backend State Synchronization

When integrating auth into `src/App.tsx`, we can establish a React Context (`/src/context/AuthContext.tsx`) that subscribes toauth changes:

```typescript
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { User } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  profile: any | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({ user: null, profile: null, loading: true, signOut: async () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Listen for active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else setLoading(false);
    });

    // 2. Subscribe to auth events (SignIn, SignOut, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(userId: string) {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    setProfile(data);
    setLoading(false);
  }

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

## 5. Deployment Checklist & Variables

When deploying the full integration, define these environment keys in `.env` (and document their structure inside `.env.example`):

```env
# Database Credentials
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anonymous-key-here

# If using Google OAuth Credentials via Google Cloud Console
GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

By completing this integration, the currently simulated **My Profile (Gustav Gropp)**, **Messages (Boodskappe)**, and **Training progress** elements will automatically read and persist live records, transforming BOERki into an enterprise-grade agricultural learning gateway.

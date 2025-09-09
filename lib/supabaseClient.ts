import { createBrowserClient, createServerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

const SUPABASE_URL = "https://qoyibnegsxsnxjoyjjfm.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFveWlibmVnc3hzbnhqb3lqamZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwNTkxODIsImV4cCI6MjA3MjYzNTE4Mn0.7wJOkq0LfRj7LKyB5_4Mkp-q0SobH4yygr7B46RnsPA";

export function createClientBrowser() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
}

export function createClientServer() {
  const cookieStore = cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      get: (name: string) => cookieStore.get(name)?.value,
    }
  });
}
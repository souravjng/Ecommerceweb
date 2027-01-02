import { createClient } from '@supabase/supabase-js';

// This project uses Create React App, so environment variables must start with REACT_APP_.
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL?.trim();
const supabaseKey =
  process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

export const CONFIG_ERROR =
  'Supabase is not configured. Add REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_PUBLISHABLE_KEY to your .env file, then restart the React server.';

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

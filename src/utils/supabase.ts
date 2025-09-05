import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://gxbzageooxztpbmitwcq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4YnphZ2Vvb3h6dHBibWl0d2NxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwMTE3OTMsImV4cCI6MjA3MjU4Nzc5M30.EIlw0p1qNy2Oz9K1KMpPhFHV_TdVtXIZLKqJXyuArK4";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

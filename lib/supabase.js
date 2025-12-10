import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL='https://scirsiqewcmkecftajus.supabase.co';
const SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjaXJzaXFld2Nta2VjZnRhanVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5OTE3NjEsImV4cCI6MjA3NjU2Nzc2MX0.YXOzOetOnq9KN7VR8xJ5iRara2rV71GgpExIUOYSfhc';
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

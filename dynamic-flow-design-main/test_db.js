import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://agtrvcldpaodvewfcjqj.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFndHJ2Y2xkcGFvZHZld2ZjanFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTI3MjksImV4cCI6MjA5MDE2ODcyOX0.cdbn1BTAS8hYH59EqObeZlHx_yRk9teqUnIBAAbTvFM');

async function test() {
  const { data, error } = await supabase.from('profiles').select('*').limit(1);
  if (error) {
    console.error('Error fetching profiles:', JSON.stringify(error, null, 2));
  } else {
    console.log('Profiles table exists! Data:', data);
  }
}
test();

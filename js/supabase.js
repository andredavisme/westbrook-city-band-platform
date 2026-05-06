// Supabase client init — shared by all protected pages
const SUPABASE_URL = 'https://hhyhulqngdkwsxhymmcd.supabase.co';
const SUPABASE_ANON_KEY = '[PASTE_ANON_KEY_FROM_SUPABASE_DASHBOARD]';

const supabase = Supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabase = supabase;

// Auth guard — call at top of every protected page
async function requireAuth() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) { window.location = '/login.html'; return null; }
  return user;
}

// Fetch upcoming events
async function getEvents() {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });
  if (error) console.error('getEvents:', error);
  return data || [];
}

// Fetch rehearsal schedule
async function getSchedule() {
  const { data, error } = await supabase
    .from('schedule')
    .select('*')
    .order('rehearsal_date', { ascending: true });
  if (error) console.error('getSchedule:', error);
  return data || [];
}

// Fetch member documents
async function getDocuments() {
  const { data, error } = await supabase
    .from('documents')
    .select('*');
  if (error) console.error('getDocuments:', error);
  return data || [];
}

// Fetch fundraising goals
async function getFundraisingGoals() {
  const { data, error } = await supabase
    .from('fundraising_goals')
    .select('*');
  if (error) console.error('getFundraisingGoals:', error);
  return data || [];
}

// Fetch profiles
async function getProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*');
  if (error) console.error('getProfiles:', error);
  return data || [];
}

// Log a donation after PayPal success
async function logDonation(amount, goalId) {
  const { error } = await supabase
    .from('donations')
    .insert([{ amount, goal_id: goalId, created_at: new Date().toISOString() }]);
  if (error) console.error('logDonation:', error);
}

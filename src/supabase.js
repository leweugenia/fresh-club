import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;
export const isConfigured = Boolean(supabase);

export const auth = {
  session: () => supabase.auth.getSession(),
  onChange: (callback) => supabase.auth.onAuthStateChange(callback),
  email: (email,password) => supabase.auth.signInWithPassword({email,password}),
  signUp: (email,password,name) => supabase.auth.signUp({email,password,options:{data:{name}}}),
  google: () => supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href}}),
  signOut: () => supabase.auth.signOut()
};
export const db = {
  rpc: (name,args={}) => supabase.rpc(name,args),
  select: (table,query) => supabase.from(table).select(query),
  insert: (table,values) => supabase.from(table).insert(values).select(),
  update: (table,values,id) => supabase.from(table).update(values).eq('id',id),
  delete: (table,id) => supabase.from(table).delete().eq('id',id)
};
export function subscribeHome(homeId, callback) {
  return supabase.channel(`home-${homeId}`)
    .on('postgres_changes',{event:'*',schema:'public',table:'tasks',filter:`home_id=eq.${homeId}`},callback)
    .on('postgres_changes',{event:'*',schema:'public',table:'spaces',filter:`home_id=eq.${homeId}`},callback)
    .on('postgres_changes',{event:'*',schema:'public',table:'furniture'},callback)
    .on('postgres_changes',{event:'*',schema:'public',table:'task_templates'},callback)
    .on('postgres_changes',{event:'*',schema:'public',table:'home_members',filter:`home_id=eq.${homeId}`},callback)
    .on('postgres_changes',{event:'*',schema:'public',table:'rejoin_requests',filter:`home_id=eq.${homeId}`},callback)
    .subscribe();
}

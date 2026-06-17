import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://ntcjtjsateahmjfemamn.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50Y2p0anNhdGVhaG1qZmVtYW1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2MzU0NTksImV4cCI6MjA5NzIxMTQ1OX0.szskv_f26zsgnx2Hgo_7Ifh1ehh3Dn9KqlZoGCiLI4M'
)

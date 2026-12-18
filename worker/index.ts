import { Hono, type MiddlewareHandler } from 'hono'
import { accountsConfigured, currentUser, sessionInfo, startGoogle, googleCallback, logout } from './auth'
import { requestEmail, completeEmail, loginEmail } from './email-auth'
import { type Env, type AccountUser, csrfValid, sameOrigin, noStore, rateLimit, tooMany } from './security'
import { community } from './community'

/*
  SereneMind webapp worker.

  Personal CBT progress is stored only in the browser (IndexedDB). There is no
  personal-progress upload API. The community module is separable and disabled
  by default: set COMMUNITY_ENABLED="true" only after the sign-in decision,
  participation rules and moderation are approved. Optional Renne AI keeps its
  API key server-side and never receives local progress automatically.
*/

const app = new Hono<{ Bindings: Env; Variables: { user: AccountUser } }>()

const communityEnabled = (env: Env) => env.COMMUNITY_ENABLED === 'true'

app.use('/api/*', async (c, next) => {
  noStore(c)
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'no-referrer')
  c.header('X-Frame-Options', 'DENY')
  if (c.req.method !== 'GET' && (!sameOrigin(c) || !csrfValid(c))) return c.json({ error: 'Refresh the page and try again.' }, 403)
  await next()
})
app.onError((_, c) => c.json({ error: 'This service is temporarily unavailable. Please try again.' }, 503))

/* Community auth routes are gated and return 404 while the module is disabled. */
app.use('/api/auth/*', async (c, next) => {
  if (!communityEnabled(c.env)) return c.json({ error: 'Not found' }, 404)
  await next()
})
app.get('/api/auth/session', sessionInfo)
app.get('/api/auth/google/start', startGoogle)
app.get('/api/auth/google/callback', googleCallback)
app.post('/api/auth/logout', logout)
app.post('/api/auth/email/register', c => requestEmail(c, 'register'))
app.post('/api/auth/email/forgot', c => requestEmail(c, 'reset'))
app.post('/api/auth/email/complete', completeEmail)
app.post('/api/auth/email/login', loginEmail)

const communityGate: MiddlewareHandler<{ Bindings: Env; Variables: { user: AccountUser } }> = async (c, next) => {
  if (!communityEnabled(c.env)) return c.json({ error: 'Community is not enabled yet.' }, 404)
  if (!accountsConfigured(c.env)) return c.json({ error: 'Community accounts are not configured yet.' }, 503)
  const user = await currentUser(c)
  if (!user) return c.json({ error: 'Sign in to participate in the community.' }, 401)
  c.set('user', user)
  await next()
}
app.use('/api/community', communityGate)
app.use('/api/community/*', communityGate)
app.route('/api/community', community)

app.post('/api/renne', async c => {
  if (!c.env.AI_API_KEY || !c.env.AI_MODEL || !c.env.DB || !c.env.SESSION_SECRET) return c.json({ error: 'Renne is not connected yet. Your other tools are ready to use.' }, 503)
  if (!rateLimit(c, 'renne', 6, 60_000)) return tooMany(c)
  const text = await c.req.text()
  if (text.length > 12_000) return c.json({ error: 'Please shorten your message.' }, 413)
  let body: { messages?: { role: string; content: string }[] }
  try { body = JSON.parse(text) as { messages?: { role: string; content: string }[] } }
  catch { return c.json({ error: 'Invalid conversation.' }, 400) }
  if (!Array.isArray(body.messages) || !body.messages.length || body.messages.length > 12 || body.messages.some(m => !['user','assistant'].includes(m.role) || typeof m.content !== 'string' || m.content.length > 2000)) return c.json({ error: 'Invalid conversation.' }, 400)
  const bucket = Math.floor(Date.now() / 86400000)
  const budget = await c.env.DB.prepare('INSERT INTO auth_limits (id,count,expires_at) VALUES (?,1,?) ON CONFLICT(id) DO UPDATE SET count=count+1 WHERE count<200 RETURNING count').bind(`ai:${bucket}`, (bucket+1)*86400000).first()
  if (!budget) return c.json({ error: 'Renne has reached today’s limit. Please use the guided tools or try tomorrow.' }, 429)
  const response = await fetch('https://api.openai.com/v1/chat/completions', {method:'POST', headers:{ Authorization:`Bearer ${c.env.AI_API_KEY}`, 'Content-Type':'application/json' }, body:JSON.stringify({ model:c.env.AI_MODEL, max_tokens:350, messages:[{role:'system',content:'You are Renne, a supportive CBT self-help assistant. Offer one small practical exercise. Never diagnose, claim to be a therapist, or promise safety or outcomes. Do not prescribe or recommend medication changes. If someone describes immediate danger or self-harm, encourage contacting local emergency services and a trusted person now. Keep replies concise and warm.'},...body.messages] }), signal:AbortSignal.timeout(25000)})
  if (!response.ok) return c.json({ error: 'Renne could not respond. Please try again.' }, 503)
  const data = await response.json() as { choices?: {message:{content:string}}[] }
  const reply=data.choices?.[0]?.message.content
  if (!reply) return c.json({ error:'Renne returned no reply. Please try again.' },503)
  return c.json({ reply })
})
app.all('/api/*', c => c.json({ error:'Not found' },404))
app.all('*', c => c.env.ASSETS.fetch(c.req.raw))
export default app

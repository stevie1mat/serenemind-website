import { Hono } from 'hono'
import { currentUser } from './auth'
import { type Env, type AccountUser, randomToken, safeEqual, hmac } from './security'
export const community = new Hono<{Bindings:Env;Variables:{user:AccountUser}}>()
community.use('*', async(c,next)=>{
 if(!c.env.DB || !c.env.SESSION_SECRET) return c.json({error:'Community is not configured yet.'},503)
 const user=await currentUser(c)
 if(!user) return c.json({error:'Sign in to participate in the community.'},401)
 c.set('user',user); await next()
})
community.get('/',async c=>{
 const user=c.get('user'); const db=c.env.DB!
 const member=await db.prepare('SELECT nickname FROM community_members WHERE user_id=?').bind(user.id).first()
 if(!member) return c.json({member:null,posts:[]})
 const posts=await db.prepare(`SELECT p.id,p.body,p.tag,p.status,p.created_at,m.nickname,
 p.user_id=? AS mine,
 (SELECT COUNT(*) FROM community_reactions r WHERE r.post_id=p.id AND kind='support') AS supports,
 EXISTS(SELECT 1 FROM community_reactions r WHERE r.post_id=p.id AND r.user_id=? AND kind='bookmark') AS bookmarked,
 EXISTS(SELECT 1 FROM community_reactions r WHERE r.post_id=p.id AND r.user_id=? AND kind='support') AS supported
 FROM community_posts p JOIN community_members m ON m.user_id=p.user_id
 WHERE p.status='approved' OR p.user_id=? ORDER BY p.created_at DESC LIMIT 100`).bind(user.id,user.id,user.id,user.id).all()
 return c.json({member,posts:posts.results})
})
community.post('/:action',async c=>{
 const db=c.env.DB!; const user=c.get('user'); const action=c.req.param('action')
 const raw=await c.req.text(); if(raw.length>6000) return c.json({error:'Your message is too long.'},413)
 const data=JSON.parse(raw) as Record<string,unknown>
 const bucket=Math.floor(Date.now()/60000)
 const id=`community:${bucket}:${await hmac(c.env.SESSION_SECRET!,user.id)}`
 const rate=await db.prepare('INSERT INTO auth_limits (id,count,expires_at) VALUES (?,1,?) ON CONFLICT(id) DO UPDATE SET count=count+1 WHERE count<20 RETURNING count').bind(id,(bucket+1)*60000).first()
 if(!rate)return c.json({error:'Please wait a minute before posting again.'},429)
 if(action==='join'){
  if(typeof data.nickname!=='string'||!/^[a-zA-Z0-9_]{3,24}$/.test(data.nickname)||data.accepted!==true)return c.json({error:'Choose a nickname of 3–24 letters, numbers or underscores and accept the guidelines.'},400)
  try{await db.prepare('INSERT INTO community_members VALUES (?,?,?)').bind(user.id,data.nickname,Date.now()).run()}catch{return c.json({error:'That nickname is already in use, or you have already joined.'},409)}
  return c.json({ok:true})
 }
 const member=await db.prepare('SELECT nickname FROM community_members WHERE user_id=?').bind(user.id).first()
 if(!member)return c.json({error:'Join the community first.'},403)
 if(action==='post'){
  if(typeof data.body!=='string'||data.body.trim().length<3||data.body.length>2000)return c.json({error:'Write between 3 and 2,000 characters.'},400)
  const tags=['General','Small wins','Anxiety','Cycle support','Postpartum','Perimenopause']
  await db.prepare('INSERT INTO community_posts (id,user_id,body,tag,created_at) VALUES (?,?,?,?,?)').bind(randomToken(16),user.id,data.body.trim(),tags.includes(String(data.tag))?data.tag:'General',Date.now()).run()
 }else if(action==='delete'){
  await db.prepare('DELETE FROM community_posts WHERE id=? AND user_id=?').bind(String(data.id),user.id).run()
 }else if(action==='react'){
  if(!['support','bookmark','report'].includes(String(data.kind)))return c.json({error:'Invalid reaction.'},400)
  const post=await db.prepare("SELECT id FROM community_posts WHERE id=? AND status='approved'").bind(String(data.id)).first()
  if(!post)return c.json({error:'Post not found.'},404)
  const existing=await db.prepare('SELECT 1 FROM community_reactions WHERE user_id=? AND post_id=? AND kind=?').bind(user.id,String(data.id),String(data.kind)).first()
  if(existing)await db.prepare('DELETE FROM community_reactions WHERE user_id=? AND post_id=? AND kind=?').bind(user.id,String(data.id),String(data.kind)).run()
  else await db.prepare('INSERT INTO community_reactions VALUES (?,?,?)').bind(user.id,String(data.id),String(data.kind)).run()
 }else if(action==='comment'){
  if(typeof data.body!=='string'||data.body.trim().length<3||data.body.length>1000)return c.json({error:'Write between 3 and 1,000 characters.'},400)
  const post=await db.prepare("SELECT id FROM community_posts WHERE id=? AND status='approved'").bind(String(data.id)).first()
  if(!post)return c.json({error:'Post not found.'},404)
  await db.prepare('INSERT INTO community_comments (id,post_id,user_id,body,created_at) VALUES (?,?,?,?,?)').bind(randomToken(16),String(data.id),user.id,data.body.trim(),Date.now()).run()
 }else if(action==='review'){
  if(!c.env.MODERATOR_TOKEN||typeof data.token!=='string'||!safeEqual(data.token,c.env.MODERATOR_TOKEN))return c.json({error:'Not authorized.'},403)
  if(!['approved','hidden'].includes(String(data.status)))return c.json({error:'Invalid status.'},400)
  const table=data.type==='comment'?'community_comments':'community_posts'
  await db.prepare(`UPDATE ${table} SET status=? WHERE id=?`).bind(String(data.status),String(data.id)).run()
 }else return c.json({error:'Unknown action.'},404)
 return c.json({ok:true})
})
community.get('/comments/:id',async c=>{
 const user=c.get('user'); const db=c.env.DB!
 const post=await db.prepare("SELECT id FROM community_posts WHERE id=? AND status='approved'").bind(c.req.param('id')).first()
 if(!post)return c.json({error:'Post not found.'},404)
 const rows=await db.prepare("SELECT c.id,c.body,c.status,m.nickname FROM community_comments c JOIN community_members m ON m.user_id=c.user_id WHERE c.post_id=? AND (c.status='approved' OR c.user_id=?) ORDER BY c.created_at LIMIT 100").bind(c.req.param('id'),user.id).all()
 return c.json({comments:rows.results})
})

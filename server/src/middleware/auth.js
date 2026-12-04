import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function protect(req,res,next){
 try { const h=req.headers.authorization||''; if(!h.startsWith('Bearer ')) return res.status(401).json({message:'Please log in to continue.'});
 const decoded=jwt.verify(h.slice(7),process.env.JWT_SECRET); const user=await User.findById(decoded.id); if(!user)return res.status(401).json({message:'Account no longer exists.'}); req.user=user; next();
 } catch { return res.status(401).json({message:'Invalid or expired session. Please log in again.'}); }
}
export function allow(...roles){return (req,res,next)=>roles.includes(req.user?.role)?next():res.status(403).json({message:'You do not have permission to perform this action.'});}
